use leptos::{
    attr::{
        Attribute,
        any_attribute::{AnyAttribute, IntoAnyAttribute},
    },
    prelude::*,
    tachys::{
        hydration::Cursor,
        view::{Position, PositionState, any_view::AnyViewState},
    },
};

use crate::zag::{Zag, attach};

/// Content that floats next to its trigger. It renders in place, hidden, and moves
/// under `<body>` once the page runs; the outer element stays to mark its place.
pub(crate) fn anchored(zag: Zag, positioner: &'static str, content: AnyView) -> AnyView {
    view! {
        <div style="display:contents" use:attach=zag.part("portal")>
            <div use:attach=zag.part("positioner") hidden class=positioner>{content}</div>
        </div>
    }
    .into_any()
}

/// Content inside wrappers of its own, where the attributes of the caller belong
/// on the content. `AttributeInterceptor` builds its view once per set of
/// attributes, which would use up the children on the first.
pub(crate) struct Floating {
    content: AnyView,
    attrs: Vec<AnyAttribute>,
    wrap: Box<dyn FnOnce(AnyView) -> AnyView + Send>,
}

impl Floating {
    pub fn new(content: impl IntoAny, wrap: impl FnOnce(AnyView) -> AnyView + Send + 'static) -> Self {
        Self { content: content.into_any(), attrs: Vec::new(), wrap: Box::new(wrap) }
    }
    fn view(self) -> AnyView {
        (self.wrap)(if self.attrs.is_empty() { self.content } else { self.content.add_any_attr(self.attrs).into_any() })
    }
}

impl Render for Floating {
    type State = AnyViewState;

    fn build(self) -> Self::State {
        self.view().build()
    }
    fn rebuild(self, state: &mut Self::State) {
        self.view().rebuild(state)
    }
}

impl AddAnyAttr for Floating {
    type Output<NewAttr: Attribute> = Self;

    fn add_any_attr<NewAttr: Attribute>(mut self, attr: NewAttr) -> Self {
        self.attrs.push(attr.into_cloneable_owned().into_any_attr());
        self
    }
}

impl RenderHtml for Floating {
    type AsyncOutput = AnyView;
    type Owned = Self;

    const MIN_LENGTH: usize = 0;

    fn dry_resolve(&mut self) {
        self.content.dry_resolve();
    }
    async fn resolve(self) -> Self::AsyncOutput {
        self.view().resolve().await
    }
    fn to_html_with_buf(
        self, buf: &mut String, position: &mut Position, escape: bool, mark_branches: bool, extra_attrs: Vec<AnyAttribute>,
    ) {
        self.add_any_attr(extra_attrs).view().to_html_with_buf(buf, position, escape, mark_branches, Vec::new());
    }
    fn hydrate<const FROM_SERVER: bool>(self, cursor: &Cursor, position: &PositionState) -> Self::State {
        self.view().hydrate::<FROM_SERVER>(cursor, position)
    }
    async fn hydrate_async(self, cursor: &Cursor, position: &PositionState) -> Self::State {
        self.view().hydrate_async(cursor, position).await
    }
    fn into_owned(self) -> Self::Owned {
        self
    }
}
