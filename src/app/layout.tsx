import { Footer } from "@/components/Footer";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata = {
  title: "Escritório de Advocacia",
  description: "Escritório de advocacia - landing page",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
