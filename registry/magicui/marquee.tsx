import {
  Children,
  cloneElement,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: ReactNode;
  vertical?: boolean;
  /** @deprecated İkiqat təkrar ilə sonsuz loop üçün istifadə olunmur */
  repeat?: number;
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat: _repeat,
  ...props
}: MarqueeProps) {
  const items = Children.toArray(children);

  const sequence = (
    <>
      {items.map((child, childIndex) =>
        isValidElement(child)
          ? cloneElement(child as ReactElement<{ key?: string }>, {
              key: `marquee-a-${child.key ?? childIndex}`,
            })
          : child
      )}
      {items.map((child, childIndex) =>
        isValidElement(child)
          ? cloneElement(child as ReactElement<{ key?: string }>, {
              key: `marquee-b-${child.key ?? childIndex}`,
            })
          : child
      )}
    </>
  );

  return (
    <div
      {...props}
      className={cn(
        "group flex w-full max-w-full min-w-0 overflow-hidden p-2 [--duration:40s] [--gap:1rem]",
        className
      )}
    >
      <div
        className={cn(
          "flex shrink-0 will-change-transform gap-(--gap)",
          vertical
            ? cn(
                "flex-col",
                reverse ? "animate-marquee-vertical-reverse" : "animate-marquee-vertical"
              )
            : cn(
                "flex-row",
                reverse ? "animate-marquee-reverse" : "animate-marquee"
              ),
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
      >
        {sequence}
      </div>
    </div>
  );
}
