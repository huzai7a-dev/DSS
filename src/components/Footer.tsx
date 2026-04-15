export default function Footer() {
  return (
    <footer className="bg-muted/30 mt-32">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-8 py-12">
        <span className="text-muted-foreground font-sans text-xs tracking-widest uppercase">
          © 2024 Precision Loom DSS. Industrial Integrity Framework.
        </span>
        <div className="flex gap-8 mt-6 md:mt-0">
          <a
            className="text-muted-foreground hover:text-primary font-sans text-xs tracking-widest uppercase transition-colors"
            href="#"
          >
            Documentation
          </a>
          <a
            className="text-muted-foreground hover:text-primary font-sans text-xs tracking-widest uppercase transition-colors"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="text-muted-foreground hover:text-primary font-sans text-xs tracking-widest uppercase transition-colors"
            href="#"
          >
            Methodology
          </a>
        </div>
      </div>
    </footer>
  );
}
