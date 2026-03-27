import Link from "next/link";

const navLinks = [
  { href: "/programacao", label: "Programação" },
  { href: "/reservas", label: "Reservas" },
  { href: "/quintal-da-pizza", label: "Quintal da Pizza" },
  { href: "/eventos-corporativos", label: "Eventos Corporativos" },
  { href: "/promocoes", label: "Promoções" },
];

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold text-green-800">
          Quintal do Leo
        </Link>
        <ul className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-sm font-medium text-gray-700 hover:text-green-700">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/reservas"
          className="rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800"
        >
          Reserve já
        </Link>
      </div>
    </nav>
  );
}
