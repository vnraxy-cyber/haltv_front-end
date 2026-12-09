import { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    author_name: "Evando Wilhalim",
    title: "Website Programming",
    company: "Fasilkom UI",
    quote: "Materi programming disampaikan dengan padat dan jelas, sehingga membantu saya memahami programming dan pelajaran di kampus.",
    rating: 0,
    program_id: "prog-2",
    is_featured: true,
    is_published: true,
  },
  {
    id: "t-2",
    author_name: "Ferina Livya Kirana",
    title: "Intro to Python for Data Science",
    company: "Alumni HALTEV",
    quote: "Kelas online terasa nyaman dengan kelompok kecil, mentor yang sabar, dan jadwal fleksibel. Saya mulai dari dasar pemrograman hingga mengolah data meski bukan dari jurusan IT.",
    rating: 0,
    program_id: "prog-5",
    is_featured: true,
    is_published: true,
  },
  {
    id: "t-3",
    author_name: "Muhammad Hanif",
    title: "Intro to Python for Data Science",
    company: "PT Yamaha Motor · FTTM ITB",
    quote: "Materi disampaikan dengan menarik dan mudah dipahami, termasuk untuk peserta yang belum pernah belajar programming. Ilmunya juga bisa diterapkan untuk diri sendiri dan lingkungan kerja.",
    rating: 0,
    program_id: "prog-5",
    is_featured: true,
    is_published: true,
  },
  {
    id: "t-4",
    author_name: "Farras",
    title: "Peserta program HALTEV",
    company: "SMP Al Azhar 9",
    quote: "Pengajarnya menyenangkan dan fasilitasnya baik. Setelah belajar coding dari YouTube, saya memilih ikut kursus di HALTEV.",
    rating: 0,
    program_id: "prog-8",
    is_featured: true,
    is_published: true,
  },
  {
    id: "t-5",
    author_name: "Azka Abdurrahman",
    title: "Digital Marketing with AI",
    company: "Alumni HALTEV",
    quote: "Kelas Digital Marketing mengajarkan proses dari membuat website dengan WordPress hingga mempelajari SEO.",
    rating: 0,
    program_id: "prog-10",
    is_featured: false,
    is_published: true,
  },
  {
    id: "t-6",
    author_name: "Vimellia Anandya",
    title: "Modern Cyber Security",
    company: "Alumni HALTEV",
    quote: "Setelah mengikuti kelas Cyber Security, saya dapat menawarkan lebih banyak layanan kepada klien. Materi session hijacking dan social engineering terasa bermanfaat.",
    rating: 0,
    program_id: "prog-6",
    is_featured: true,
    is_published: true,
  },
  {
    id: "t-7",
    author_name: "Rina Kartika",
    title: "AI-Integrated Game Development",
    company: "Alumni HALTEV",
    quote: "Kelas membuka wawasan saya tentang game development. Setelah belajar Unity dan C#, saya berhasil membuat prototype game pertama.",
    rating: 0,
    program_id: "prog-9",
    is_featured: true,
    is_published: true,
  },
];

export function getFeaturedTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.is_featured && t.is_published);
}

export function getTestimonialsByProgramId(programId: string): Testimonial[] {
  return testimonials.filter((t) => t.program_id === programId && t.is_published);
}
