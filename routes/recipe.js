const express = require("express");
const {
  getRecipes,
  getRecipe,
  addRecipe,
  editRecipe,
  deleteRecipe,
  upload,
} = require("../controller/recipeController");
const verifyToken = require("../middleware/auth");
const router = express.Router();

router.post("/", upload.single("file"), verifyToken, addRecipe);
router.put("/:id", upload.single("file"), editRecipe);
router.delete("/:id", deleteRecipe);
router.get("/", getRecipes);
router.get("/:id", getRecipe);

module.exports = router;
