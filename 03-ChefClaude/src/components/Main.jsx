import { useState, useRef, useEffect } from 'react';
import Ingredients from './Ingredients';
import Recipe from './Recipe';

import { getRecipeFromMistral } from "../ai_api.js"

const Main = () => {
  const [ingredients, setIngredients] = useState(['chicken', 'all main spices', 'corn', 'heavy cream', 'pasta']);
  const [recipe, setRecipe] = useState('')
  const recipeSection = useRef(null)

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients(prevIngredients => [...prevIngredients, newIngredient]);
  }

  async function getRecipe() {
    // setRecipeShown(prevShown => !prevShown)
    const generatedRecipe = await getRecipeFromMistral(ingredients)
    setRecipe(generatedRecipe)
  }

  useEffect(()=> {
    if (recipe !== "" && recipeSection.current !== null) {
      recipeSection.current.scrollIntoView({behavior: "smooth"})
    }
  }, [recipe])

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
      <Ingredients ingredients={ingredients} toggleRecipeShown={getRecipe} ref={recipeSection}/>
      {recipe && <Recipe recipe={recipe}/>}
    </main>
  )
}

export default Main