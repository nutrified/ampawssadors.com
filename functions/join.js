const text = (body, status) => new Response(body, {
  status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
});

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) return text("Invalid origin", 403);
  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) {
    return text("Please submit the signup form.", 415);
  }
  if (Number(request.headers.get("content-length")) > 4096) return text("Form too large", 413);
  const body = await request.text();
  if (body.length > 4096) return text("Form too large", 413);
  const form = new URLSearchParams(body);
  const email = (form.get("email") || "").trim().toLowerCase();
  const team = form.get("team");
  if (!["cats", "dogs"].includes(team) || form.get("form-name") !== "team-" + team ||
      email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return text("Please go back and check your email address and team.", 400);
  }
  if (!form.get("bot-field")) {
    const data = new TextEncoder().encode(team + ":" + email);
    const digest = await crypto.subtle.digest("SHA-256", data);
    const key = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
    await env.SIGNUPS.put(key, JSON.stringify({ team, email, submittedAt: new Date().toISOString() }));
  }
  return Response.redirect(url.origin + "/thanks/", 303);
}
