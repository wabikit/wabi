/// Joins the recipe and the caller's classes; the caller's Tailwind utilities win.
pub(crate) fn merge(recipe: &str, class: &str) -> String {
    if class.is_empty() { recipe.to_string() } else { tw_merge::tw_merge!(recipe, class) }
}

#[cfg(test)]
mod tests {
    use super::merge;
    use crate::recipes::{badge, button};

    #[test]
    fn the_callers_classes_win() {
        assert_eq!(merge(button::Size::Lg.class(), "h-20 rounded-full"), "px-8 h-20 rounded-full");
    }

    #[test]
    fn theme_colors_and_text_sizes_do_not_conflict() {
        let recipe = format!("{} {}", button::ROOT, button::Appearance::Primary.class());
        let class = merge(&recipe, "bg-destructive");
        for kept in ["text-sm", "text-primary-foreground", "bg-destructive", "hover:bg-primary/90"] {
            assert!(class.split(' ').any(|c| c == kept), "{kept} is missing from {class}");
        }
        assert!(!class.split(' ').any(|c| c == "bg-primary"), "{class}");
        assert!(merge(badge::Appearance::Secondary.class(), "text-lg").contains("text-secondary-foreground"));
    }
}
