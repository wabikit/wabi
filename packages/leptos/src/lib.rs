#![doc = include_str!("../README.md")]

mod class;
mod components;
#[rustfmt::skip]
#[path = "generated/recipes.rs"]
#[allow(dead_code, non_upper_case_globals)]
mod recipes;
mod floating;
mod icon;
mod model;
mod part;
mod zag;

pub use components::*;
pub use model::{Model, OneOrMany};
