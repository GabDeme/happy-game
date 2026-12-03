"use client";

<<<<<<< Updated upstream
import { forwardRef } from "react";
=======
>>>>>>> Stashed changes
import { useRouter } from "next/navigation";

const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "",
};

<<<<<<< Updated upstream
const Button = forwardRef(function Button(
  { variant = "primary", className = "", children, type = "button", ...props },
  ref,
) {
=======
export default function Button({
  variant = "primary",
  className = "",
  children,
  type = "button",
  ...props
}) {
>>>>>>> Stashed changes
  const router = useRouter();
  const { href, onClick, ...buttonProps } = props;

  return (
    <button
<<<<<<< Updated upstream
      ref={ref}
      type={type}
      className={`${variants[variant] || variants.primary} ${className}`.trim()}
=======
      type={type}
      className={`${variants[variant] ?? variants.primary} ${className}`.trim()}
>>>>>>> Stashed changes
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && href) router.push(href);
      }}
      {...buttonProps}
    >
      {children}
    </button>
  );
<<<<<<< Updated upstream
});

export default Button;
=======
}
>>>>>>> Stashed changes
