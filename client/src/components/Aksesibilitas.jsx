import { motion } from 'motion/react';

const ITEMS = [
  { judul: 'Font ramah disleksia', isi: 'Pilih Lexend, Atkinson Hyperlegible, atau OpenDyslexic. Huruf dibuat mudah dibedakan.' },
  { judul: 'Ukuran dan jarak teks', isi: 'Atur ukuran huruf, jarak antar baris, jarak antar huruf, dan lebar kolom sesuai kenyamananmu.' },
  { judul: 'Warna latar', isi: 'Putih, krem, kuning, abu, atau gelap, supaya mata tidak cepat lelah.' },
  { judul: 'Fokus baris', isi: 'Sorot baris yang sedang dibaca supaya tidak loncat ke baris lain.' },
  { judul: 'Suara bacaan', isi: 'Dengarkan teks dibacakan, dengan kecepatan yang bisa diatur.' },
  { judul: 'Kalibrasi nyaman', isi: 'Bandingkan dua tampilan, pilih yang paling enak. Pengaturannya tersimpan di akunmu.' },
];

export default function Aksesibilitas() {
  return (
    <section id="aksesibilitas" className="scroll-mt-28 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-text mb-3 leading-tight">
            Membaca yang menyesuaikan kamu
          </h2>
          <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
            Setiap orang nyaman dengan tampilan yang berbeda. Atur sekali, dan dipakai otomatis di setiap bacaan.
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ITEMS.map((it, i) => (
            <motion.li
              key={it.judul}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.05)" }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              viewport={{ once: true }}
              className="bg-white border border-brand-border rounded-2xl p-6"
            >
              <h3 className="font-heading text-lg font-bold text-brand-text mb-2">{it.judul}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{it.isi}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}