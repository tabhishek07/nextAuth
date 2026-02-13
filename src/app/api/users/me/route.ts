import { NextRequest, NextResponse } from "next/server";
import {connect} from "@/db/db";
import { getDataFromToken } from "@/helpers/getDataFromToken";
import User from "@/models/userModel";

export async function GET(request: NextRequest){
    await connect();
    try {
        const userDetails = await getDataFromToken(request);
        const userId = typeof userDetails === 'string' ? userDetails : userDetails?.id;
        const user = await User.findOne({_id: userId}).select("-password");

        return NextResponse.json({
            message: "User data fetched successfully",
            user
        })
    } catch (error: any) {
        console.log("Error in GET request:", error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
        });
    }
}