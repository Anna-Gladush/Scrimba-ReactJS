const Ingredients = ({ingredients, toggleRecipeShown, ref}) => {
    const ingredientList = ingredients.map(ingredient => {
    return (
      <li key={ingredient}>{ingredient}</li>
    )
  })
  return (
    <>
      {ingredientList.length > 0 && (<section>
        <h2>Ingridients at hand:</h2>
        <ul className='ingredients-list' aria-live='polite'>
          {ingredientList}
        </ul>
        {ingredientList.length > 3 && (<div className="get-recipe-container">
          <div ref={ref}>
            <h3>Ready for a recipe?</h3>
            <p>Generate a recipe from your list of ingredients.</p>
          </div>
          <button onClick={toggleRecipeShown}>Get a recipe</button>
        </div>)}
      </section>)}
    </>
  )
}

export default Ingredients