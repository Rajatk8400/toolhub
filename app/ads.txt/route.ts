// The publisher ID must match the AdSense account that owns the site.
export function GET() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  if (!client || !/^ca-pub-\d{16}$/.test(client)) {
    return new Response(null, { status: 404 });
  }
  return new Response(`google.com, ${client.slice(3)}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
