import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AuraOS Spatial Portfolio',
  description: '3D spatial portfolio desktop experience'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
