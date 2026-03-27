interface BadgeProps {
  label: string;
  variant?: "green" | "amber" | "red" | "gray";
}

export function Badge({ label, variant = "green" }: BadgeProps) {
  const variants = {
    green: "bg-green-100 text-green-800",
    amber: "bg-amber-100 text-amber-800",
    red: "bg-red-100 text-red-800",
    gray: "bg-gray-100 text-gray-800",
  };

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]}`}>
      {label}
    </span>
  );
}
