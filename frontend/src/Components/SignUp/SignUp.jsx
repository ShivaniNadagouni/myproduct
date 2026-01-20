import React, { useState } from 'react'
import './SignUp.css'
import { assets } from '../../assets/assets'
import {Link, useNavigate} from 'react-router-dom';
const SignUp = ({setIsSignedUp}) => {

  const [currState,setCurrState]=useState("Login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate=useNavigate();

  const authorization = async(e) => {
    e.preventDefault();
    if(!email||!password){
      setError("All fields are required");
      return;
    }
    if (currState === "Sign Up") {
    if (!password || !confirmPassword ||!name || !email) {
      setError("All fields are required");
      return;
    }
    if (password !== confirmPassword) {
    setError("Password and Confirm Password do not match");
    return;
   }  
  }
  const url=currState==="Login"?"http://localhost:8080/login":"http://localhost:8080/signup";
  const body=currState==="Login"?{email,password}:{name,email,password};
  const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
  });
  const data = await response.json();

  
  if (data.message.toLowerCase().includes("successful")) {
    localStorage.setItem("customerId",data.customerId);
      setIsSignedUp(true);
      navigate("/home");
    } else {
      setError(data.message);
    }
  };
  return (
    <div className='sign-up' style={{backgroundImage:`url(${assets.bg_image})`}}>
        <form action="" className="signup-container" onSubmit={authorization}>
        <div className="signup-title">
            <h2>{currState}</h2>
        </div>
        <div className="signup-inputs">
            {currState!=="Login" && (<input type="text" placeholder='Enter Your Name' value={name} onChange={(e)=>setName(e.target.value)} required />)}
            <input type="email" placeholder='Enter Your Email' value={email} onChange={(e)=>setEmail(e.target.value)} required/>
            <input type="password" placeholder='Enter Your Password' value={password} onChange={(e)=>setPassword(e.target.value)} required />
            {currState!=="Login" && (<input type="password" placeholder='Confirm Password' value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} required/>)}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
        <button type='submit'>{currState==="Sign Up"?"Create account":"Login"}</button>
        {currState!=="Login" && (<div className="signup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the Terms & Privacy Policy</p>
        </div>)}
        <div className='account-change'>
        {currState==="Login"? <p>Create a New Account? <span onClick={()=>setCurrState("Sign Up")}>Click Here</span> </p> 
                            : <p>Already Have an Account? <span onClick={()=>setCurrState("Login")}>Login Here</span> </p>}
        </div>

        </form> 
    </div>
  )
}

export default SignUp