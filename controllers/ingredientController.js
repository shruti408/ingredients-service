import Ingredient from "../models/ingredients.js";

// Create ingredient
export const createIngredient = async (req, res) => {
  try {
    const ingredient = new Ingredient(req.body);
    await ingredient.save();
    res.status(201).json({ message: "Ingredient created", ingredient });
  } catch (err) {
    res.status(500).json({ message: "Error creating ingredient", error: err.message });
  }
};

// Get all ingredients
export const getIngredients = async (req, res) => {
  try {
    const ingredients = await Ingredient.find();
    res.json(ingredients);
  } catch (err) {
    res.status(500).json({ message: "Error fetching ingredients" });
  }
};

// Get one ingredient by name
export const getIngredientByName = async (req, res) => {
  try {
    const ingredient = await Ingredient.findOne({ ingredientName: req.params.name });
    if (!ingredient) return res.status(404).json({ message: "Not found" });
    res.json(ingredient);
  } catch (err) {
    res.status(500).json({ message: "Error fetching ingredient" });
  }
};

// Update ingredient
export const updateIngredient = async (req, res) => {
  try {
    const ingredient = await Ingredient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!ingredient) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Ingredient updated", ingredient });
  } catch (err) {
    res.status(500).json({ message: "Error updating ingredient" });
  }   
};

// Delete ingredient
export const deleteIngredient = async (req, res) => {
  try {
    const ingredient = await Ingredient.findByIdAndDelete(req.params.id);
    if (!ingredient) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Ingredient deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting ingredient" });
  }
};
