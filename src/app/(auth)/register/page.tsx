"use client";
import useAxios from "@/app/hooks/useAxios";
import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

type RegisterFormData = {
  name: string;
  email: string;
  password: string;
};

const Page = () => {
  const [showPass, setShowPass] = useState<boolean>(false);
  const axios = useAxios();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>();

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const res = await axios.post("/auth/register", data);

      console.log(res.data);

      Swal.fire({
        icon: "success",
        title: "Account Created",
        text: "You can login now!",
      });

      reset();
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <div>
      <div className="relative w-full min-h-screen">
        <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center">
          <div>
            <div className="shadow-xl rounded-2xl p-8 w-full max-w-md bg-black/10 backdrop-blur-md">
              <h2 className="text-3xl font-extrabold text-center text-indigo-600 mb-2">
                Create Your Account
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("name", { required: "Name is required" })}
                    className="w-full border border-gray-700 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-700"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name.message as string}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /\S+@\S+\.\S+/,
                        message: "Invalid email address",
                      },
                    })}
                    className="w-full border border-gray-700 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-700"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message as string}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Password
                  </label>
                  <input
                    {...register("password", {
                      required: "Password is required",
                      minLength: { value: 6, message: "Minimum 6 characters" },
                      maxLength: {
                        value: 20,
                        message: "Maximum 20 characters",
                      },
                      pattern: {
                        value:
                          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=])[A-Za-z\d@#$%^&+=]{6,}$/,
                        message:
                          "Must contain uppercase, lowercase, number & special character",
                      },
                    })}
                    type={showPass ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full border border-gray-700 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-700"
                  />
                  <p className=" text-gray-800 ml-2 underline">
                    forget password
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-9 text-gray-500 hover:text-indigo-600"
                  >
                    {showPass ? <EyeOff /> : <Eye />}
                  </button>
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password.message as string}
                    </p>
                  )}
                </div>
                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition disabled:opacity-60"
                >
                  {isSubmitting ? "Creating Account..." : "Register"}
                </button>
              </form>

              {/* Divider */}
              <div className="my-5 flex items-center justify-center">
                <div className="border-t border-gray-700 w-1/3"></div>
                <p className="text-gray-800 text-sm mx-2">or</p>
                <div className="border-t border-gray-700 w-1/3"></div>
              </div>

              <p className="text-center text-sm text-gray-700 mt-5">
                All Ready have an account?{" "}
                <a
                  href="/login"
                  className="text-indigo-400 font-semibold hover:underline"
                >
                  Login
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
