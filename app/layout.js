import './globals.css';
import Header    from '@/components/Header';
import Footer    from '@/components/Footer';
import Toast     from '@/components/Toast';
import Providers from '@/components/Providers';

export const metadata = {
  title: 'Vale da Uva — Espumantes & Frisantes',
  description: 'Seleção premium de espumantes, frisantes e sucos artesanais.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          <Header />
          <Toast />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
