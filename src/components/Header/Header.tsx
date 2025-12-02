"use client";

import logoMartinha from "@/../public/images/logo-martinhago.png";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-[#191A1B] border-b border-slate-800 sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <Image
              src={logoMartinha}
              alt="Logo Martinhago"
              width={180}
              height={50}
              className="h-10 lg:h-12 w-auto"
            />
          </Link>

          {/* Navigation Links Desktop */}
          <ul className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <li>
              <Link
                href="#solucoes"
                className="text-slate-300 hover:text-white transition-colors duration-200 font-medium text-sm xl:text-base"
              >
                Soluções
              </Link>
            </li>

            <li>
              <Link
                href="#sobre"
                className="text-slate-300 hover:text-white transition-colors duration-200 font-medium text-sm xl:text-base"
              >
                Sobre nós
              </Link>
            </li>

            <li>
              <Link
                href="#contato"
                className="text-slate-300 hover:text-white transition-colors duration-200 font-medium text-sm xl:text-base"
              >
                Contato
              </Link>
            </li>
          </ul>

          <div className="hidden lg:block flex-shrink-0">
            <Link
              href="#contato"
              className="bg-[#C3B382] hover:bg-amber-500 text-white px-4 xl:px-6 py-2.5 rounded-md font-medium transition-colors duration-200 shadow-lg hover:shadow-xl text-sm xl:text-base whitespace-nowrap inline-block"
            >
              Atendimento Online
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-slate-300 hover:text-white"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-slate-800">
            <ul className="space-y-4">
              <li>
                <Link
                  href="#solucoes"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-slate-300 hover:text-white transition-colors duration-200 font-medium"
                >
                  Soluções
                </Link>
              </li>
              <li>
                <Link
                  href="#sobre"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-slate-300 hover:text-white transition-colors duration-200 font-medium"
                >
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link
                  href="#contato"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-slate-300 hover:text-white transition-colors duration-200 font-medium"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  href="#contato"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full bg-[#C3B382] hover:bg-amber-500 text-white px-6 py-2.5 rounded-md font-medium transition-colors duration-200 shadow-lg text-center"
                >
                  Atendimento Online
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
