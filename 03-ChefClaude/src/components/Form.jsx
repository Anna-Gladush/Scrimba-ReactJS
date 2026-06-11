const Form = () => {
  function signUp(formData) {
    const email = formData.get("email")
    const password = formData.get("password")
    console.log(email, password)
  }

  return (
    <section>
      <h1>Signup Form:</h1>
      <form action={signUp}>
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" placeholder="joe@shmoe.com" />
        <br />
        <label htmlFor="password">Password:</label>
        <input type="password" name="password" id="password" placeholder="**********" />
        <button>Submit</button>
      </form>
    </section>
  )
}

export default Form