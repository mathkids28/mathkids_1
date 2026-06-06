import type { ReactNode } from "react";
import { Navbar } from "./Navbar";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 animate-page">
        {children}
      </main>
      <footer className="border-t border-border bg-card mt-12">
        <div className="mx-auto w-full max-w-6xl px-4 py-8">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-3">Dikembangkan oleh:</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-foreground">
              <span>Revi Indah Astri</span>
              <span className="text-border">•</span>
              <span>Galuh Rizky Pratiwi</span>
              <span className="text-border">•</span>
              <span>Naybia Alsavi</span>
              <span className="text-border">•</span>
              <span>Selly Neylza Anandita</span>
              <span className="text-border">•</span>
              <span>Ananda Permata Dewi</span>
            </div>
            <p className="text-xs text-muted-foreground mt-4">© 2026 Triple R Company. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
