export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
        <div>© {new Date().getFullYear()} Omkar Gorivale. Crafted with care.</div>
        <div className="flex items-center gap-4">
          <a href="#top" className="link-underline">Back to top</a>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span>Navi Mumbai · India</span>
        </div>
      </div>
    </footer>
  );
}
