"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function LoginPage(){
   const router = useRouter();

  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);


  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const onLogin = async() => {
    console.log("login button hit");
    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;

    if(!email || !password){
      toast.error("Provide all credentials");
    }

    try {

      setLoading(true);

      const response = await axios.post("api/users/login", {
        email,
        password,
      },{withCredentials: true});

      toast.success("Login successful");
      // router.push(`/profile/${response.data.userId}`);
      router.push("/profile");
    } catch (error: any) {
      console.log(error);
      const message = error.response?.data?.message || "Login failed";
      toast.error(message)
    } finally {
      setLoading(false);
    }

  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="flex flex-col items-center justify-center border border-white rounded-lg h-full w-full mx-5 md:mx-0 md:h-3/5 md:w-2/6">
        <h1 className="text-2xl pt-4 mt-1">Login</h1>
        <div className="p-6">
          <input    
            type="text"
            ref={emailRef}
            placeholder="Email"
            className="text-white p-2 border rounded-md w-full mb-2 "
          />
          <input
            type="text"
            ref={passwordRef}
            placeholder="Password"
            className="text-white p-2 border rounded-md w-full mb-2 "
          />
         <button
            onClick={onLogin}
            disabled={loading}
            className={`w-full rounded-md p-2 font-bold transition-all ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-white text-black hover:bg-gray-200"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
          <p className="text-sm text-gray-500 text-center p-1">Don't have an account?<span className="text-blue-500"><Link href="/signup"> Signup</Link></span></p>
        </div>
      </div>
    </div>
  );
}