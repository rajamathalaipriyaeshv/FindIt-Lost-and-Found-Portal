import Nav from "../components/nav";
import { useState } from "react";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phno, setPhno] = useState("");
  const [pass, setPass] = useState("");
  const [cpass, setcPass] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (isRegister) {
      console.log("Full Name:", name);
      console.log("Email:", email);
      console.log("Phone Number:", phno);
      console.log("Password:", pass);
      console.log("Confirm Password:", cpass);
    } else {
      console.log("Email:", email);
      console.log("Password:", pass);
    }
  }

  return (
    <>
      <Nav />
      <div className="max-w-md mx-auto p-5">
        <h1>FindIt</h1>
        <p>Lost something? Find it here.</p>

        <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {isRegister && (
            <div className="flex flex-col">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} className="p-2 border" />
            </div>
          )}

          <div className="flex flex-col">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="p-2 border" />
          </div>

          {isRegister && (
            <div className="flex flex-col">
              <label>Phone Number</label>
              <input type="tel" placeholder="Enter your phone number" value={phno} onChange={(e) => setPhno(e.target.value)} className="p-2 border" />
            </div>
          )}

          <div className="flex flex-col">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" value={pass} onChange={(e) => setPass(e.target.value)} className="p-2 border" />
          </div>

          {isRegister && (
            <div className="flex flex-col">
              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm your password" value={cpass} onChange={(e) => setcPass(e.target.value)} className="p-2 border" />
            </div>
          )}

          {!isRegister && (
            <div className="text-right">
              <button type="button" className="p-1">Forgot Password?</button>
            </div>
          )}

          <button type="submit" className="p-2 border">{isRegister ? "Create Account" : "Login"}</button>
        </form>

        <p className="mt-4">
          {isRegister ? "Already have an account? " : "Don't have an account? "}
          <button type="button" onClick={() => setIsRegister(!isRegister)} className="p-1">{isRegister ? "Login" : "Register"}</button>
        </p>
      </div>
    </>
  );
}

export default Login;
