'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import products from '@/data/products';

const filters = [
  { label: '🍷 Todos', value: 'todos' },
  { label: '🥂 Frisantes', value: 'frisante' },
  { label: '🍾 Espumantes', value: 'espumante' },
  { label: '🍇 Sucos de Uva', value: 'suco' },
  { label: '🎁 Kits Presente', value: 'kit' },
];

function ProdutosContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  const [activeFilter, setActiveFilter] = useState('todos');

  useEffect(() => {
    if (q) setActiveFilter('todos');
  }, [q]);

  const visible = products.filter(p => {
    const matchSearch = q
      ? p.name.toLowerCase().includes(q.toLowerCase()) || p.desc.toLowerCase().includes(q.toLowerCase())
      : true;
    const matchFilter = activeFilter === 'todos' || p.cat === activeFilter;
    return matchSearch && matchFilter;
  });

  return (
    <>
      <div className="filter-bar">
        {filters.map(f => (
          <button
            key={f.value}
            className={`filter-btn ${activeFilter === f.value ? 'active' : ''}`}
            onClick={() => setActiveFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="section">
        {q && <p style={{ color: 'var(--gray)', marginBottom: '12px' }}>Resultados para: <strong>{q}</strong></p>}
        <div className="products-grid">
          {visible.length
            ? visible.map(p => <ProductCard key={p.id} product={p} />)
            : <p style={{ color: 'var(--gray)', padding: '24px' }}>Nenhum produto encontrado.</p>
          }
        </div>
      </div>
    </>
  );
}

export default function ProdutosPage() {
  return (
    <>
      <div className="page-header">
        <div className="ph-inner">
          <h1>🛍️ Nossos Produtos</h1>
          <p>Explore a seleção completa Vale da Uva — frisantes, espumantes e sucos artesanais</p>
        </div>
      </div>
      <Suspense fallback={<div className="section">Carregando produtos...</div>}>
        <ProdutosContent />
      </Suspense>
    </>
  );
}
