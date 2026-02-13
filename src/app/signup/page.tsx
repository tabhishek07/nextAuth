"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function SignPage() {
  const router = useRouter();
  const usernameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const onSignup = async () => {
    const username = usernameRef.current?.value;
    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;

    if (!username || !email || !password) {
      toast.error("Provide all credentials");
      return;
    }

    try {
      setLoading(true);

      const reaponse = await axios.post("api/users/signup", {
        username,
        email,
        password,
      });

      toast.success("Signup successful", {
        style: {
          border: "1px solid #00FF00",
          padding: "16px",
          color: "#76cf76",
          backgroundColor: "#000",
        },
      });
      router.push("/login");
    } catch (error: any) {
      console.log(error);
      const message = error.response?.data?.message || "Signup failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="flex flex-col items-center justify-center border border-white rounded-lg h-full w-full md:h-3/5 md:w-2/6 mx-5 md:mx-0">
        <h1 className="text-2xl pt-4 mt-1">Signup</h1>
        <div className="p-6">
          <input
            type="text"
            ref={usernameRef}
            placeholder="Username"
            className="text-white p-2 border rounded-md w-full mb-2 "
          />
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
            onClick={onSignup}
            disabled={loading}
            className={`w-full rounded-md p-2 font-bold transition-all ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-white text-black hover:bg-gray-200"
            }`}
          >
            {loading ? "Signing up..." : "Signup"}
          </button>
          <p className="text-sm text-gray-500 text-center p-1">
            Already have an account?
            <span className="text-blue-500">
              <Link href="/login"> Login</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
