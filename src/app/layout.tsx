import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AnalyticsSensor } from "@/components/analytics-sensor";
import { CookieBanner } from "@/components/cookie-banner";
import Script from "next/script";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "FlujoxAI - Automatización Empresarial con Inteligencia Artificial",
  description: "Potencia tu negocio con agentes de IA especializados en WhatsApp, Instagram y procesos empresariales.",
  keywords: ["automatización con IA", "chatbot", "agente ai", "chatbots WhatsApp", "inteligencia artificial", "ia", "servicios de automatización", "FlujoxAI"],
  authors: [{ name: "FlujoxAI" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "FlujoxAI - Automatización Empresarial con IA",
    description: "Agentes de IA que atienden tu negocio 24/7.",
    url: "/",
    siteName: "FlujoxAI",
    locale: "es_DO",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "FlujoxAI - IA para tu Negocio",
    description: "Chatbots y automatización de procesos con Inteligencia Artificial.",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4251785159537645"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="antialiased selection:bg-primary/30">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AnalyticsSensor />
          <CookieBanner />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
