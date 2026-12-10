import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-extrabold tracking-wide select-none transition-[transform,border-width,filter] duration-75 disabled:pointer-events-none disabled:opacity-45 active:translate-y-1 active:border-b-0",
  {
    variants: {
      variant: {
        primary:
          "bg-duo text-white border-b-4 border-duo-press hover:brightness-105",
        secondary:
          "bg-paper text-muted border-2 border-b-4 border-line hover:bg-canvas",
        sky: "bg-sky text-white border-b-4 border-sky-press hover:brightness-105",
        gold: "bg-gold text-ink border-b-4 border-gold-press",
        danger: "bg-heart text-white border-b-4 border-wrong-press",
        ghost: "bg-transparent text-muted border-b-0 active:translate-y-0",
        option:
          "bg-paper text-ink border-2 border-b-4 border-line hover:bg-canvas text-left font-bold tracking-normal",
        optionOn:
          "bg-sky-soft text-sky border-2 border-b-4 border-sky text-left font-bold tracking-normal",
        optionGood:
          "bg-duo-soft text-duo-press border-2 border-b-4 border-duo text-left font-bold tracking-normal",
        optionBad:
          "bg-heart-soft text-heart border-2 border-b-4 border-heart text-left font-bold tracking-normal",
      },
      size: {
        md: "h-12 px-5 rounded-[16px] text-sm",
        lg: "h-14 px-6 rounded-[16px] text-[15px]",
        xl: "h-16 px-6 rounded-[16px] text-base",
        pill: "h-10 px-4 rounded-full text-xs",
        option: "min-h-14 px-4 py-3 rounded-[16px] text-[15px] w-full",
      },
    },
    defaultVariants: { variant: "primary", size: "lg" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
