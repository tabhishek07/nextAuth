import { connect } from "@/db/db";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export  async function POST(request: NextRequest) {
  try {
    await connect();
    const reqBody = await request.json();

    const { email, password } = reqBody;

    if (!email || !password) {
      return NextResponse.json({
        message: "Please provide all required fields",
        status: 400,
      });
    }

    // check if user exists

    const existingUser = await User.findOne({
      email: email,
    });

    if (!existingUser) {
      return NextResponse.json({
        message: "Invalid credentials",
        status: 400,
      });
    }

    // compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          message: "Invalid credentials",
        },
        { status: 400 },
      );
    }

    //create token data

    const tokenData = {
        id: existingUser._id,
        username: existingUser.username,
        email: existingUser.email,
    }

    // generate token

    const token = jwt.sign(tokenData, process.env.TOKEN_SECRET!, {
        expiresIn: "1d",
    });

    const response = NextResponse.json({
        message: "Login successful",
        success: true,
    })  

    response.cookies.set("token", token, { 
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
    });

    return response;


  } catch (error: any) {
    console.log("something went wrong", error);
    return NextResponse.json({
      message: "Something went wrong",
      error: error.message,
      status: 500,
    });
  }
}
