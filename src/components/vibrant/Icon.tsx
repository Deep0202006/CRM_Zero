"use client";

import type { CSSProperties, SVGProps } from "react";
import { PikaIcon } from "@pikaicons/react";
import type { IconSvgElement } from "@pikaicons/core-free";

export type PikaGlyph = IconSvgElement;

export interface PikaProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  icon: PikaGlyph;
  size?: number;
  strokeWidth?: number;
  style?: CSSProperties;
}

/**
 * Thin wrapper so every icon in the redesign comes from one library with one
 * stroke/grid convention. Defaults to `currentColor` so icons inherit text tone.
 */
export function Icon({ icon, size = 18, strokeWidth = 1.9, ...props }: PikaProps) {
  return <PikaIcon icon={icon} size={size} strokeWidth={strokeWidth} color="currentColor" {...props} />;
}
