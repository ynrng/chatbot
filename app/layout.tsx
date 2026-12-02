import { Metadata } from "next";
import { Toaster } from "sonner";

// import { Navbar } from "@/components/custom/navbar";
import { ThemeProvider } from "@/components/custom/theme-provider";
import { GoogleAnalytics } from '@next/third-parties/google'

// @ts-expect-error Next.js handles global CSS imports at build time.
import "./globals.css";

export const metadata: Metadata = {
  // metadataBase: new URL("https://gemini.vercel.ai"),
  title: "sth",
  description: "sth sth",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Toaster position="top-center" />
          {/* <Navbar /> */}
          {children}
        </ThemeProvider>

      <GoogleAnalytics gaId="G-MJKDHT5R" />
      </body>
    </html>
  );
}
