import { motion } from 'motion/react';
import { BookOpen, Clock, Trophy, FileText, ArrowRight } from './Icons.jsx';

const stats = [
  { label: 'Buku Selesai', value: '12', icon: <BookOpen className="w-5 h-5" />, color: 'text-brand' },
  { label: 'Menit Membaca', value: '450', icon: <Clock className="w-5 h-5" />, color: 'text-amber-700' },
  { label: 'Pencapaian', value: '5', icon: <Trophy className="w-5 h-5" />, color: 'text-blue-700' },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Dashboard() {
  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-heading font-black text-3xl text-brand-text leading-tight">Halo, Andi!</h2>
          <p className="text-brand-muted mt-1">Siap melanjutkan bacaan hari ini?</p>
        </div>
        <div className="text-xs font-bold text-brand bg-brand-light px-3 py-1.5 rounded-full uppercase tracking-wider">
          Target harian tercapai 80%
        </div>
      </div>

      {/* Stats */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-6"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={item}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="bg-white border border-brand-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`mb-3 ${stat.color}`}>{stat.icon}</div>
            <div className="text-2xl font-black text-brand-text">{stat.value}</div>
            <div className="text-xs font-bold uppercase tracking-widest text-brand-muted opacity-80">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Continue Reading & Suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <h3 className="font-heading font-bold text-xl text-brand-text">Lanjutkan Membaca</h3>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="group bg-brand text-white p-8 rounded-2xl relative overflow-hidden"
          >
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <span className="text-xs font-bold text-brand-light/70 uppercase tracking-wider">Materi Sekolah</span>
                <h4 className="text-2xl font-black mt-1 mb-4 leading-tight">Memahami Ekosistem Laut</h4>
                <div className="w-full bg-white/20 h-1.5 rounded-full mb-2 overflow-hidden">
                  <div className="bg-white h-full w-[65%] rounded-full"></div>
                </div>
                <span className="text-xs text-brand-light/90">Tersisa 4 halaman lagi</span>
              </div>
              <div className="mt-8 self-start flex items-center gap-2 bg-white text-brand px-6 py-2 rounded-lg font-bold text-sm">
                Baca Sekarang
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
            {/* Abstract decoration icon */}
            <div className="absolute -right-10 -bottom-10 opacity-10 transform -rotate-12 transition-transform group-hover:scale-110">
              <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-xl text-brand-text">Rekomendasi</h3>
            <button className="text-xs font-bold text-brand hover:underline">Lihat Semua</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
                whileHover={{ borderColor: '#1B6B5C' }}
                className="flex items-center gap-4 p-4 bg-white border border-brand-border rounded-xl transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 bg-brand-surface rounded-lg border border-brand-border flex items-center justify-center text-brand">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-brand-text leading-tight">Cerita Rakyat: Bawang Merah & Putih</h5>
                  <p className="text-xs text-brand-muted mt-1">Literasi • 10 Menit</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
