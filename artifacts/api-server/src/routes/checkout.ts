import { Router, type IRouter } from "express";

const PLAN_DETAILS = {
  "estimate-recovery": { name: "Estimate Recovery", amount: 150000 },
  "lead-coverage": { name: "Lead Coverage", amount: 250000 },
  "full-lead-desk": { name: "Full Lead Desk", amount: 400000 },
} as const;

type PlanId = keyof typeof PLAN_DETAILS;

const isPlanId = (value: unknown): value is PlanId =>
  typeof value === "string" && Object.prototype.hasOwnProperty.call(PLAN_DETAILS, value);

const router: IRouter = Router();

router.post("/checkout", async (req, res) => {
  const plan = (req.body as { plan?: unknown } | undefined)?.plan;

  if (!isPlanId(plan)) {
    res.status(400).json({ error: "invalid_plan" });
    return;
  }

  const selectedPlan = PLAN_DETAILS[plan];
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    res.status(503).json({ error: "checkout_not_configured" });
    return;
  }

  const origin = typeof req.headers.origin === "string" ? req.headers.origin : undefined;
  const baseUrl =
    process.env.PUBLIC_SITE_URL || origin || `${req.protocol}://${req.get("host")}`;

  const body = new URLSearchParams();
  body.set("mode", "subscription");
  body.set("line_items[0][quantity]", "1");
  body.set("line_items[0][price_data][currency]", "usd");
  body.set("line_items[0][price_data][unit_amount]", String(selectedPlan.amount));
  body.set("line_items[0][price_data][recurring][interval]", "month");
  body.set("line_items[0][price_data][product_data][name]", selectedPlan.name);
  body.set("success_url", `${baseUrl}/?checkout=success#pricing`);
  body.set("cancel_url", `${baseUrl}/?checkout=cancel#pricing`);

  try {
    const stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    if (!stripeResponse.ok) {
      const details = await stripeResponse.text();
      req.log.error(
        { status: stripeResponse.status, details },
        "Stripe checkout session request failed",
      );
      res.status(502).json({ error: "stripe_error" });
      return;
    }

    const session = (await stripeResponse.json()) as { url?: unknown };

    if (typeof session?.url !== "string") {
      req.log.error({ session }, "Stripe checkout session response did not include a url");
      res.status(502).json({ error: "stripe_error" });
      return;
    }

    res.json({ url: session.url });
  } catch (error) {
    req.log.error({ err: error }, "Stripe checkout session request failed");
    res.status(502).json({ error: "stripe_error" });
  }
});

export default router;
