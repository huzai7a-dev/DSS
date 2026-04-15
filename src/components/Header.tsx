import { Settings, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b border-border tonal-shift sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-8 h-20">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-tighter text-primary font-heading uppercase">
            Loom DSS
          </span>
          <div className="hidden md:flex items-center gap-6">
            <a
              className="text-muted-foreground hover:text-foreground font-heading text-sm tracking-widest uppercase transition-colors"
              href="#"
            >
              Process
            </a>
            <a
              className="text-primary border-b-2 border-primary pb-1 font-heading text-sm tracking-widest uppercase"
              href="#"
            >
              Audit
            </a>
            <a
              className="text-muted-foreground hover:text-foreground font-heading text-sm tracking-widest uppercase transition-colors"
              href="#"
            >
              Impact
            </a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-muted-foreground hover:bg-muted transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <button className="p-2 text-muted-foreground hover:bg-muted transition-colors">
            <UserCircle className="w-5 h-5" />
          </button>
        </div>
      </nav>
    </header>
  );
}
