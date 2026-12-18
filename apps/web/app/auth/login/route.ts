export function GET() {
  return new Response(null, {
    status: 303,
    headers: {
      Location: "https://undugupamoja.vercel.app/auth/login",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
