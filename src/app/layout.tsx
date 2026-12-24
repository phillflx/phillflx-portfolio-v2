import type { Metadata } from "next";
import { saira } from '@/app/fonts'
import "./globals.css";

export const metadata: Metadata = {
  title: "Philipe Felix",
  description: "Engenheiro de Software e de Dados",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${saira.variable} antialiased`}>
      <body>
        {children}
      </body>
    </html>
  );
}
