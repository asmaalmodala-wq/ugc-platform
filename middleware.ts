import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// هنا نقول له: أي صفحة تبدأ بـ /dashboard هي صفحة محميّة
const isProtectedRoute = createRouteMatcher(['/dashboard(.*)']);

export default clerkMiddleware(async (auth, req) => {
 if (isProtectedRoute(req)) await auth.protect();
});

export const config = {
  matcher: [
    // هذا السطر يخلي الحارس يراقب كل شيء عدا ملفات النظام والصور
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // وهذا يخليه يراقب العمليات البرمجية
    '/(api|trpc)(.*)',
  ],
};