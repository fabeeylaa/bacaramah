export default function Footer() {
  return (
    <footer className="bg-white border-t border-brand-border py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-brand-muted">
          <p className="font-medium">© 2024 Baca Ramah. Mendukung Literasi Inklusif di Indonesia.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-brand transition-colors">Bantuan</a>
            <a href="#" className="hover:text-brand transition-colors">Kontak</a>
          </div>
        </div>
      </div>
    </footer>
  );
}