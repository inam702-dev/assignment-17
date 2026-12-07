import Header from "../components/Header";
import Footer from "../components/Footer";
import "./globals.css";

export const metadata = {
  title: "Blog Vista",
  description: "A simple blog website built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" >
      <Header />
      <body className="min-h-full bg-amber-50 text-white "> {children}</body>
      <Footer/>
    </html>
  );
}
