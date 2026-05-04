//import "./globals.css";
import ContadorProvider from "@/Context/ContatoContext";


export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <ContadorProvider>{children}</ContadorProvider>
  );
}
