import { NextResponse } from "next/server";
import { auth } from "./auth";
export default auth((req) => {
    const isLoggedIn = !!req.auth?.user?.token && !req.auth?.user?.error;
    if (!isLoggedIn) {
        return NextResponse.redirect(new URL("/login", req.url));
    }
    return NextResponse.next();
});
export const config = {
    matcher: ["/", "/products/:path*", "/category/:path*"],
};
