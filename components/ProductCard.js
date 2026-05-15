'use client';

import { useCart } from '@/context/CartContext';

const catLabel = { frisante: 'Frisante', espumante: 'Espumante', suco: 'Suco de Uva', kit: 'Kit Presente' };

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const p = product;

  return (
    <div className={`product-card ${p.avail ? '' : 'unavailable'}`}>
      <div className="prod-img">
        <span style={{ fontSize: '3rem' }}>{p.icon}</span>
        {!p.avail && <span className="b-unavail">Indisponível</span>}
        {p.promo && p.avail && <span className="b-promo">PROMO</span>}
      </div>
      <div className="prod-info">
        <div className="prod-cat">{catLabel[p.cat] || p.cat}</div>
        <div className="prod-name">{p.name}</div>
        <div className="prod-desc">{p.desc}</div>
        <div className="prod-foot">
          <div className="prod-price">
            {p.old && <span className="old">R$ {p.old.toFixed(2)}</span>}
            R$ {p.price.toFixed(2)}
          </div>
          <button
            className="add-btn"
            onClick={() => addToCart(p)}
            disabled={!p.avail}
          >
            {p.avail ? '+ Carrinho' : 'Indisponível'}
          </button>
        </div>
      </div>
    </div>
  );
}
