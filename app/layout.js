import "./globals.css";

export const metadata = {
  title: "David & Naiara",
  description: "06 · 11 · 2027",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}