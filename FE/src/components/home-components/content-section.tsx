import { ContentBox } from "./content-box"

export const ContentSection = () => {
    const dummyContentData = [
  {
    user: "Wijaya Air",
    category: "Cheat modapk",
    question: "Cara ubah dosa jadi saldo dana?",
    desc: "Saya kepepet karena ingin mendapatkan item game langka Overpower nan sigma, cara dapet dana gratis gimana?"
  },
  {
    user: "Siti Rahmawati",
    category: "Design UI/UX",
    question: "Bagaimana cara memilih palet warna yang baik untuk aplikasi E-Commerce?",
    desc: "Saya sedang mendesain sebuah toko online. Saya butuh saran tentang kombinasi warna yang bisa meningkatkan kepercayaan pengguna dan angka konversi."
  },
  {
    user: "Dedy Wiryawan",
    category: "Hardware & IoT",
    question: "Rekomendasi sensor suhu terbaik untuk proyek monitoring ruangan server.",
    desc: "Saya mencari sensor yang akurat, tahan lama, dan mudah diintegrasikan dengan Arduino atau Raspberry Pi untuk mengukur suhu dan kelembaban."
  },
  {
    user: "Fahmi Nurhadi",
    category: "Technical",
    question: "Cara deploy aplikasi Next.js ke Vercel dengan custom domain.",
    desc: "Saya sudah berhasil membangun aplikasi Next.js dan membelinya. Bagaimana langkah-langkah yang tepat untuk menghubungkannya ke Vercel?"
  },
  {
    user: "Maya Sari",
    category: "Career & Study",
    question: "Skills apa saja yang paling dicari untuk posisi Junior Frontend Developer di tahun 2025?",
    desc: "Saya baru lulus dan ingin fokus belajar. Selain React, apa lagi yang harus saya kuasai untuk bersaing di pasar kerja?"
  }
];
    return (
        <div className="w-[50%] h-screen min-w-[500px] p-[10px] flex flex-col gap-[20px] overflow-y-scroll">
            {dummyContentData.map((data, index) => <ContentBox key={index} {...data}/>)}
        </div>
    )
}