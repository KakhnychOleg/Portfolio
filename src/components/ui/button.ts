import { cva } from "class-variance-authority";

/** Button looks shared by links and real buttons (the shadcn/ui pattern). */
export const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-0 text-center font-semibold tracking-[-0.015em] no-underline transition-colors duration-200 disabled:cursor-default disabled:opacity-60",
  {
    variants: {
      variant: {
        accent: "bg-brand text-white hover:bg-brand-dark",
        ink: "bg-ink text-white hover:bg-[#2e2e31]",
        light: "bg-white text-ink hover:bg-[#e6e6e3]",
        text: "underline decoration-1 underline-offset-[0.35em] hover:decoration-2",
      },
      size: {
        md: "min-h-12 px-6 text-base",
        // The main action of a block: on phones it is as wide as the block, easy to hit with a thumb.
        lg: "min-h-14 px-7 py-2 text-lg leading-tight max-sm:w-full max-sm:px-3",
        text: "min-h-12 text-lg",
      },
    },
    defaultVariants: { variant: "accent", size: "md" },
  },
);
