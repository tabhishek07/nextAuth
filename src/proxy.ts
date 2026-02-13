import { match } from "assert";
import { NextRequest, NextResponse } from "next/server";


export function proxy(request: NextRequest){
    const  path  = request.nextUrl.pathname;

    const isPublcPath = path === '/login' || path === '/signup'

    const token = request.cookies.get("token")?.value || "";

    if(isPublcPath && token){
        return NextResponse.redirect(new URL("/", request.nextUrl));
    }
    if(!isPublcPath && !token){
        return NextResponse.redirect(new URL("/login", request.nextUrl));
    }

}

export const config = {
    matcher: [
        '/',
        '/login',
        '/signup',
        '/profile', 
        '/profile/:path*'
    ],     
    
}
