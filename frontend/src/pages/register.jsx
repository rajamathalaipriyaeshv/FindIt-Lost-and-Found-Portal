import Nav from "../components/nav";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { registerschema } from "../components/FormScheme/registerschema";
import API from "../components/api";

function Register() {

  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerschema)
  });

  const onSubmit = async (data) => {
    console.log(data);
    try {
      const response = await API.post("/api/users/register", data);
      if (response.data.success === true) {
        alert("Registration Successful");
        navigate("/home", { state: data });
      }
      else {
        alert(response.data?.message);
      }
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div>
      <Nav />
      <div className="w-fit mx-auto p-5 text-blue-600 font-bold text-4xl">
        <h2>Create Account</h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 mt-5 w-100 mx-auto rounded-2xl bg-slate-100 drop-shadow-2xl shadow-gray-400 px-5 py-5">
        <div className="flex flex-col">
          <label>Full Name</label>
          <input type="text" placeholder="Enter your name" {...register("name")} className="mt-1 p-2 border border-gray-500 rounded-lg" />
        </div>
        <p className="text-red-500 text-sm">{errors.name?.message}</p>

        <div className="flex flex-col">
          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" {...register("email")} className="mt-1 p-2 border border-gray-500 rounded-lg" />
        </div>
        <p className="text-red-500 text-sm">{errors.email?.message}</p>

        <div className="flex flex-col">
          <label>Phone Number</label>
          <input type="tel" placeholder="Enter your phone number" {...register("phno")} className="mt-1 p-2 border border-gray-500 rounded-lg" />
        </div>
        <p className="text-red-500 text-sm">{errors.phno?.message}</p>

        <div className="flex flex-col">
          <label>Password</label>
          <input type="password" placeholder="Enter your password" {...register("pass")} className="mt-1 p-2 border border-gray-500 rounded-lg" />
        </div>
        <p className="text-red-500 text-sm">{errors.pass?.message}</p>

        <div className="flex flex-col">
          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm your password" {...register("cpass")} className="mt-1 p-2 border border-gray-500 rounded-lg" />
        </div>
        <p className="text-red-500 text-sm">{errors.cpass?.message}</p>

        <button type="submit" className="p-2 bg-blue-600 w-50 mx-auto text-white font-bold rounded-3xl my-1">Create Account</button>
      </form>

      <p className="mt-5 w-98 mx-auto mb-10">
        Already have an account? <Link to="/login" className="p-1 hover:underline hover:text-blue-600">Login</Link>
      </p>
    </div>
  );
}

export default Register;
