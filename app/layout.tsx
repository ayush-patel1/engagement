import type { Metadata } from 'next';
import event from '../invitation.json';
import './globals.css';

const title = 'Pragati & Shivam | सगाई समारोह';
const description = '7 March 2027 · 11 AM onwards · '+event.venue+', Varanasi';
export const metadata: Metadata = {
  metadataBase: new URL(event.siteUrl),
  title, description,
  icons: {
    icon: [
      {url: '/favicon.ico', type: 'image/x-icon', sizes: '16x16 32x32 48x48 64x64'},
      {url: '/rings-icon.svg', type: 'image/svg+xml', sizes: 'any'}
    ],
    apple: [{url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180'}]
  },
  alternates: { canonical: event.siteUrl },
  openGraph: { title, description, url: event.siteUrl, type: 'website', images: [{ url: event.ogImage + '?v=5', width: 1200, height: 1000, type: 'image/jpeg', alt: 'Pragati and Shivam engagement invitation — ' + event.date + ', ' + event.time + ', ' + event.venue }] },
  twitter: { card: 'summary_large_image', title, description, images: [event.ogImage + '?v=5'] }
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
