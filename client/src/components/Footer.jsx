export default function Footer() {
  return (
    <footer className="border-t border-brand-border py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-brand-muted">
          <p className="font-medium">© 2026 Baca Ramah. Mendukung Literasi Inklusif di Indonesia.</p>
          <div className="flex gap-4">
            <a href="#fitur" className="hover:text-brand transition-colors">Fitur</a>
            <a href="#aksesibilitas" className="hover:text-brand transition-colors">Aksesibilitas</a>
            <a href="https://github.com/fabeeylaa/bacaramah" target="_blank" rel="noopener noreferrer" className="hover:text-brand transition-colors">Kode Sumber</a>
          </div>
        </div>
      </div>
    </footer>
  );
}