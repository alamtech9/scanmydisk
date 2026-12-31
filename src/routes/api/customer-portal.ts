import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/customer-portal")({ server: { handlers: { GET: () => {
 try {
 const raw = (process.env.DODO_CUSTOMER_PORTAL_URL ?? "").trim();
 const url = new URL(raw);
 if (url.origin !== "https://customer.dodopayments.com" || !/^\/login\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname) || url.search || url.hash) throw new Error("Invalid portal");
 return new Response(null, { status: 302, headers: { Location: url.href, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
 } catch { return new Response("Customer Portal is being connected. Your licence is also in your Dodo purchase email. For help, DM @hiii_firoj on X (https://x.com/hiii_firoj) or visit https://www.scanmydisk.com/license.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } }); }
} } } });
