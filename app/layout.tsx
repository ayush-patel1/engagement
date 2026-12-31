import type { Metadata } from 'next';
import event from '../invitation.json';
import './globals.css';

const title = 'Pragati & Shivam | सगाई समारोह';
const description = event.date + ' • ' + event.time + ' • ' + event.venue + ', ' + event.address + '. सादर आमंत्रण।';
export const metadata: Metadata = {
  metadataBase: new URL(event.siteUrl),
  title, description,
  alternates: { canonical: event.siteUrl },
  openGraph: { title, description, url: event.siteUrl, type: 'website', images: [{ url: event.ogImage + '?v=5', width: 1200, height: 630, alt: 'Pragati and Shivam engagement invitation — ' + event.date + ', ' + event.time + ', ' + event.venue }] },
  twitter: { card: 'summary_large_image', title, description, images: [event.ogImage + '?v=5'] }
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
