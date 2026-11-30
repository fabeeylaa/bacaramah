import { motion } from 'motion/react';

const cardAnim = (i) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  whileHover: { y: -8, transition: { duration: 0.2 } },
  transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
  viewport: { once: true },
});

export default function UserRoles({ onEnter = () => {} }) {
  return (
    <section id="peran" className="scroll-mt-28 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-text mb-3 leading-tight">
            Dibuat untuk dua peran
          </h2>
          <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
            Satu platform, dua alur kerja. Siswa membaca dengan nyaman, guru menyiapkan dan memantau materinya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div key="siswa" {...cardAnim(0)} className="lg:col-span-7 bg-brand text-white rounded-2xl p-8 sm:p-10">
            <h3 className="font-heading text-2xl font-bold mb-3">Untuk Siswa</h3>
            <p className="text-brand-light/90 leading-relaxed mb-6">
              Baca materi sekolah tanpa pusing. Atur tampilan teks sekali, lalu simpan sebagai profil baca yang dipakai otomatis di setiap dokumen.
            </p>

            <ul className="space-y-2.5 mb-8">
              <li className="flex items-start gap-3 text-sm text-brand-light/90">
                <div className="mt-1 shrink-0"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg></div>
                <span>Fokus pada teks, bukan desain rumit</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-brand-light/90">
                <div className="mt-1 shrink-0"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg></div>
                <span>Dengar suara sambil membaca</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-brand-light/90">
                <div className="mt-1 shrink-0"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg></div>
                <span>Simpan bacaan dari guru dan baca kapan saja</span>
              </li>
            </ul>

            <button onClick={() => onEnter('daftar')} className="inline-flex min-h-[44px] items-center px-6 rounded-lg bg-white text-brand font-heading font-bold text-sm hover:bg-brand-light transition-colors">
              Mulai Belajar
            </button>
          </motion.div>

          <motion.div key="guru" {...cardAnim(1)} className="lg:col-span-5 bg-white border border-brand-border rounded-2xl p-8 sm:p-10 flex flex-col">
            <h3 className="font-heading text-2xl font-bold text-brand-text mb-3">Untuk Guru</h3>
            <p className="text-brand-muted leading-relaxed mb-6">
              Siapkan bahan bacaan sekali, lalu bagikan ke siswa lewat satu tautan.
            </p>

            <ul className="space-y-2.5 mb-8 text-sm text-brand-muted">
              <li className="flex items-start gap-3">
                <div className="mt-1 shrink-0 text-brand"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg></div>
                <span>Unggah PDF atau DOCX, atau tulis teks langsung</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 shrink-0 text-brand"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg></div>
                <span>Bagikan materi ke siswa tanpa menyalin ulang</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 shrink-0 text-brand"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg></div>
                <span>Cabut tautan kapan saja saat materi tidak lagi dipakai</span>
              </li>
            </ul>

            <button onClick={() => onEnter('daftar')} className="mt-auto inline-flex min-h-[44px] items-center justify-center px-6 rounded-lg border border-brand-border bg-brand-surface text-brand-text font-heading font-bold text-sm hover:bg-brand-light hover:text-brand-dark transition-colors">
              Mulai Mengajar
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}