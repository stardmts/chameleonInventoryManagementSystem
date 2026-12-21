
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {

    const { pathname } = request.nextUrl;

    if (pathname.startsWith('/api/')) {
        return NextResponse.next();
    }

    const token = request.cookies.get('AUTH_TOKEN')?.value;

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

    // Protect frontend pages
    if (!token) {
        return NextResponse.redirect(
            new URL('/signIn', request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|_next/webpack-hmr|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|woff|woff2|webmanifest)$).*)',
    ],
};
