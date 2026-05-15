'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount } = useCart();
  const [search, setSearch] = useState('');

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Produtos', href: '/produtos' },
    { label: 'Carrinho', href: '/carrinho' },
    { label: 'Login', href: '/login' },
  ];

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      router.push(`/produtos?q=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <header>
      <div className="header-inner">
        <Link href="/" className="logo">
          <svg viewBox="0 0 40 44" width="40" height="44">
            <circle cx="20" cy="38" r="5.5" fill="#2d6a4f"/>
            <circle cx="13" cy="30" r="5.5" fill="#2d6a4f"/>
            <circle cx="27" cy="30" r="5.5" fill="#2d6a4f"/>
            <circle cx="20" cy="22" r="5.5" fill="#2d6a4f"/>
            <circle cx="8"  cy="22" r="5"   fill="#40916c"/>
            <circle cx="32" cy="22" r="5"   fill="#40916c"/>
            <circle cx="14" cy="14" r="4.5" fill="#52b788"/>
            <circle cx="26" cy="14" r="4.5" fill="#52b788"/>
            <circle cx="20" cy="8"  r="4"   fill="#74c69d"/>
            <path d="M20 4 Q26 0 30 4 Q26 8 20 6 Z" fill="#52b788"/>
            <path d="M20 4 L20 8" stroke="#2d6a4f" strokeWidth="1.2" fill="none"/>
            <path d="M30 3 Q34 1 35 5" stroke="#52b788" strokeWidth="1" fill="none" strokeLinecap="round"/>
          </svg>
          <div className="logo-text">
            <span>Vale da Uva</span>
            <span>Espumantes & Frisantes</span>
          </div>
        </Link>

        <nav>
          {navLinks.map(({ label, href }) => (
            <Link key={href} href={href} className={pathname === href ? 'active' : ''}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="search-bar">
          <span className="s-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </span>
          <input
            type="text"
            placeholder="Buscar produtos..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>

        <Link href="/carrinho" className="cart-btn">
          🛒 Carrinho
          <span className="badge">{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}
