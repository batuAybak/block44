import React from "react";

const RecipeDetail = ({ recipe, onBack }) => {
  if (!recipe) return <div>No recipe found.</div>;
  return (
    <div className="recipe-detail">
      <button onClick={onBack}>&larr; Back</button>
      <h2>{recipe.title}</h2>
      <img src={recipe.image} alt={recipe.title} className="recipe-image" />
      <p>{recipe.description}</p>
      <h3>Ingredients</h3>
      <ul>
        {recipe.ingredients.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
      <h3>Steps</h3>
      <ol>
        {recipe.steps.map((step, idx) => (
          <li key={idx}>{step}</li>
        ))}
      </ol>
    </div>
  );
};

export default RecipeDetail;
