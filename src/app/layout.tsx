import Link from "next/link";
import "./globals.css";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ContactLinks } from "@/components/ContactLinks";
import { NavbarLinks } from "@/components/NavbarLinks";
export const metadata = { title: "Hamza Idiris, Full Stack Web & Mobile Developer", description: "Portfolio of Hamza Mohamed Idiris: web and mobile applications." };
const init = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700&display=swap" />
      </head>
      <body>
        <header className="wrap flex flex-wrap items-center justify-between gap-3 py-5">
          <Link href="/" className="text-lg font-bold">Hamza Idiris</Link>
          <nav className="flex flex-wrap items-center gap-1.5 text-sm"><NavbarLinks /><ThemeToggle /></nav>
        </header>
        {children}
        <footer className="wrap space-y-4 border-t border-[var(--line)] py-8 text-sm text-[var(--muted)]"><ContactLinks /><p>© {new Date().getFullYear()} Hamza Mohamed Idiris</p></footer>
      </body>
    </html>
  );
}
