import type { ComponentProps, MouseEvent } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/app/lib/utils";
import { WhiskIcon } from "@/app/ui/icons";

const buttonVariants = cva(
  [
    "relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2 text-base font-semibold",
    "transition-[background-color,color,box-shadow,transform] duration-200 ease-settle active:scale-[0.97]",
    "disabled:pointer-events-none disabled:opacity-45",
    "aria-disabled:cursor-progress aria-disabled:active:scale-100",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-mint text-blueberry hover:bg-mint-deep",
        outline: "text-blueberry ring-[1.5px] ring-inset ring-blueberry/35 hover:ring-blueberry hover:bg-sheet/60",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Style a link as a button: `<Button asChild><Link … /></Button>`. */
    asChild?: boolean;
    /** Shows progress and ignores clicks, but keeps focus (unlike `disabled`). */
    pending?: boolean;
  };

export function Button({ asChild, className, variant, pending = false, onClick, children, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant }), className);

  if (asChild) {
    return (
      <Slot className={classes} {...props}>
        {children}
      </Slot>
    );
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (!pending) onClick?.(event);
  };

  return (
    <button type="button" className={classes} aria-disabled={pending || undefined} onClick={handleClick} {...props}>
      {/* The whisk takes the label's place without unmounting it, so the width and name stay put. */}
      {pending && (
        <span className="absolute inset-0 grid place-items-center">
          <WhiskIcon className="size-6! origin-bottom animate-whisk" />
        </span>
      )}
      <span className={cn("inline-flex items-center gap-2", pending && "opacity-0")}>{children}</span>
    </button>
  );
}
