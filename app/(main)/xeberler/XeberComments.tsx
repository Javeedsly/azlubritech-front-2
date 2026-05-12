"use client";

import {
  type ReactNode,
} from "react";

type Props = { children: ReactNode };

export default function XeberComments({ children }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 md:px-6 md:pt-12">
      <div className="mx-auto w-full max-w-4xl lg:max-w-5xl">
        {children}
      </div>
    </div>
  );
}
