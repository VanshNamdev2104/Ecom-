import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { register as registerUser } from "../features/AuthSlice";

export default function Signup({ setToggle }) {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    localStorage.setItem("user", JSON.stringify(data));
    dispatch(registerUser(data));
    setToggle(true);
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
      <form onSubmit={handleSubmit(onSubmit)} className="w-[380px] text-white">
        <h2 className="text-3xl font-semibold mb-1">Create account</h2>
        <p className="text-gray-400 mb-8">Sign up to get started</p>

        {/* Full Name */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Full Name"
            {...register("fullName", { required: "Full name is required" })}
            className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-2 placeholder-gray-400"
          />
          {errors.fullName && (
            <p className="text-red-500 text-xs mt-1">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="mb-6">
          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: "Email is required" })}
            className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-2 placeholder-gray-400"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="mb-6">
          <input
            type="tel"
            placeholder="Phone Number"
            {...register("phone", { required: "Phone number is required" })}
            className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-2 placeholder-gray-400"
          />
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="mb-8">
          <input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Min 6 characters" },
            })}
            className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-2 placeholder-gray-400"
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-white text-black py-3 rounded-md font-semibold hover:bg-gray-200 transition"
        >
          Sign Up
        </button>

        <p className="text-center text-gray-400 text-sm mt-6">
          Already have an account?{" "}
          <span
            onClick={() => setToggle((prev) => !prev)}
            className="text-white cursor-pointer"
          >
            Sign in
          </span>
        </p>
      </form>
    </div>
  );
}
