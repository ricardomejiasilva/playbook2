import type { Metadata } from 'next';
import { DM_Sans, DM_Serif_Display } from 'next/font/google';
import '../styles/globals.css';

const dmSans = DM_Sans({
    subsets: ['latin'],
    variable: '--font-dm-sans',
    display: 'swap',
});

const dmSerifDisplay = DM_Serif_Display({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-dm-serif',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Clark Associates Playbook',
    description:
        'Clark Associates internal playbook site - unified digital version of annual company reports',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${dmSans.variable} ${dmSerifDisplay.variable}`}>
            <body className="font-sans antialiased">{children}</body>
        </html>
    );
}
