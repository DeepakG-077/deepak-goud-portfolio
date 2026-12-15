import type { Metadata } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });
const instrumentSerif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-display' });
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Deepak.Goud | Digital Forensics & Cybersecurity',
  description: 'M.Sc. Cyber Security & Forensics student focused on digital investigations, malware analysis, threat detection, and security engineering.',
  openGraph: {
    title: 'Deepak.Goud | Digital Forensics & Cybersecurity',
    description: 'Cybersecurity & Digital Forensics postgraduate student focused on digital investigations, malware analysis, threat detection, and security engineering.',
    type: 'website',
  },
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`h-full min-h-screen ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
