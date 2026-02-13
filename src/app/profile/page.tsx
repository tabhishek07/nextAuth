"use client";
import React, {useState} from "react";
import toast from "react-hot-toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function ProfilePage({userId}: {userId: string}) {
  const router = useRouter();
  const [userData, setUserData] = useState("nothing");
  // logout function
  const onLogout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout successful");
      router.push("/login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }

  };

  // get user data from token and display it on the page

  const getUserDetails = async () => {
    try {
      
      const response = await axios.get("/api/users/me");
      console.log(response.data);
      console.log("ha bhai ",response.data.user.username);

      setUserData(response.data.user.username);

    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <h1 className="text-2xl">Profile Page</h1>
      <button
        onClick={onLogout}
        className="ml-4 px-4 py-2 bg-red-500 text-white rounded"
      >
        Logout
      </button>
      
      <h2 className="text-lg mt-4 text-white px-3 ml-2 text-center border ">{userData === "nothing" ? "No data" : userData}
        
      </h2>
      <button
        onClick={getUserDetails}
        className="ml-4 px-4 py-2 bg-red-500 text-white rounded"
      >
        Get User Details
      </button>
    </div>
  );
}
