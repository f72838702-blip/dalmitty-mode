import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";

import { profile } from "@/data/portfolio";
import { LocaleProvider } from "@/lib/i18n";
import { WhatsappFab } from "@/components/whatsapp-fab";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Serif éditoriale : titres & monogramme (ton « mode / luxe discret »).
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

// Viewport mobile : largeur device + themeColor adapté au mode clair/sombre
// (coloration de la barre du navigateur mobile) + viewportFit "cover" pour
// étendre le contenu sous les encoches (active env(safe-area-inset-*)).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f3" },
    { media: "(prefers-color-scheme: dark)", color: "#161310" }, // charcoal chaud (mode)
  ],
};

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description: profile.bio,
  metadataBase: new URL("https://dalmitty-mode.vercel.app"),
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.bio,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-[#fbf8f3] font-sans text-slate-900 antialiased dark:bg-[#161310] dark:text-slate-100">
        {/* Script anti-flash : applique le thème avant hydration pour éviter
            tout scintillement. Lit `localStorage.theme`, sinon suit la
            préférence système. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&m)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
        <LocaleProvider>
          {children}
          <WhatsappFab />
        </LocaleProvider>
      </body>
    </html>
  );
}