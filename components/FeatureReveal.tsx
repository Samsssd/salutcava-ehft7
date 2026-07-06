"use client";

import { motion } from "framer-motion";
import {
  Users,
  ThumbsUp,
  TrendingUp,
  Eye,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Users,
  ThumbsUp,
  TrendingUp,
  Eye,
};

type Feature = {
  iconName: string;
  title: string;
  body: string;
  index: number;
};

export function FeatureReveal({ iconName, title, body, index }: Feature) {
  const Icon = ICONS[iconName] ?? Users;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="hairline rounded-[var(--radius-lg)] p-6"
      style={{ backgroundColor: "var(--color-paper-raised)" }}
    >
      <div
        className="grid h-11 w-11 place-items-center rounded-[var(--radius-md)]"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-coral) 14%, transparent)",
          color: "var(--color-coral)",
        }}
      >
        <Icon className="h-5 w-5" />
      </div>
      <h3
        className="mt-5 font-display text-xl font-bold tracking-tight"
        style={{ color: "var(--color-ink)" }}
      >
        {title}
      </h3>
      <p
        className="mt-2 text-sm leading-relaxed"
        style={{ color: "var(--color-muted)" }}
      >
        {body}
      </p>
    </motion.div>
  );
}
