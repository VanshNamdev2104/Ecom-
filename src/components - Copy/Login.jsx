import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../features/AuthSlice";

export default function Login({ setToggle }) {
  const navigate = useNavigate();
  const dispatch = useDispatch(); 

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === data.email && user.password === data.password) {
      dispatch(login(user));    
      navigate("/home");          
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
      <form onSubmit={handleSubmit(onSubmit)} className="w-[380px] text-white">

        <h2 className="text-3xl font-semibold mb-1">Welcome back</h2>
        <p className="text-gray-400 mb-8">Sign in to continue</p>

        <div className="mb-6">
          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: "Email is required" })}
            className="w-full bg-transparent border-b"
          />
        </div>

        <div className="mb-6">
          <input
            type="password"
            placeholder="Password"
            {...register("password", { required: "Password is required" })}
            className="w-full bg-transparent border-b"
          />
        </div>

        <button className="w-full bg-white text-black py-3 rounded-md">
          Sign In
        </button>

        <p className="text-center text-gray-400 text-sm mt-6">
          Don't have an account?{" "}
          <span onClick={() => setToggle(p => !p)} className="text-white cursor-pointer">
            Sign up
          </span>
        </p>

      </form>
    </div>
  );
}
