"use client";
import Link from "next/link";
import { useState } from "react";

/* -----------------------------------------
  Navbar
----------------------------------------- */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Início", "/"],
    ["Projeto", "/projeto"],
    ["Jogos", "/jogos"],
    ["Contato", "/contato"],
  ];
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto mx-auto mt-4 flex h-20 w-[min(1114px,85vw)] items-center gap-8 rounded-xl bg-surface px-6 py-3 backdrop-blur-[10px]">
        <Link
          href="/"
          className="flex h-[60px] w-[60px] shrink-0 items-center justify-center"
        >
          <img
            src="/images/logo.png"
            alt="Little Comet Studio"
            className="h-[60px] w-[60px] object-contain"
          />
        </Link>
        <button
          className="ml-auto rounded border border-whiteBorder30 px-3 py-2 text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
        >
          ☰
        </button>
        <nav
          className={`${open ? "block" : "hidden"} absolute right-0 top-full w-[min(80vw,320px)] rounded-xl bg-mobileMenu p-5 backdrop-blur-lg md:static md:block md:w-auto md:flex-1 md:rounded-none md:bg-transparent md:p-0 md:backdrop-blur-none`}
        >
          <ul className="flex flex-col gap-5 md:flex-row md:items-center md:justify-center md:gap-10">
            {links.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="hover:text-comet"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
