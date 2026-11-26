import Nav from "../components/nav";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { registerschema } from "../components/FormScheme/registerschema";

function Register() {

  const navigate = useNavigate();

  const {register,handleSubmit,formState: { errors }} = useForm({
    resolver: zodResolver(registerschema)
  });

  {/*const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phno, setPhno] = useState("");
  const [pass, setPass] = useState("");
  const [cpass, setcPass] = useState("");*/}

  function onSubmit1(data) {
    console.log(data);
    alert("register successful");
    navigate("/home");
  }

  {/*function handleSubmit(e) {
    e.preventDefault();
    console.log("Full Name:", name);
    console.log("Email:", email);
    console.log("Phone Number:", phno);
    console.log("Password:", pass);
    console.log("Confirm Password:", cpass);
  }*/}

  return (
    <>
      <Nav />
      <div className="max-w-md mx-auto p-5">
        <h1>FindIt</h1>
        <p>Lost something? Find it here.</p>

        <h2>Create Account</h2>

        <form onSubmit={handleSubmit(onSubmit1)} className="flex flex-col gap-3">
          <div className="flex flex-col">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" {...register("name")} className="p-2 border" />
          </div>

          <div className="flex flex-col">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" {...register("email")} className="p-2 border" />
          </div>

          <div className="flex flex-col">
            <label>Phone Number</label>
            <input type="tel" placeholder="Enter your phone number" {...register("phno")} className="p-2 border" />
          </div>

          <div className="flex flex-col">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" {...register("pass")} className="p-2 border" />
          </div>

          <div className="flex flex-col">
            <label>Confirm Password</label>
            <input type="password" placeholder="Confirm your password" {...register("cpass")} className="p-2 border" />
          </div>

          <button type="submit" className="p-2 border">Create Account</button>
          <p className="text-red-500 text-sm">{errors.name?.message}</p>
          <p className="text-red-500 text-sm">{errors.email?.message}</p>
          <p className="text-red-500 text-sm">{errors.phno?.message}</p>
          <p className="text-red-500 text-sm">{errors.pass?.message}</p>
          <p className="text-red-500 text-sm">{errors.cpass?.message}</p>
        </form>

        <p className="mt-4">
          Already have an account? <Link to="/login" className="p-1">Login</Link>
        </p>
      </div>
    </>
  );
}

export default Register;
