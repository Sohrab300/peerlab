import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "PeerLab – Equipment Lending",
  description: "A simple equipment lending system for students",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <div className="max-w-5xl mx-auto px-4">
          <header className="py-6 flex items-center justify-between">
            <h1 className="text-2xl font-semibold">PeerLab</h1>
          </header>

          <main className="mb-12">{children}</main>

          <footer className="py-6 border-t mt-8 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <div>Made with ❤️ by Sohrab Sheikh</div>
              <div>
                <a href="https://github.com/Sohrab300" className="underline">
                  GitHub
                </a>{" "}
                <a
                  href="https://linkedin.com/in/your-profile"
                  className="underline"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
