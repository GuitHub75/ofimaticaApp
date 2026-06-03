import type { Metadata } from 'next';
import { Inter, Syne, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const syne = Syne({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-syne',
  weight: ['500', '600', '700', '800'],
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: {
    default: 'Clases Avanza — Curso de Ofimática Profesional',
    template: '%s · Clases Avanza',
  },
  description:
    'Curso completo de ofimática profesional: CMD, Word, Access, Excel y PowerPoint con IA. Lecciones interactivas, recursos descargables y proyectos integradores.',
  keywords: ['curso', 'ofimática', 'Word', 'Excel', 'Access', 'PowerPoint', 'CMD', 'IA', 'tutoriales en español'],
  authors: [{ name: 'Clases Avanza' }],
  openGraph: {
    type: 'website',
    locale: 'es',
    title: 'Clases Avanza — Curso de Ofimática Profesional',
    description:
      'Domina Word, Excel, Access, PowerPoint y la línea de comandos con lecciones interactivas, ejercicios prácticos y proyectos reales.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${syne.variable} ${jetbrains.variable}`}>
      <body className="bg-aurora min-h-screen font-sans antialiased">
        <div className="relative">
          <div className="bg-grid pointer-events-none absolute inset-0" />
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
