import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export const getDataFromToken = (request: NextRequest) => {
    try {
        const token = request.cookies.get("token")?.value || "";

        const decodedToken = jwt.verify(token, process.env.Token_SECRET!);
        console.log("Decoded token:", decodedToken);
        return decodedToken;
        
        
    } catch (error: any) {
        console.log("Error in getDataFromToken", error);
        throw new Error(error.message);
    }
}