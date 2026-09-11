import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "S Dinesh Kumar | AI & Software Engineer | Generative AI & Full Stack",
  description: "Executive portfolio of S Dinesh Kumar - AI Engineer & Full Stack Developer proficient in Machine Learning, Deep Learning, LLMs, AI Agents, RAG, and production applications.",
  keywords: [
    "AI Engineer",
    "Software Engineer",
    "Generative AI",
    "LLM",
    "Machine Learning",
    "Deep Learning",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Python",
    "S Dinesh Kumar"
  ],
  authors: [{ name: "S Dinesh Kumar" }],
  openGraph: {
    title: "S Dinesh Kumar | AI & Software Engineer",
    description: "Production AI systems, Deep Learning architectures, and Full Stack engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-[#030712] text-gray-100 min-h-screen selection:bg-cyan-500 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
