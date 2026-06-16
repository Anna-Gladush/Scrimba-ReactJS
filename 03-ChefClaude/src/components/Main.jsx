import { useState } from 'react';
import Ingredients from './Ingredients';
import Recipe from './Recipe';

import { getRecipeFromMistral } from "../ai_api.js"

const Main = () => {
  const [ingredients, setIngredients] = useState([]);
  const [recipe, setRecipe] = useState('')

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients(prevIngredients => [...prevIngredients, newIngredient]);
  }

  async function getRecipe() {
    // setRecipeShown(prevShown => !prevShown)
    const generatedRecipe = await getRecipeFromMistral(ingredients)
    setRecipe(generatedRecipe)
  }

  return (
    <main>
      <form action={addIngredient} className="add-ingredient-form">
        <input 
          aria-level="Add ingredient" 
          type="text"
          placeholder="e.g. oregano"
          name="ingredient"
        />
        <button>Add Ingredient</button>
      </form>
      <Ingredients ingredients={ingredients} toggleRecipeShown={getRecipe}/>
      {recipe && <Recipe recipe={recipe}/>}
    </main>
  )
}

export default Main