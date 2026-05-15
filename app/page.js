'use client';

import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import products from '@/data/products';

export default function Home() {
  const { showToast } = useCart();
  const featured = products.filter(p => p.feat);
  const promo = products.filter(p => p.promo);

  return (
    <>
      <div className="hero">
        <div className="hero-content">
          <div className="eyebrow">🍾 Seleção Premium 2026</div>
          <h1>Vinhos & Espumantes do Vale da Uva</h1>
          <p>Curadoria especial de frisantes, espumantes e sucos artesanais. Qualidade que você sente no primeiro gole.</p>
          <div className="hero-btns">
            <Link href="/produtos" className="btn-w">Ver Todos os Produtos</Link>
            <a href="#feat" className="btn-g">Destaques ↓</a>
          </div>
        </div>
      </div>

      <div className="section" id="feat">
        <h2 className="sec-title">🍇 Destaques da Semana</h2>
        <p className="sec-sub">Escolhas dos nossos sommeliers para esta temporada</p>
        <div className="products-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      <div className="promo-wrap">
        <div className="promo-banner">
          <div className="promo-text">
            <h2>🎉 Oferta Especial</h2>
            <p>Use o cupom e ganhe <strong>15% de desconto</strong> em compras acima de R$ 100,00</p>
          </div>
          <div className="coupon" onClick={() => showToast('Cupom UVAS15 copiado! 📋')}>UVAS15</div>
        </div>
      </div>

      <div className="section">
        <h2 className="sec-title">🔥 Promoções Imperdíveis</h2>
        <p className="sec-sub">Preços especiais por tempo limitado</p>
        <div className="products-grid">
          {promo.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </>
  );
}
