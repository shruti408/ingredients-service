import express from "express";
import {
  createIngredient,
  getIngredients,
  getIngredientByName,
  updateIngredient,
  deleteIngredient,
} from "../controllers/ingredientController.js";

const router = express.Router();

router.post("/", createIngredient);        // Create
router.get("/", getIngredients);           // Get all
router.get("/:name", getIngredientByName); // Get one
router.put("/:id", updateIngredient);      // Update
router.delete("/:id", deleteIngredient);   // Delete

export default router;
