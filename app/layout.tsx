
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mikrogen CRM",
  description: "Mikrogen Business Development Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
