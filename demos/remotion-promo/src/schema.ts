import { z } from "zod";
import { zColor } from "@remotion/zod-types";

export const MetricItemSchema = z.object({
  label: z.string(),
  value: z.number(),
  suffix: z.string(),
  detail: z.string(),
  progress: z.number().min(0).max(1),
});

export const PromoSchema = z.object({
  badgeText: z.string(),
  headlineWords: z.array(z.string()),
  subtitle: z.string(),
  metricsTitle: z.string(),
  metrics: z.array(MetricItemSchema),
  ctaTitle: z.string(),
  ctaCommand: z.string(),
  ctaFooter: z.string(),
  bgColor: zColor(),
  accentColor: zColor(),
  secondaryColor: zColor(),
});

export type PromoProps = z.infer<typeof PromoSchema>;
export type MetricItem = z.infer<typeof MetricItemSchema>;
