import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "S Dinesh Kumar - Graphics Designer & AI Engineer",
  description: "Portfolio of S Dinesh Kumar - Computer Science student specializing in AI and Design, merging creative graphic artistry with advanced artificial intelligence. Skilled in Python, Generative AI, and modern design principles.",
  keywords: ["Graphics Designer", "AI Engineer", "Generative AI", "Machine Learning", "Python", "Design", "Portfolio"],
  authors: [{ name: "S Dinesh Kumar" }],
  openGraph: {
    title: "S Dinesh Kumar - Graphics Designer & AI Engineer",
    description: "Portfolio showcasing projects in AI engineering and graphic design",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
