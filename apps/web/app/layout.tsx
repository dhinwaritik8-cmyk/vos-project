
import "./globals.css";
import { Toaster } from "sonner";
import { AppProvider } from "@/providers/app-provider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
  <AppProvider>
    {children}
  </AppProvider>

  <Toaster
    position="top-right"
  />
</body>
    </html>
  );
}