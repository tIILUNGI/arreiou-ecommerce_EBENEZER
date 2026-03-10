import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "../context/CartContext";
import { AuthProvider } from "../context/AuthContext";
import { OrderProvider } from "../context/OrderContext";
import { ProductProvider } from "../context/ProductContext";
import AppLayout from "../components/AppLayout";

export const metadata: Metadata = {
  title: "Arreiou | E-commerce",
  description: "Tudo para si ao melhor preço! Sua loja de conveniência e supermercado em Angola.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className="antialiased font-sans">
        <AuthProvider>
          <OrderProvider>
            <ProductProvider>
              <CartProvider>
                <AppLayout>
                  {children}
                </AppLayout>
              </CartProvider>
            </ProductProvider>
          </OrderProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
