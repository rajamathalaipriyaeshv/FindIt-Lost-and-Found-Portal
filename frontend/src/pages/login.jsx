import Nav from "../components/nav";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [formdata, setFormdata] = useState({
    email: "",
    pass: ""
  });

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Email:", formdata.email);
    console.log("Password:", formdata.pass);
    navigate("/home");
  }

  function handleChanges(e) {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value
    });
  }

  return (
    <>
      <Nav />
      <div className="max-w-md mx-auto p-5">
        <h1>FindIt</h1>
        <p>Lost something? Find it here.</p>

        <h2>Welcome Back</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col">
            <label>Email Address</label>
            <input type="email" name="email" placeholder="Enter your email" value={formdata.email} onChange={handleChanges} className="p-2 border" />
          </div>

          <div className="flex flex-col">
            <label>Password</label>
            <input type="password" name="pass" placeholder="Enter your password" value={formdata.pass} onChange={handleChanges} className="p-2 border" />
          </div>

          <div className="text-right">
            <button type="button" className="p-1">Forgot Password?</button>
          </div>

          <button type="submit" className="p-2 border">Login</button>
        </form>

        <p className="mt-4">
          Don't have an account? <Link to="/register" className="p-1">Register</Link>
        </p>
      </div>
    </>
  );
}

export default Login;
