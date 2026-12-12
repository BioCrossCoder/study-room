import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { UiRouterProvider } from "../contexts/UiRouterProvider";

export const metadata: Metadata = {
  title: "Study Room",
  description: "Manage knowledge online on yourself",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <UiRouterProvider>{children}</UiRouterProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
