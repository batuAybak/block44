import React, { useState } from "react";

const initialState = {
  title: "",
  description: "",
  image: "",
  ingredients: "",
  steps: "",
};

const AddRecipe = ({ onAdd }) => {
  const [form, setForm] = useState(initialState);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description) return;
    onAdd({
      ...form,
      ingredients: form.ingredients
        .split("\n")
        .map((i) => i.trim())
        .filter(Boolean),
      steps: form.steps
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      id: Date.now(),
    });
    setForm(initialState);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: 400,
        margin: "2rem auto",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <h2>Add a New Recipe</h2>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
      />
      <input
        name="image"
        value={form.image}
        onChange={handleChange}
        placeholder="Image URL (optional)"
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        required
      />
      <textarea
        name="ingredients"
        value={form.ingredients}
        onChange={handleChange}
        placeholder="Ingredients (one per line)"
      />
      <textarea
        name="steps"
        value={form.steps}
        onChange={handleChange}
        placeholder="Steps (one per line)"
      />
      <button type="submit">Add Recipe</button>
    </form>
  );
};

export default AddRecipe;
