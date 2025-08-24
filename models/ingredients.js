import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema({
  // General Info
  ingredientName: { type: String, required: true },
  scientificName: String,
  sanskritName: String,
  description: String,
  ingredientImage: String, // store URL or base64
  
  // Why to Use
  whyToUse: [String],

  // Prakriti Impact
  prakritiImpact: {
    vata: { value: String, reason: String },
    kapha: { value: String, reason: String },
    pitta: { value: String, reason: String },
  },

  // Benefits
  benefits: [{ emoji: String, benefit: String }],

  // Ayurvedic Properties
  ayurvedicProperties: {
    rosa: String,
    veerya: String,
    guna: String,
    vipaka: String,
  },

  // Formulations
  formulations: [{ icon: String, description: String }],

  // Therapeutic Uses
  uses: [String],

  // Plant parts
  plant: [{ part: String, description: String }],

  // Other fields
  bestCombinedWith: String,
  geographicalLocation: String,
}, { timestamps: true });

export default mongoose.model("Ingredient", ingredientSchema);
