import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'IAPFSAI Automation Studio', description: 'A premium business automation workspace demo by IAPFSAI Technologies.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
