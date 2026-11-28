import { motion } from 'motion/react';
import { BookOpen, Sliders, Check } from './Icons.jsx';

const cards = [
  {
    icon: <BookOpen />,
    tag: 'Tipografi',
    title: 'Fon OpenDyslexic',
    desc: 'Huruf berbobot membantu mata mengenali bentuk huruf tanpa kebingungan.',
    demo: 'Karakter khusus dengan pemberatan di bagian bawah.',
  },
  {
    icon: <Sliders />,
    tag: 'Fokus',
    title: 'Line Focus Ruler',
    desc: 'Sorot paragraf aktif saat dibaca dan meredupkan baris lainnya.',
    demo: 'Baris aktif menyala, baris lain redup.',
  },
  {
    icon: <Check />,
    tag: 'Tema',
    title: 'Warna Latar',
    desc: 'Pilih dari lima tema latar yang ramah pada mata pembaca.',
    demo: 'Putih, Krem, Kuning, Abu-abu, dan Gelap.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Features() {
  return (
    <section id="fitur" className="py-20 bg-white border-t border-brand-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-text mb-3 leading-tight">
            Fitur penyesuaian yang dipahami pembaca
          </h2>
          <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
            Setiap pengaturan dibuat untuk mengurangi kelelahan visual dan menjaga ritme membaca tetap stabil.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={item}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white border border-brand-border rounded-2xl p-7 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-brand-light text-brand flex items-center justify-center mb-6">
                  {card.icon}
                </div>
                <span className="text-xs font-bold text-brand uppercase tracking-wider block mb-2">{card.tag}</span>
                <h3 className="font-heading text-xl font-bold text-brand-text mb-3">{card.title}</h3>
                <p className="text-base text-brand-muted leading-relaxed mb-6">{card.desc}</p>
              </div>
              <div className="pt-4 border-t border-brand-border/60 flex items-center justify-between text-xs font-bold text-brand-subtle">
                <span>{card.demo}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
