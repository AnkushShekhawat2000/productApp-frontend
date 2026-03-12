import "./style.css";

import {useRef} from "react";
import { Link, useNavigate } from "react-router-dom";
import {Auth} from "../../../network/api"

const Login = () => {

      const authModel = useRef(new Auth());  
      const navigate = useNavigate();

          const login = (e) => {
              e.preventDefault();
              const loginInfo = {
                  loginId: e.target.loginId.value,
                  password: e.target.password.value
              };
              (async function () {
                  let { success } = await authModel.current.login(loginInfo);
                  
                  if(success){
                    navigate("/products");
                  }
              })();
          }
    

  return  (<>

      
              <div className="form-container">
                 <form  onSubmit={login}>
                    <label>Login ID</label>
                    <input  name="loginId" required placeholder="Login ID" />
                     
                  
                     <br />
                    <label>Password</label>
                    <input type="password" name="password" required placeholder="Password" />
                    <button>Login</button>

                     <p className="redirect-text">
                      Don't have an account?
                      <Link to="/register"> Sign up</Link>
                    </p>
                  </form>
                </div>
                </>

          )
  
}

export default Login;
