import { z } from "zod";
import { zColor } from "@remotion/zod-types";

export const ScreenItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  imagePath: z.string(),
  durationFrames: z.number().int().positive(),
  panEndY: z.number(),
  zoomEnd: z.number(),
  calloutTitle: z.string(),
  calloutDetail: z.string(),
  hotspotX: z.number(),
  hotspotY: z.number(),
});

export const WalkthroughSchema = z.object({
  projectBadge: z.string(),
  accentColor: zColor(),
  bgColor: zColor(),
  screens: z.array(ScreenItemSchema),
});

export type ScreenItem = z.infer<typeof ScreenItemSchema>;
export type WalkthroughProps = z.infer<typeof WalkthroughSchema>;
