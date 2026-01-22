import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function addUser() {
    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts/1/comments",
        {
          email,
          password,
        },
      );
      console.log("Data added successfully:", res.data);
    } catch (error) {
      console.error("Error occured");
    }
  }
  function handleSubmit(e) {
    e.preventDefault();
    addUser();
    console.log("successfully signed in!");
  }

  return (
    <div className="login">
      <form onSubmit={handleSubmit}>
        <h1>Welcome!</h1>
        <label htmlFor="email">Enter Your Email:</label>
        <input
          type="email"
          name="email"
          id="email"
          value={email}
          placeholder="Enter your email"
          autoComplete="off"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <label htmlFor="password">Enter Your Password:</label>
        <input
          type="password"
          name="password"
          id="password"
          value={password}
          placeholder={"Enter Your Password"}
          autoComplete="new-password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
