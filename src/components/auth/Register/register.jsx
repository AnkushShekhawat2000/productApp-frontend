import React, { useRef } from "react";
import { Link } from "react-router-dom";
import {Auth} from "../../../network/api"
import "./style.css";



const Register = () => {

     const authModel = useRef(new Auth());

     const signup = (e) => {
        e.preventDefault();
        const signupInfo = {
            name: e.target.name.value,
            email: e.target.email.value,
            username: e.target.username.value,
            password: e.target.password.value,
        }
        authModel.current.signup(signupInfo);
         
    }

 return (
      <>
              <div className="form-container">
                 <form onSubmit={signup}>
                    <label>Name</label>
                    <input  name="name" required placeholder="Name" />
                        <br />

                    <label>Email</label>
                    <input type="email" name="email" required placeholder="Email" />
                     <br />
                     

                        <label>Username </label>
                    <input   name="username" required placeholder="Username" />
                    
                     <br />
                     
                    <label>Password</label>
                    <input type="password" name="password" required placeholder="Password" />
                    <button>Signup</button>
                     <p className="redirect-text">
                        Already have an account?
                        <Link to="/login"> Log in</Link>
                    </p>
                  </form>
                </div>
                </>)
           
};

export default Register;
