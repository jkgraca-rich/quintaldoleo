import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
}

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const variants = {
    primary: "bg-green-700 text-white hover:bg-green-800",
    secondary: "bg-amber-500 text-white hover:bg-amber-600",
    outline: "border border-green-700 text-green-700 hover:bg-green-50",
  };

  return (
    <button
      className={`rounded-lg px-4 py-2 font-medium transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
