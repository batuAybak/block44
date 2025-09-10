import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useParams,
} from "react-router-dom";
import initialRecipes from "./data/recipes";
import RecipeCard from "./components/RecipeCard";
import RecipeDetail from "./components/RecipeDetail";
import AddRecipe from "./components/AddRecipe";

function RecipeList({ recipes, onAdd }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const filtered = recipes.filter(
    (r) =>
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.ingredients.some((i) => i.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <div className="app-container">
      <h1>Recipe App</h1>
      <input
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 20, padding: 8, width: "100%", maxWidth: 400 }}
      />
      <AddRecipe onAdd={onAdd} />
      <div className="recipe-list">
        {filtered.length === 0 && <p>No recipes found.</p>}
        {filtered.map((recipe) => (
          <div
            key={recipe.id}
            onClick={() => navigate(`/recipe/${recipe.id}`)}
            style={{ cursor: "pointer" }}
          >
            <RecipeCard recipe={recipe} />
          </div>
        ))}
      </div>
    </div>
  );
}

function RecipeDetailPage({ recipes }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = recipes.find((r) => r.id === Number(id));
  return <RecipeDetail recipe={recipe} onBack={() => navigate("/")} />;
}

function App() {
  const [recipes, setRecipes] = useState(initialRecipes);
  const handleAdd = (recipe) => setRecipes([recipe, ...recipes]);
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<RecipeList recipes={recipes} onAdd={handleAdd} />}
        />
        <Route
          path="/recipe/:id"
          element={<RecipeDetailPage recipes={recipes} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
