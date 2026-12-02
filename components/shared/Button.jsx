"use client";

import { forwardRef } from "react";
import { useRouter } from "next/navigation";

const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "",
};

const Button = forwardRef(function Button(
  { variant = "primary", className = "", children, type = "button", ...props },
  ref,
) {
  const router = useRouter();
  const { href, onClick, ...buttonProps } = props;

  return (
    <button
      ref={ref}
      type={type}
      className={`${variants[variant] || variants.primary} ${className}`.trim()}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && href) router.push(href);
      }}
      {...buttonProps}
    >
      {children}
    </button>
  );
});

export default Button;
