export async function onRequest(context) {
  const icsUrl = context.env.OUTLOOK_ICS_URL;
  if (!icsUrl) {
    return new Response("Missing OUTLOOK_ICS_URL environment variable", { status: 500 });
  }

  const res = await fetch(icsUrl);
  const text = await res.text();

  return new Response(text, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
