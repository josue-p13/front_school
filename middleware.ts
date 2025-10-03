import {NextResponse, NextRequest} from 'next/server';

const publicRoutes = ['/', '/login']

export function middleware(request :NextRequest){
    const path = request.nextUrl.pathname
    const isPublic = publicRoutes.some(route => path === route  || path.startsWith(`${route}/`)) //route es una instancia de la lista
    const cookie = request.cookies.get('auth-token')?.value

    if(!isPublic && !cookie){
        return NextResponse.redirect(new URL('/login', request.url))
    }

    if(isPublic && cookie && path === '/login'){
        return NextResponse.redirect(new URL('dashboard', request.url))
    }

    return NextResponse.next()

}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'], //son excepciones, para que solo funcione rutas de paginas
};