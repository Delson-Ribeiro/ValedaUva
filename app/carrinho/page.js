'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import products from '@/data/products';

const catLabel = { frisante: 'Frisante', espumante: 'Espumante', suco: 'Suco de Uva', kit: 'Kit Presente' };

export default function CarrinhoPage() {
  const { cart, changeQty, removeItem, clearCart, showToast } = useCart();
  const [loading, setLoading] = useState(false);
  const [confirmRemoveId, setConfirmRemoveId] = useState(null);

  const sub = cart.reduce((s, i) => {
    const p = products.find(x => x.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  const ship = sub >= 150 ? 0 : 15.90;
  const total = sub + ship;
  const totalItens = cart.reduce((s, i) => s + i.qty, 0);

  const finalizarPedido = async () => {
    if (!cart.length) return;
    setLoading(true);

    const itens = cart.map(i => {
      const p = products.find(x => x.id === i.id);
      return { nome: p.name, quantidade: i.qty, preco: p.price };
    });

    const payload = {
      cliente: {
        nome: 'Cliente Loja',
        email: '',
        telefone: '',
        endereco: '',
      },
      itens,
      total,
    };

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pedidos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Erro ao finalizar pedido');

      clearCart();
      showToast('Pedido finalizado com sucesso! Em breve entraremos em contato. 🍾');
    } catch (err) {
      showToast('Erro ao finalizar pedido. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!cart.length) {
    return (
      <>
        <div className="page-header">
          <div className="ph-inner">
            <h1>🛒 Meu Carrinho</h1>
            <p>Revise seus itens antes de finalizar o pedido</p>
          </div>
        </div>
        <div className="empty-cart">
          <div className="e-icon">🛒</div>
          <h3>Carrinho vazio</h3>
          <p>Adicione produtos para começar!</p>
          <Link href="/produtos" className="go-btn">Ver Produtos</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="page-header">
        <div className="ph-inner">
          <h1>🛒 Meu Carrinho</h1>
          <p>Revise seus itens antes de finalizar o pedido</p>
        </div>
      </div>

      {confirmRemoveId && (
        <div className="overlay open">
          <div className="modal">
            <h3>🗑️ Remover item</h3>
            <p>Deseja remover este produto do seu carrinho?</p>
            <div className="m-btns">
              <button className="m-cancel" onClick={() => setConfirmRemoveId(null)}>Cancelar</button>
              <button className="m-confirm" onClick={() => { removeItem(confirmRemoveId); setConfirmRemoveId(null); }}>Remover</button>
            </div>
          </div>
        </div>
      )}

      <div className="cart-layout" style={{ padding: '24px var(--pad)' }}>
        <div className="cart-items">
          {cart.map(i => {
            const p = products.find(x => x.id === i.id);
            if (!p) return null;
            return (
              <div key={i.id} className="cart-item">
                <div className="c-thumb" style={{ fontSize: '2rem' }}>{p.icon}</div>
                <div className="c-info">
                  <div className="c-cat">{catLabel[p.cat] || p.cat}</div>
                  <div className="c-name">{p.name}</div>
                  <div className="qty-row">
                    <button className="qty-btn" onClick={() => changeQty(p.id, -1)}>−</button>
                    <span className="qty-n">{i.qty}</span>
                    <button className="qty-btn" onClick={() => changeQty(p.id, 1)}>+</button>
                  </div>
                </div>
                <div className="c-price">R$ {(p.price * i.qty).toFixed(2)}</div>
                <button className="rm-btn" onClick={() => setConfirmRemoveId(p.id)} title="Remover">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14H6L5 6"/>
                    <path d="M10 11v6M14 11v6"/>
                    <path d="M9 6V4h6v2"/>
                  </svg>
                </button>
              </div>
            );
          })}
        </div>

        <div className="cart-summary">
          <h3>Resumo do Pedido</h3>
          <div className="s-row">
            <span>Subtotal ({totalItens} itens)</span>
            <span>R$ {sub.toFixed(2)}</span>
          </div>
          <div className="s-row">
            <span>Frete</span>
            <span>
              {ship === 0
                ? <span style={{ color: 'var(--green)', fontWeight: 700 }}>Grátis 🎉</span>
                : `R$ ${ship.toFixed(2)}`}
            </span>
          </div>
          {sub > 0 && sub < 150 && (
            <div style={{ fontSize: '.77rem', color: 'var(--green)', margin: '-6px 0 10px', textAlign: 'right' }}>
              Faltam R$ {(150 - sub).toFixed(2)} para frete grátis
            </div>
          )}
          <div className="s-total">
            <span>Total</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>
          <button className="chk-btn" onClick={finalizarPedido} disabled={loading}>
            {loading ? 'Enviando pedido...' : 'Finalizar Compra'}
          </button>
          <Link href="/produtos" className="cont-btn">← Continuar Comprando</Link>
        </div>
      </div>
    </>
  );
}
