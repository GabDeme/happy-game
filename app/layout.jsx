import "./globals.css";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
export const viewport = { width: "device-width", initialScale: 1 };
=======

export const viewport = { width: "device-width", initialScale: 1 };

>>>>>>> Stashed changes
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
