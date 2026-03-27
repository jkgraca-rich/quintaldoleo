import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-green-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold">Quintal do Leo</h3>
            <p className="mt-2 text-sm text-green-200">
              O melhor espaço para momentos inesquecíveis.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Links</h3>
            <ul className="mt-2 space-y-1 text-sm text-green-200">
              <li><Link href="/programacao" className="hover:text-white">Programação</Link></li>
              <li><Link href="/reservas" className="hover:text-white">Reservas</Link></li>
              <li><Link href="/promocoes" className="hover:text-white">Promoções</Link></li>
              <li><Link href="/trabalhe-conosco" className="hover:text-white">Trabalhe Conosco</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Contato</h3>
            <p className="mt-2 text-sm text-green-200">contato@quintaldoleo.com.br</p>
          </div>
        </div>
        <div className="mt-8 border-t border-green-800 pt-6 text-center text-xs text-green-400">
          &copy; {new Date().getFullYear()} Quintal do Leo. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
