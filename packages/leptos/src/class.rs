use leptos::prelude::*;

/// Joins the recipe and the caller's classes; the caller's Tailwind utilities win.
pub(crate) fn merge(recipe: &str, class: MaybeProp<String>) -> String {
    match class.get() {
        Some(class) if !class.is_empty() => tw_merge::tw_merge!(recipe, class),
        _ => recipe.to_string(),
    }
}

#[cfg(test)]
mod tests {
    use super::merge;
    use crate::recipes::{badge, button};

    #[test]
    fn the_callers_classes_win() {
        let class = merge(button::Size::Lg.class(), "h-20 rounded-full".into());
        assert_eq!(class, "px-8 h-20 rounded-full");
    }

    #[test]
    fn theme_colors_and_text_sizes_do_not_conflict() {
        let recipe = format!("{} {}", button::ROOT, button::Appearance::Primary.class());
        let class = merge(&recipe, "bg-destructive".into());
        for kept in ["text-sm", "text-primary-foreground", "bg-destructive", "hover:bg-primary/90"] {
            assert!(class.split(' ').any(|c| c == kept), "{kept} is missing from {class}");
        }
        assert!(!class.split(' ').any(|c| c == "bg-primary"), "{class}");
        assert!(merge(badge::Appearance::Secondary.class(), "text-lg".into()).contains("text-secondary-foreground"));
    }
}
