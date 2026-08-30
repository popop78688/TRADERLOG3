import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata={title:"Trader Log Private",description:"Private trading journal"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ko"><body>{children}</body></html>}