import "server-only";
import { Plan } from "./models/Plan";
import { DEFAULT_PLANS } from "./defaults";

/**
 * Turns the plan id sent by a form into what we store on a lead: the id and a readable
 * label (plans can be renamed or removed later, but the lead should still say what was chosen).
 * Unknown ids are dropped. Call connectDB() first.
 */
export async function resolvePlan(slug: string) {
  if (!slug) return { plan: "", planLabel: "" };
  const found = (await Plan.findOne({ slug }).lean()) ?? DEFAULT_PLANS.find((p) => p.slug === slug);
  if (!found) return { plan: "", planLabel: "" };
  return { plan: found.slug, planLabel: `${found.label} (${found.price})` };
}
