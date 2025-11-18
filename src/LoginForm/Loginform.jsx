import React, { useState } from 'react'

function Loginform  ()  {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin (e) {
      e.preventDefault();

      if (email === "saleemsherzad0@gmail.com" && password === "1234") {
        alert("Login SuccessFull")
    } else {
       alert("Invalid Password and Username")
    }
}
  return (
    <div style={{textAlign: "center", marginTop: "40px"}}>
  <h1>Login Form</h1>

  <form onSubmit={handleLogin}>
    <input type="email"
     value={email}
     placeholder='Enter email'
     onChange={(e) => setEmail(e.target.value)}
    />
  </form>

<form onSubmit={handleLogin}>
    <input type="password"
     value={password}
     placeholder='Enter password'
     onChange={(e) => setPassword(e.target.value)}
    />
    <button type='submit'>Login</button>
  </form>

    </div>
  )
}

export default Loginform