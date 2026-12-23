import { jwtVerify } from 'jose';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const secret =  Uint8Array.from(atob(process.env.JWT_SECRET!), (c) => c.charCodeAt(0));

export async function proxy(request: NextRequest) {

    const { pathname } = request.nextUrl;

    if (pathname.startsWith('/api/')) {
        return NextResponse.next();
    }

    const token = request.cookies.get('AUTH_TOKEN')?.value;

    if (!token) {
        if (pathname === '/signIn' || pathname === '/' || pathname === '/hireShop' || pathname.startsWith('/hireShop/') || pathname === '/contact' || pathname === '/cart' || pathname.startsWith('/api/')) {
            return NextResponse.next();
        }

        return NextResponse.redirect(
            new URL('/signIn', request.url)
        );
    }

    try {

        await jwtVerify(token, secret, {
            algorithms: ['HS256'],
        });   

        if (pathname === '/') {
            return NextResponse.next();
        }

        if (pathname === '/hireShop' || pathname.startsWith('/hireShop/')) {
            return NextResponse.next();
        }

        if (pathname === '/contact') {
            return NextResponse.next();
        }

        if (pathname === '/cart') {
            return NextResponse.next();
        }

        if (pathname === '/signIn') {

            if (token) {
                return NextResponse.redirect(
                    new URL('/dashboard', request.url)
                );
            }

            return NextResponse.next();
        }

        return NextResponse.next();

    } catch (err) {
        
        const response = NextResponse.redirect(new URL('/signIn', request.url));
        response.cookies.delete('AUTH_TOKEN');
        return response;
        
    }

}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|_next/webpack-hmr|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|woff|woff2|webmanifest)$).*)',
    ],
};
