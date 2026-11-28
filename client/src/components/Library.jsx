import { motion } from 'motion/react';
import { Upload, FileText, Clock } from './Icons.jsx';

const books = [
  { title: 'Memahami Ekosistem Laut', type: 'PDF', pages: 12, progress: 65 },
  { title: 'Cerita Rakyat: Bawang Merah & Putih', type: 'Artikel', pages: 5, progress: 100 },
  { title: 'Sejarah Kemerdekaan Indonesia', type: 'PDF', pages: 20, progress: 10 },
  { title: 'Panduan Sains Kelas 4', type: 'PDF', pages: 15, progress: 0 },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Library() {
  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-heading font-black text-3xl text-brand-text">Perpustakaan Saya</h2>
          <p className="text-brand-muted mt-1">Kelola dan pilih dokumen bacaan yang sudah diunggah atau dibagikan.</p>
        </div>
        <button className="px-5 py-2.5 bg-brand text-white rounded-lg font-bold text-sm hover:bg-brand-dark transition-colors shadow-sm flex items-center gap-2">
          <Upload className="w-4 h-4" />
          Unggah Dokumen
        </button>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {books.map((book, i) => (
          <motion.div
            key={i}
            variants={item}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="bg-white border border-brand-border rounded-2xl p-5 flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-10 h-10 bg-brand-light text-brand rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </span>
                <span className="text-xs font-bold text-brand-subtle uppercase tracking-wider">{book.type}</span>
              </div>
              <h3 className="font-heading font-bold text-base text-brand-text mb-2 leading-snug">{book.title}</h3>
              <p className="text-xs text-brand-subtle flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {book.pages} Halaman
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-brand-border/60">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Progres</span>
                <span>{book.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-brand-surface rounded-full overflow-hidden">
                <div className="h-full bg-brand rounded-full" style={{ width: `${book.progress}%` }}></div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
