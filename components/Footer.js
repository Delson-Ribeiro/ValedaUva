import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="f-brand">
          <div className="f-logo">
            <svg viewBox="0 0 40 44" width="40" height="44">
              <circle cx="20" cy="38" r="5.5" fill="#52b788"/>
              <circle cx="13" cy="30" r="5.5" fill="#52b788"/>
              <circle cx="27" cy="30" r="5.5" fill="#52b788"/>
              <circle cx="20" cy="22" r="5.5" fill="#74c69d"/>
              <circle cx="8"  cy="22" r="5"   fill="#74c69d"/>
              <circle cx="32" cy="22" r="5"   fill="#74c69d"/>
              <circle cx="14" cy="14" r="4.5" fill="#95d5b2"/>
              <circle cx="26" cy="14" r="4.5" fill="#95d5b2"/>
              <circle cx="20" cy="8"  r="4"   fill="#b7e4c7"/>
              <path d="M20 4 Q26 0 30 4 Q26 8 20 6 Z" fill="#95d5b2"/>
              <path d="M20 4 L20 8" stroke="#52b788" strokeWidth="1.2" fill="none"/>
            </svg>
            <div className="f-logo-text">
              <span>Vale da Uva</span>
              <span>Espumantes & Frisantes</span>
            </div>
          </div>
          <p>Seleção premium de vinhos frisantes, espumantes e sucos de uva artesanais do Vale do São Francisco.</p>
          <div className="soc-row">
            <a href="#" className="soc" title="Instagram">📸</a>
            <a href="#" className="soc" title="WhatsApp">💬</a>
          </div>
        </div>

        <div className="f-col">
          <h4>Contato</h4>
          <p>📞 (81) 9 8594-6764</p>
          <p>📧 contato@valedauva.com.br</p>
          <p>📍 Estrada do Vale, 42 — PE</p>
          <p>🕐 Seg–Sex: 9h–18h</p>
        </div>

        <div className="f-col">
          <h4>Navegação</h4>
          <Link href="/">Home</Link>
          <Link href="/produtos">Produtos</Link>
          <Link href="/carrinho">Carrinho</Link>
          <Link href="/login">Login / Cadastro</Link>
        </div>
      </div>

      <div className="f-bottom">
        <span>© Desenvolvido por Delson Ataíde.</span>
        <span>🍷 Beba com moderação. Proibido para menores de 18 anos.</span>
      </div>
    </footer>
  );
}
