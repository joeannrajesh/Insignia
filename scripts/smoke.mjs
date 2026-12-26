const base = process.env.BASE_URL || "http://localhost:3000";
const routes = ["/", "/about", "/services", "/partners", "/case-studies", "/contact"];

async function checkRoutes() {
  for (const r of routes) {
    const res = await fetch(base + r);
    if (!res.ok) throw new Error(`${r} returned ${res.status}`);
    console.log(`OK  ${r} (${res.status})`);
  }
}

async function checkApiValidation() {
  const res = await fetch(base + "/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "", email: "bad", message: "" }),
  });
  if (res.status !== 422) throw new Error(`expected 422, got ${res.status}`);
  console.log("OK  /api/contact validation (422)");
}

async function checkApiHoneypot() {
  const res = await fetch(base + "/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Bot", email: "bot@example.com", message: "spam", website: "http://spam" }),
  });
  const data = await res.json();
  if (!data.ok) throw new Error("honeypot did not return ok");
  console.log("OK  /api/contact honeypot (200)");
}

(async () => {
  await checkRoutes();
  await checkApiValidation();
  await checkApiHoneypot();
  console.log("ALL SMOKE TESTS PASSED");
})().catch((e) => {
  console.error("FAIL:", e.message);
  process.exit(1);
});