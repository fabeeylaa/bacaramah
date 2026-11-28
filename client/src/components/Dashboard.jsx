import { motion } from 'motion/react';
import { BookOpen, Clock, Trophy, FileText, ArrowRight } from './Icons.jsx';

const stats = [
  { label: 'Buku Selesai', value: '12', icon: <BookOpen className="w-5 h-5" />, color: 'text-amber-400' },
  { label: 'Menit Membaca', value: '450', icon: <Clock className="w-5 h-5" />, color: 'text-amber-300' },
  { label: 'Pencapaian', value: '5', icon: <Trophy className="w-5 h-5" />, color: 'text-amber-200' },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } };

export default function Dashboard({ onViewChange }) {
  return (
    <div className="dark-surface p-6 sm:p-10 min-h-full">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-heading font-black text-3xl text-brand-cream leading-tight">Halo, Andi!</h2>
            <p className="text-dark-muted mt-1">Siap melanjutkan bacaan hari ini?</p>
          </div>
          <div className="text-xs font-bold text-amber-500 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-full uppercase tracking-wider">
            Target harian tercapai 80%
          </div>
        </div>

        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={item} whileHover={{ y: -4, transition: { duration: 0.2 } }} className="dark-card border-2 p-6 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.6)] transition-shadow">
              <div className={`mb-3 ${stat.color}`}>{stat.icon}</div>
              <div className="text-3xl font-black">{stat.value}</div>
              <div className="text-xs font-bold uppercase tracking-widest text-dark-muted opacity-80 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-heading font-bold text-xl">Lanjutkan Membaca</h3>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }} whileHover={{ y: -4 }} className="group dark-card border-2 p-8 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] relative overflow-hidden">
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">Materi Sekolah</span>
                  <h4 className="text-2xl font-black mt-2 mb-4 leading-tight">Memahami Ekosistem Laut</h4>
                  <div className="w-full bg-dark-surface h-1.5 rounded-full mb-2 overflow-hidden border border-amber-500/20">
                    <div className="bg-amber-500 h-full w-[65%] rounded-full"></div>
                  </div>
                  <span className="text-xs text-dark-muted">Tersisa 4 halaman lagi</span>
                </div>
                <button
                  onClick={() => onViewChange('reader')}
                  className="mt-8 self-start flex items-center gap-2 bg-amber-500 text-black px-6 py-2 rounded-lg font-bold text-sm shadow-[2px_2px_0px_0px_#000]"
                >
                  Baca Sekarang
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-xl">Rekomendasi</h3>
              <button className="text-xs font-bold text-amber-500 hover:underline">Lihat Semua</button>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.4, delay: 0.1 * i }} className="flex items-center gap-4 p-4 dark-card border-2 rounded-xl">
                  <div className="w-12 h-12 bg-dark-surface rounded-lg border border-amber-500/20 flex items-center justify-center text-amber-500">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm leading-tight">Cerita Rakyat: Bawang Merah & Putih</h5>
                    <p className="text-xs text-dark-muted mt-1">Literasi • 10 Menit</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
