import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!
  );

const money = (value: number) =>
  new Intl.NumberFormat("es-SV", { style: "currency", currency: "USD" }).format(value);

type OrderItem = { product_name: string; unit_price: number; quantity: number; line_total: number };

type Order = {
  id: string;
  customer_name: string | null;
  customer_email: string;
  shipping_address: string | null;
  subtotal: number;
  shipping: number;
  total: number;
  created_at: string;
  order_items: OrderItem[];
};

function renderEmail(order: Order) {
  const rows = order.order_items
    .map(
      (item) => `
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #e2e8f0">${escapeHtml(item.product_name)} × ${item.quantity}</td>
          <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;text-align:right">${money(item.line_total)}</td>
        </tr>`,
    )
    .join("");

  const name = order.customer_name ? escapeHtml(order.customer_name) : "cliente";
  const address = order.shipping_address
    ? `<p style="margin:16px 0 0"><strong>Envío a:</strong> ${escapeHtml(order.shipping_address)}</p>`
    : "";

  return `
  <div style="font-family:system-ui,Segoe UI,Roboto,sans-serif;background:#f8fafc;padding:24px">
    <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;padding:32px;color:#334155">
      <h1 style="margin:0;color:#0f172a;font-size:24px">Nova<span style="color:#4f46e5">Store</span></h1>
      <h2 style="color:#0f172a;font-size:20px">¡Gracias por tu compra, ${name}!</h2>
      <p>Recibimos tu pedido <strong>#${order.id.slice(0, 8).toUpperCase()}</strong> y ya lo estamos preparando.</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px">
        ${rows}
        <tr><td style="padding:8px 0">Subtotal</td><td style="padding:8px 0;text-align:right">${money(order.subtotal)}</td></tr>
        <tr><td style="padding:8px 0">Envío</td><td style="padding:8px 0;text-align:right">${order.shipping ? money(order.shipping) : "Gratis"}</td></tr>
        <tr><td style="padding:8px 0;font-weight:700;color:#0f172a">Total</td><td style="padding:8px 0;text-align:right;font-weight:700;color:#0f172a">${money(order.total)}</td></tr>
      </table>
      ${address}
      <p style="margin-top:24px;font-size:13px;color:#64748b">Si tienes dudas, responde a este correo.</p>
    </div>
  </div>`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  const resendKey = Deno.env.get("RESEND_API_KEY");
  if (!resendKey) return json({ error: "Falta el secreto RESEND_API_KEY" }, 500);

  const { order_id: orderId } = await req.json().catch(() => ({}));
  if (!orderId) return json({ error: "order_id es requerido" }, 400);

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const userClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
  });

  const { data: order, error } = await userClient
    .from("orders")
    .select(
      "id, customer_name, customer_email, shipping_address, subtotal, shipping, total, created_at, email_sent_at, order_items (product_name, unit_price, quantity, line_total)",
    )
    .eq("id", orderId)
    .maybeSingle();

  if (error) return json({ error: error.message }, 500);
  if (!order) return json({ error: "Pedido no encontrado" }, 404);
  if (order.email_sent_at) return json({ ok: true, already_sent: true });

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: Deno.env.get("EMAIL_FROM") ?? "NovaStore <onboarding@resend.dev>",
      to: [order.customer_email],
      subject: `Confirmación de tu pedido #${order.id.slice(0, 8).toUpperCase()}`,
      html: renderEmail(order as Order),
    }),
  });

  const result = await response.json();
  if (!response.ok) return json({ error: "No se pudo enviar el correo", details: result }, 502);

  const adminClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  await adminClient.from("orders").update({ email_sent_at: new Date().toISOString() }).eq("id", order.id);

  return json({ ok: true, email_id: result.id });
});
