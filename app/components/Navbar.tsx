import Link from "next/link";
import Image from "next/image";

const nome = "Vitor";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-white/10 bg-black/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          {/* Logo */}
          <div className="flex items-center gap-2 text-2xl font-bold text-emerald-400">
            <Image
              src="/Imagens/Logotipo1.png"
              alt="Logo Vitor"
              width={80}
              height={80}
              className="object-contain"
            />
            <span className="text-white">{nome}</span>
          </div>

        {/* Menu */}
        <ul className="hidden gap-8 md:flex text-sm text-red-300">
          <li className="hover:text-white transition">
            <Link href="#sobre">Sobre Mim</Link>
          </li>
          <li className="hover:text-white transition">
            <Link href="#timeline">Timeline</Link>
          </li>
          <li className="hover:text-white transition">
            <Link href="#skills">Skills</Link>
          </li>
          <li className="hover:text-white transition">
            <Link href="#projetos">Projetos</Link>
          </li>
          <li className="hover:text-white transition">
            <Link href="#contato">Contato</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
