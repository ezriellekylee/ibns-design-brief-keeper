import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const Input = z.object({
  query: z.string().trim().min(2).max(300),
  lang: z.enum(["ar", "en"]),
  items: z.array(z.object({
    id: z.string().max(80), name: z.string().max(400), category: z.string().max(200),
    description: z.string().max(1300), tags: z.array(z.string().max(40)).max(20),
    price: z.number(), stock: z.number(), availability: z.enum(["in", "low", "out"]),
  })).min(1).max(100),
});

export type FinderResult = { matches: { id: string; reason: string }[]; error?: "busy" | "credits" | "failed" };

// Sole user-approved exception to the UI-only brief: asks Lovable AI Gateway which of the shopper's own items match.
export const findItems = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }): Promise<FinderResult> => {
    const { streamResponse, GatewayError, RateLimitError, PaymentRequiredError } = await import("@lovable.dev/ai-gateway");
    const ids = new Set(data.items.map((i) => i.id));
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6.1-sol",
        instructions: `You help a shopper find items in their own saved list. Each item has Arabic and English text ("en / ar"). The request may be in Arabic, English or a mix, with Arabic or Western digits; match by meaning in either language. Pick only items from the list that match the request, using name, category, description, tags, price (OMR) and availability. Respect budget and availability wishes (e.g. "in stock"). Best match first. Reason: one short sentence in ${data.lang === "ar" ? "Arabic" : "English"}. Write numbers with Western digits (0-9) and prices as "OMR 0.000". Return an empty list if nothing fits.`,
        input: [{ role: "user", content: `Request: ${data.query}\n\nItems:\n${JSON.stringify(data.items)}` }],
        text: { format: { type: "json_schema", name: "matches", strict: true, schema: {
          type: "object", additionalProperties: false, required: ["matches"],
          properties: { matches: { type: "array", items: { type: "object", additionalProperties: false, required: ["id", "reason"], properties: { id: { type: "string" }, reason: { type: "string" } } } } },
        } } },
      });
      let text = "";
      for await (const ev of stream) if (ev.type === "response.output_text.delta") text += ev.delta;
      const parsed = JSON.parse(text) as { matches?: { id: string; reason: string }[] };
      return { matches: (parsed.matches ?? []).filter((m) => ids.has(m.id)) };
    } catch (e) {
      console.error("findItems failed", e instanceof GatewayError ? { code: e.code, ids: e.ids } : e);
      if (e instanceof RateLimitError) return { matches: [], error: "busy" };
      if (e instanceof PaymentRequiredError) return { matches: [], error: "credits" };
      return { matches: [], error: "failed" };
    }
  });
