import Link from "next/link";

export function HeroSection() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-green-50 px-4 text-center">
      <h1 className="text-5xl font-bold text-green-900 sm:text-6xl">Quintal do Leo</h1>
      <p className="mt-6 max-w-xl text-lg text-gray-600">
        Um espaço único para celebrar momentos especiais com sabor, música e natureza.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/reservas"
          className="rounded-lg bg-green-700 px-6 py-3 font-medium text-white hover:bg-green-800"
        >
          Fazer Reserva
        </Link>
        <Link
          href="/programacao"
          className="rounded-lg border border-green-700 px-6 py-3 font-medium text-green-700 hover:bg-green-50"
        >
          Ver Programação
        </Link>
      </div>
    </section>
  );
}
