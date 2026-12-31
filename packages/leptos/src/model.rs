use leptos::prelude::*;

/// A value that a component reads and writes.
///
/// Pass an `RwSignal`, a `(ReadSignal, WriteSignal)` pair, or a plain value: the
/// component then starts with it and keeps its own state.
pub struct Model<T: Send + Sync + 'static> {
    value: Signal<T>,
    write: Callback<(T,)>,
}

impl<T: Send + Sync + 'static> Clone for Model<T> {
    fn clone(&self) -> Self {
        *self
    }
}
impl<T: Send + Sync + 'static> Copy for Model<T> {}

impl<T: Clone + PartialEq + Send + Sync + 'static> Model<T> {
    pub fn get(&self) -> T {
        self.value.get()
    }
    pub fn get_untracked(&self) -> T {
        self.value.get_untracked()
    }
    pub(crate) fn with<R>(&self, read: impl FnOnce(&T) -> R) -> R {
        self.value.with(read)
    }
    /// Writes only a value that is different.
    pub fn set(&self, value: T) {
        if self.value.try_get_untracked().is_some_and(|current| current != value) {
            self.write.run((value,));
        }
    }
}

impl<T: Clone + Send + Sync + 'static> From<RwSignal<T>> for Model<T> {
    fn from(signal: RwSignal<T>) -> Self {
        Self { value: signal.into(), write: Callback::new(move |(value,)| signal.set(value)) }
    }
}
impl<T: Clone + Send + Sync + 'static> From<(ReadSignal<T>, WriteSignal<T>)> for Model<T> {
    fn from((read, write): (ReadSignal<T>, WriteSignal<T>)) -> Self {
        Self { value: read.into(), write: Callback::new(move |(value,)| write.set(value)) }
    }
}
impl<T: Clone + Send + Sync + 'static> From<T> for Model<T> {
    fn from(value: T) -> Self {
        RwSignal::new(value).into()
    }
}
impl From<&str> for Model<String> {
    fn from(value: &str) -> Self {
        value.to_string().into()
    }
}
impl<T: Clone + Default + Send + Sync + 'static> Default for Model<T> {
    fn default() -> Self {
        T::default().into()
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

/// The value of a component that holds either one value or several. Pass the same
/// as for a [`Model`], with a single value or a `Vec`.
pub struct OneOrMany<T: Send + Sync + 'static> {
    pub(crate) many: bool,
    value: Signal<Vec<T>>,
    write: Callback<(Vec<T>,)>,
}

impl<T: Send + Sync + 'static> Clone for OneOrMany<T> {
    fn clone(&self) -> Self {
        *self
    }
}
impl<T: Send + Sync + 'static> Copy for OneOrMany<T> {}

impl<T: Clone + PartialEq + Send + Sync + 'static> OneOrMany<T> {
    pub(crate) fn get(&self) -> Vec<T> {
        self.value.get()
    }
    pub(crate) fn set(&self, value: Vec<T>) {
        if self.value.try_with_untracked(|current| *current != value) == Some(true) {
            self.write.run((value,));
        }
    }
}

impl<T: Clone + Default + PartialEq + Send + Sync + 'static> From<Model<T>> for OneOrMany<T> {
    fn from(model: Model<T>) -> Self {
        Self {
            many: false,
            value: Signal::derive(move || vec![model.get()]),
            write: Callback::new(move |(value,): (Vec<T>,)| model.set(value.into_iter().next().unwrap_or_default())),
        }
    }
}
impl<T: Clone + PartialEq + Send + Sync + 'static> From<Model<Vec<T>>> for OneOrMany<T> {
    fn from(model: Model<Vec<T>>) -> Self {
        Self { many: true, value: Signal::derive(move || model.get()), write: Callback::new(move |(value,)| model.set(value)) }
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
    f64, f64: f64, RwSignal<f64>, (ReadSignal<f64>, WriteSignal<f64>);
    f64, Vec<f64>: Vec<f64>, RwSignal<Vec<f64>>, (ReadSignal<Vec<f64>>, WriteSignal<Vec<f64>>);
    String, String: &str, String, RwSignal<String>, (ReadSignal<String>, WriteSignal<String>);
    String, Vec<String>: Vec<&str>, Vec<String>, RwSignal<Vec<String>>, (ReadSignal<Vec<String>>, WriteSignal<Vec<String>>);
}
impl<T: Clone + Default + PartialEq + Send + Sync + 'static> Default for OneOrMany<T>
where
    Model<T>: Into<Self>,
{
    fn default() -> Self {
        Model::<T>::default().into()
    }
}
