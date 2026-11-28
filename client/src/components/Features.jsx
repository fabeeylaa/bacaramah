import { motion } from 'motion/react';
import { BookOpen, Sliders, Check } from './Icons.jsx';

const cards = [
  {
    icon: <BookOpen className="w-7 h-7" />,
    tag: 'Sertifikat',
    title: 'Dapatkan Sertifikat',
    desc: 'Tambahkan nilai pada sertifikat Anda dan tingkatkan peluang diterima di impian Anda.',
  },
  {
    icon: <Sliders className="w-7 h-7" />,
    tag: 'Instruktur',
    title: 'Instruktur Ahli',
    desc: 'Instruktur terbaik membawa pengalaman, pengetahuan, dan keseruan dalam materi.',
  },
  {
    icon: <Check className="w-7 h-7" />,
    tag: 'Dukungan',
    title: 'Dukungan Penuh',
    desc: 'Dapatkan akses selamanya ke kursus dan sumber daya, serta bantuan setiap saat.',
  },
];

export default function Features() {
  const bannerTitle = "Spesial Spesial Untuk Anda";
  const words = bannerTitle.split(' ');

  return (
    <section id="fitur" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Banner Feature Box */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-[#1F2A28] text-white rounded-[32px] p-8 sm:p-12 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-[0_20px_40px_rgba(31,42,40,0.2]"
        >
          <div className="max-w-xl">
            <span className="text-xs font-black uppercase tracking-widest text-[#F2A93B] block mb-3">FITUR UTAMA KAMI</span>
            <h2 className="font-heading text-3xl sm:text-5xl font-black mb-4 leading-tight overflow-hidden flex flex-wrap gap-x-3">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className={word === 'Spesial' ? 'text-[#F2A93B]' : ''}
                >
                  {word}
                </motion.span>
              ))}
            </h2>
            <p className="text-neutral-300 text-lg">
              Solusi lengkap untuk meningkatkan kemampuan membaca, memahami teks, dan mengelola materi dengan nyaman.
            </p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-neutral-900 text-white font-semibold hover:bg-neutral-800 transition-all shadow-lg"
          >
            Lihat Semua Fitur
          </motion.button>
        </motion.div>

        {/* 3 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="bg-white border border-neutral-200 rounded-[24px] p-8 flex flex-col justify-between shadow-[0_10px_30px_rgba(31,42,40,0.08]"
            >
              <div>
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: i * 0.15 + 0.3, type: "spring", stiffness: 200 }}
                  viewport={{ once: true }}
                  className="w-16 h-16 rounded-2xl bg-[#F2A93B] flex items-center justify-center mb-6 shadow-[0_6px_16px_rgba(242,169,59,0.35]"
                >
                  {card.icon}
                </motion.div>
                <span className="text-xs font-black text-neutral-500 uppercase tracking-widest block mb-2">{card.tag}</span>
                <h3 className="font-heading text-2xl font-bold text-neutral-900 mb-3">{card.title}</h3>
                <p className="text-base text-neutral-600 leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
