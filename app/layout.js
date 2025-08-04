import { Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContextProvider from '@/components/ContextProvider'


const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Car Rantal Challage ",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <ContextProvider>
    <html lang="en">
      <body >
        
        <Navbar />
        {children}
        <Footer />
        
      </body>
    </html>
    </ContextProvider>
  );
}
