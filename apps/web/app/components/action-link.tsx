"use client";

import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";

type ActionLinkProps = {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
};

export function ActionLink({ href, label, variant = "primary", size = "md" }: ActionLinkProps) {
  return <Button as={Link} href={href} label={label} variant={variant} size={size} />;
}
