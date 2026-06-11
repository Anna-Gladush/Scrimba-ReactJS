import { useState } from 'react';

const Main = () => {
  const [ingredients, setIngredients] = useState([]);

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients(prevIngredients => [...prevIngredients, newIngredient]);
  }

  const ingredientList = ingredients.map(ingredient => {
    return (
      <li key={ingredient}>{ingredient}</li>
    )
  })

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
      <ul>
        {ingredientList}
      </ul>
    </main>
  )
}

export default Main