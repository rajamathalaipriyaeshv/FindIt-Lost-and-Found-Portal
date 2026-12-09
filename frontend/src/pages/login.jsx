import Nav from "../components/nav";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../components/api";
import { jwtDecode } from "jwt-decode"

function Login() {
  const [logindata, setLogindata] = useState({
    email: "",
    pass: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      const response = await API.post("/api/auth/login",logindata)
      if(response.data?.success === true){
        localStorage.setItem("token", response.data.token)
        const decode = jwtDecode(response.data.token)
        console.log(response.data?.user)
        console.log(response.data.token)
        if(decode.role === "admin"){
          alert(response?.data?.message)
          navigate("/admin/admindash",{state:response.data.user})
        }
        else{          
          alert("Login Successful")
          navigate("/home",{state: response.data?.user})
        }
      }
      else{
        alert("Login failed");
      }
    }
    catch(error){
      alert(error.response?.data?.message)
    }
  }

  function handleChanges(e) {
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }

  return (
    <div>
      <Nav />
      <div className="w-fit mx-auto p-5 text-blue-600 font-bold text-4xl">
        <h2>Welcome Back !</h2>
      </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-5 w-100 mx-auto rounded-2xl bg-slate-100 drop-shadow-2xl shadow-gray-400 px-5 py-5">
          <div className="flex flex-col">
            <label>Email Address</label>
            <input type="email" name="email" placeholder="Enter your email" value={logindata.email} onChange={handleChanges} className="mt-1 p-2 border border-gray-500 rounded-lg" />
          </div>

          <div className="flex flex-col">
            <label>Password</label>
            <input type="password" name="pass" placeholder="Enter your password" value={logindata.pass} onChange={handleChanges} className="mt-1 p-2 border border-gray-500 rounded-lg" />
          </div>

          <div className="text-right">
            <button type="button" className="p-1">Forgot Password?</button>
          </div>

          <button type="submit" className="p-2 bg-blue-600 w-30 mx-auto text-white font-bold rounded-3xl my-1">Login</button>
        </form>
        

        <p className="mt-5 w-98 mx-auto">
          Don't have an account? <Link to="/register" className="p-1 hover:underline hover:text-blue-600">Register</Link>
        </p>
    </div>
  );
}

export default Login;