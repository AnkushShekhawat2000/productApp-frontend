import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Auth } from "../../../network/api";

const Register = () => {
  const authModel = useRef(new Auth());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const signup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const username = e.target.username.value.trim();
    const password = e.target.password.value.trim();

    if (!name || !email || !username || !password) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters .");
      setLoading(false);
      return;
    }

    const signupInfo = { name, email, username, password };

    try {
      const { success, message } = await authModel.current.signup(signupInfo);

      if (success) {
        alert(message);
      } else {
        alert("Signup failed!");
      }
    } catch (error) {
      setError("Something went wrong");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="form-container">
        <form onSubmit={signup}>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <label>Name</label>
          <input name="name" required placeholder="Name" />
          <br />

          <label>Email</label>
          <input type="email" name="email" required placeholder="Email" />
          <br />

          <label>Username </label>
          <input name="username" placeholder="Username" />

          <br />

          <label>Password</label>
          <input
            type="password"
            name="password"
            required
            placeholder="Password"
          />
          <button>{loading ? "Signing up..." : "Signup"}</button>
          <p className="redirect-text">
            Already have an account?
            <Link to="/login"> Log in</Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default Register;
