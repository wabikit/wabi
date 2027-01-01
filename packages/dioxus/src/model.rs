use dioxus::prelude::*;

/// A value that a component reads and writes.
///
/// Pass a `Signal`, a `(ReadSignal, Callback)` pair, or a plain value: the
/// component then starts with it and keeps its own state.
#[derive(Clone, PartialEq)]
pub struct Model<T: 'static>(Source<T>);

#[derive(Clone, PartialEq)]
enum Source<T: 'static> {
    Start(T),
    Signal(Signal<T>),
    Pair(ReadSignal<T>, Callback<T>),
}

impl<T> From<T> for Model<T> {
    fn from(value: T) -> Self {
        Self(Source::Start(value))
    }
}
impl<T> From<Signal<T>> for Model<T> {
    fn from(signal: Signal<T>) -> Self {
        Self(Source::Signal(signal))
    }
}
impl<T> From<(ReadSignal<T>, Callback<T>)> for Model<T> {
    fn from((value, write): (ReadSignal<T>, Callback<T>)) -> Self {
        Self(Source::Pair(value, write))
    }
}
impl From<&str> for Model<String> {
    fn from(value: &str) -> Self {
        value.to_string().into()
    }
}
impl From<Vec<&str>> for Model<Vec<String>> {
    fn from(values: Vec<&str>) -> Self {
        values.into_iter().map(String::from).collect::<Vec<_>>().into()
    }
}
impl From<f64> for Model<Option<f64>> {
    fn from(value: f64) -> Self {
        Some(value).into()
    }
}
impl<T: Default> Default for Model<T> {
    fn default() -> Self {
        T::default().into()
    }
}

/// The value behind a [`Model`], once the component runs.
pub(crate) struct Bound<T: 'static> {
    value: ReadSignal<T>,
    write: Callback<T>,
}
impl<T> Clone for Bound<T> {
    fn clone(&self) -> Self {
        *self
    }
}
impl<T> Copy for Bound<T> {}
impl<T> PartialEq for Bound<T> {
    fn eq(&self, other: &Self) -> bool {
        self.value == other.value && self.write == other.write
    }
}

impl<T: Clone + PartialEq> Bound<T> {
    /// Renders the component that calls it again when the value changes.
    pub fn get(&self) -> T {
        self.value.read().clone()
    }
    pub fn peek(&self) -> T {
        self.value.peek().clone()
    }
    /// Writes only a value that is different.
    pub fn set(&self, value: T) {
        if self.value.try_peek().is_ok_and(|current| *current != value) {
            self.write.call(value);
        }
    }
}

pub(crate) fn use_model<T: Clone + PartialEq>(model: Model<T>) -> Bound<T> {
    // A plain value is only the start: from here on this signal holds it.
    let own = use_hook(|| match &model.0 {
        Source::Start(value) => Some(Signal::new(value.clone())),
        _ => None,
    });
    let signal = match model.0 {
        Source::Signal(signal) => Some(signal),
        _ => own,
    };
    let pair = match model.0 {
        Source::Pair(value, write) => Some((value, write)),
        _ => None,
    };
    let write = use_callback(move |value: T| match (pair, signal) {
        (Some((_, write)), _) => write.call(value),
        (_, Some(mut signal)) => signal.set(value),
        _ => {}
    });
    let value = pair.map(|(value, _)| value).or(signal.map(Into::into));
    Bound { value: value.expect("[wabi] A bound value cannot become a plain one"), write }
}

/// The value of a component that holds either one value or several. Pass the same
/// as for a [`Model`], with a single value or a `Vec`.
#[derive(Clone, PartialEq)]
pub struct OneOrMany<T: 'static>(Amount<T>);

#[derive(Clone, PartialEq)]
enum Amount<T: 'static> {
    One(Model<T>),
    Many(Model<Vec<T>>),
}

impl<T> From<Model<T>> for OneOrMany<T> {
    fn from(model: Model<T>) -> Self {
        Self(Amount::One(model))
    }
}
impl<T> From<Model<Vec<T>>> for OneOrMany<T> {
    fn from(model: Model<Vec<T>>) -> Self {
        Self(Amount::Many(model))
    }
}
impl<T: Default> Default for OneOrMany<T> {
    fn default() -> Self {
        Model::<T>::default().into()
    }
}
macro_rules! one_or_many {
    ($($item:ty, $value:ty: $($source:ty),+;)+) => { $($(
        impl From<$source> for OneOrMany<$item> {
            fn from(source: $source) -> Self {
                Model::<$value>::from(source).into()
            }
        }
    )+)+ };
}
one_or_many! {
    f64, f64: f64, Signal<f64>, (ReadSignal<f64>, Callback<f64>);
    f64, Vec<f64>: Vec<f64>, Signal<Vec<f64>>, (ReadSignal<Vec<f64>>, Callback<Vec<f64>>);
    String, String: &str, String, Signal<String>, (ReadSignal<String>, Callback<String>);
    String, Vec<String>: Vec<&str>, Vec<String>, Signal<Vec<String>>, (ReadSignal<Vec<String>>, Callback<Vec<String>>);
}

/// The value behind a [`OneOrMany`], always as a list.
pub(crate) struct BoundList<T: 'static> {
    pub many: bool,
    one: Bound<T>,
    list: Bound<Vec<T>>,
}
impl<T> Clone for BoundList<T> {
    fn clone(&self) -> Self {
        *self
    }
}
impl<T> Copy for BoundList<T> {}

impl<T: Clone + Default + PartialEq> BoundList<T> {
    pub fn get(&self) -> Vec<T> {
        if self.many { self.list.get() } else { vec![self.one.get()] }
    }
    pub fn set(&self, values: Vec<T>) {
        if self.many { self.list.set(values) } else { self.one.set(values.into_iter().next().unwrap_or_default()) }
    }
}

pub(crate) fn use_one_or_many<T: Clone + Default + PartialEq>(model: OneOrMany<T>) -> BoundList<T> {
    let (many, one, list) = match model.0 {
        Amount::One(one) => (false, one, Model::default()),
        Amount::Many(list) => (true, Model::default(), list),
    };
    BoundList { many, one: use_model(one), list: use_model(list) }
}
