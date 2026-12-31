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

impl<T: Clone + PartialEq> Bound<T> {
    /// Renders the component that calls it again when the value changes.
    pub fn get(&self) -> T {
        self.value.read().clone()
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
