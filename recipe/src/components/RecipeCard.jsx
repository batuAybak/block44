import React from "react";

const RecipeCard = ({ recipe }) => (
  <div className="recipe-card">
    <img src={recipe.image} alt={recipe.title} className="recipe-image" />
    <h2>{recipe.title}</h2>
    <p>{recipe.description}</p>
  </div>
);

export default RecipeCard;
