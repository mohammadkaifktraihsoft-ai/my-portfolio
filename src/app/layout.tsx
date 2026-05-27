import "../app/globals.css";
import "../app/portfolio.css";

export const metadata = {
  title: "Devfolio",
  description: "Modern Developer Portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}