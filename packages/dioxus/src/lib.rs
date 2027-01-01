#![doc = include_str!("../README.md")]

mod class;
mod components;
#[rustfmt::skip]
#[path = "generated/recipes.rs"]
#[allow(dead_code, non_upper_case_globals)]
mod recipes;
mod icon;
#[rustfmt::skip]
#[path = "generated/kinds.rs"]
#[allow(dead_code)]
mod kinds;
mod model;
mod part;
mod zag;

pub use components::*;
pub use model::{Model, OneOrMany};
