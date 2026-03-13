import "./style.css";

import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Auth } from "../../../network/api";

const Login = () => {
  const authModel = useRef(new Auth());
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const loginId = e.target.loginId.value.trim();
    const password = e.target.password.value.trim();

    if (!loginId || !password) {
      setError("All fields are required.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }

    const loginInfo = { loginId, password };
    (async function () {
      let { success, message } = await authModel.current.login(loginInfo);
      if (success) {
        alert("Login successful!");
        navigate("/products");
      } else {
        setError(message);
        alert("Login failed!");
      }
      setLoading(false);
    })();
  };

  return (
    <>
      <div className="form-container">
        <form onSubmit={login}>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <label>Login ID</label>
          <input name="loginId" required placeholder="Login ID" />

          <br />
          <label>Password</label>
          <input
            type="password"
            name="password"
            required
            placeholder="Password"
          />
          <button>{loading ? "Logging in..." : "Login"}</button>

          <p className="redirect-text">
            Don't have an account?
            <Link to="/register"> Sign up</Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;
