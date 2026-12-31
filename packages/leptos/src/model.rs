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
