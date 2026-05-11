import React, { useState } from "react";
import { Mail, Lock, User, Eye, EyeOff, } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { registerAPI, loginAPI, googleLoginAPI, } from "../services/allAPI";
import { ToastContainer, toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

function Auth({ register }) {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [userDetails, setUserDetails] =
    useState({ username: "", email: "", password: "", });

  // handle register
  const handleRegister = async (e) => {
    e.preventDefault();
    const { username, email, password } = userDetails;

    if (username && email && password) {
      try {
        const result = await registerAPI(userDetails);

        if (result.status === 200) {
          toast.success(
            "Successfully Registered"
          );

          setUserDetails({
            username: "", email: "", password: "",

          });

          setTimeout(() => {
            navigate("/login");
          }, 2000);
        }
      } catch (err) {
        toast.error(
          err.response?.data ||
          "Something went wrong"
        );
      }
    } else {
      toast.warning("Please fill the form");
    }
  };

  // handle login
  const handleLogin = async (e) => {
    e.preventDefault();

    const { email, password } = userDetails;

    if (email && password) {
      try {
        const result = await loginAPI(userDetails);

        if (result.status === 200) {
          toast.success("Login Successful");
          sessionStorage.setItem("token", result.data.token);
          sessionStorage.setItem("user", JSON.stringify(result.data.user));

          setUserDetails({ username: "", email: "", password: "" });

          setTimeout(() => {
            if (result.data.user.role == "admin") {
              navigate('/admin/home')
            } else {
              navigate('/')
            }
          }, 2000);
        }
      } catch (err) {
        toast.error(
          err.response?.data ||
          "Invalid Credentials"
        );
      }
    } else {
      toast.warning("Please fill the form");
    }
  };

  // google login
  const handleGoogleLogin = async (credentialResponse) => {
    // console.log("inside google login");
    // console.log(credentialResponse);
    const decode = jwtDecode(credentialResponse.credential);
    // console.log(decode.email, decode.name, decode.picture);
    try {
      const result = await googleLoginAPI({ username: decode.name, email: decode.email, password: "googlepassword", picture: decode.picture });
      if (result.status === 200) {
        toast.success("Google Login Successful");
        sessionStorage.setItem("token", result.data.token);
        sessionStorage.setItem("user", JSON.stringify(result.data.user));

        setTimeout(() => {
          navigate("/");
        }, 2000);
      }
    } catch (err) {
      toast.error("Google Login Failed");
    }
  };

  return (
    <>
      <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative px-4">

        <div className="absolute w-[350px] h-[350px] bg-green-500/30 blur-[140px] rounded-full top-10 left-10"></div>

        <div className="absolute w-[300px] h-[300px] bg-green-400/20 blur-[130px] rounded-full bottom-10 right-10"></div>

        <div className="relative z-10 w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white">
              {register
                ? "Register"
                : "Login"}
            </h1>

            <p className="text-gray-400 mt-2">
              {register
                ? "Create your new account"
                : "Login to your account"}
            </p>
          </div>

          {register && (
            <div className="flex items-center bg-white/10 rounded-full px-4 py-3 mb-5 border border-white/10">

              <div className="bg-green-500/20 p-3 rounded-full">
                <User
                  className="text-green-400"
                  size={20}
                />
              </div>

              <input
                type="text"
                placeholder="Enter your Username"
                value={userDetails.username}
                onChange={(e) =>
                  setUserDetails({
                    ...userDetails,
                    username:
                      e.target.value,
                  })
                }
                className="bg-transparent outline-none border-none focus:outline-none focus:ring-0 text-white placeholder-gray-400 ml-3 w-full"
              />
            </div>
          )}

          <div className="flex items-center bg-white/10 rounded-full px-4 py-3 mb-5 border border-white/10">

            <div className="bg-green-500/20 p-3 rounded-full">
              <Mail
                className="text-green-400"
                size={18}
              />
            </div>

            <input
              type="email"
              placeholder="Enter your Email"
              value={userDetails.email}
              onChange={(e) =>
                setUserDetails({
                  ...userDetails,
                  email: e.target.value,
                })
              }
              className="bg-transparent outline-none border-none focus:outline-none focus:ring-0 text-white placeholder-gray-400 ml-3 w-full"
            />
          </div>

          <div className="flex items-center bg-white/10 rounded-full px-4 py-3 mb-6 border border-white/10">

            <div className="bg-green-500/20 p-3 rounded-full">
              <Lock
                className="text-green-400"
                size={20}
              />
            </div>

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter your Password"
              value={userDetails.password}
              onChange={(e) =>
                setUserDetails({
                  ...userDetails,
                  password:
                    e.target.value,
                })
              }
              className="bg-transparent outline-none border-none focus:outline-none focus:ring-0 text-white placeholder-gray-400 ml-3 w-full"
            />

            <button
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
            >
              {showPassword ? (
                <EyeOff
                  className="text-gray-400"
                  size={20}
                />
              ) : (
                <Eye
                  className="text-gray-400"
                  size={20}
                />
              )}
            </button>
          </div>

          <button
            onClick={
              register ? handleRegister : handleLogin
            }
            className="w-full bg-green-500 hover:bg-green-600 transition-all duration-300 text-white py-3 rounded-full font-semibold shadow-lg shadow-green-500/30">
            {register
              ? "Register"
              : "Login"}
          </button>

          {/* //GoogleLogin */}
          {register && (
            <>
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-[1px] bg-white/10 "></div>

                <p className="text-gray-400 text-sm">
                  OR
                </p>

                <div className="flex-1 h-[1px] bg-white/10"></div>
              </div>
              <div className="flex justify-center ">
                <GoogleLogin onSuccess={handleGoogleLogin}
                  onError={() => {
                    console.log("Login Failed");
                  }}
                />
              </div>
            </>
          )}

          <p className="text-center text-gray-400 text-sm mt-6">
            {register
              ? "Already have an account?"
              : "Don't have an account?"}

            <Link
              to={
                register
                  ? "/login"
                  : "/register"
              }
              className="text-green-400 ml-1 cursor-pointer hover:underline"
            >
              {register
                ? "Login"
                : "Register"}
            </Link>
          </p>
        </div>
      </div>

      {/* Toast */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
      />
    </>
  );
}

export default Auth;