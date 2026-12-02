import "./globals.css";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
export const metadata = {
  title: {
    default: "Início - Little Comet Studio",
    template: "%s - Little Comet Studio",
  },
  description:
    "Conheça a Little Comet Studio e explore nossos jogos independentes. Pequenos mundos, grandes aventuras.",
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
  },
};
export const viewport = { width: "device-width", initialScale: 1 };
export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
