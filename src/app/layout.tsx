import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Soumya Biswas | AI & Data Engineer",
  description:
    "Portfolio of Soumya Biswas, an AI/ML and Data Engineer with nearly 4 years of experience building Python ETL pipelines, FastAPI services, and RAG-powered applications.",
  keywords: [
    "Soumya Biswas",
    "AI Engineer",
    "Data Engineer",
    "Python Developer",
    "RAG",
    "Pinecone",
    "FastAPI",
    "BigQuery",
    "ClickHouse",
    "ETL",
  ],
  authors: [{ name: "Soumya Biswas" }],
  openGraph: {
    title: "Soumya Biswas | AI & Data Engineer",
    description:
      "AI/ML and Data Engineer building Python data workflows, backend APIs, and RAG-powered applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soumya Biswas | AI & Data Engineer",
    description:
      "AI/ML and Data Engineer building Python data workflows, backend APIs, and RAG-powered applications.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#05070d] text-slate-200 selection:bg-cyan-400/30">
        {children}
      </body>
    </html>
  );
}
