import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { CodeBackground } from "@/components/code-background";
import { ParticlesWrapper } from "@/components/particles-wrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Servicios Digitales Zapata - Soluciones Tecnológicas Profesionales en Ecuador",
  description: "Plataforma de servicios tecnológicos profesionales: desarrollo web, consultoría IT, soporte técnico, seguridad informática, publicidad y consulta y creación de proyectos académicos. Servicios en Quito, Ecuador.",
  keywords: "servicios tecnológicos, desarrollo web, consultoría IT, soporte técnico, seguridad informática, publicidad, proyectos académicos, Quito, Ecuador",
  authors: [{ name: "Kevin Zapata" }],
  creator: "Kevin Zapata",
  publisher: "Servicios Digitales Zapata",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: "https://techservices.com",
    title: "Servicios Digitales Zapata - Soluciones Tecnológicas Profesionales",
    description: "Plataforma de servicios tecnológicos profesionales en Ecuador",
    siteName: "Servicios Digitales Zapata",
  },
  twitter: {
    card: "summary_large_image",
    title: "Servicios Digitales Zapata - Soluciones Tecnológicas",
    description: "Servicios tecnológicos profesionales en Ecuador",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div suppressHydrationWarning>
            <CodeBackground />
            <ParticlesWrapper />
          </div>
          <div className="flex-1 flex flex-col">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
