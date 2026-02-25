import { BookOpen } from "lucide-react";
import AuthButton from "@/components/AuthButton";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <span className="text-base font-semibold tracking-tight">
            Arrear Analyzer
          </span>
        </div>

        <AuthButton />
      </div>
    </nav>
  );
}
