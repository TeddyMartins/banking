import type { Metadata } from "next";
// this is the font coming fromo next font google below
import { Inter, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";

// CREATES FONTS BELOW
//"const inter" this is font declaration below

// const inter = Inter({ subsets: ["latin"], variable: '--font-inter'});
// const ibmPlexSerif = IBM_Plex_Serif({
//   subsets: ['latin'],
//   weight: ['400', '700'],
//   variable: '--font-ibm-plex-serif'
// })

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const ibm_Plex_Serif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-ibm-plex-serif'
})
// CREATES FONTS ABOVE

// this is the app title below
// it is the styles as well
export const metadata: Metadata = {
  title: "Horizon",
  description: "Horizon is a modern banking platform for everyone",
  icons: {
    icon: '/icons/logo.svg'
  }
};

// this is the meta data below
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en">
      <body className={'${inter.variable} ${ibm_Plex_Serif.variable}'}>{children}</body>
    </html>
  );
}
