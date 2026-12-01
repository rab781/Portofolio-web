'use client';

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import CertificateCarousel from "./CertificateCarousel";

const certificates = [
  {
    image: "/certificates/optimized/Belajar_data_science.webp",
    text: "Belajar Dasar Data Science — Dicoding Indonesia",
  },
  {
    image: "/certificates/optimized/Belajar_dasar_ai.webp",
    text: "Belajar Dasar AI — Dicoding Indonesia",
  },
  {
    image: "/certificates/optimized/Belajar_data_visualisasi.webp",
    text: "Belajar Visualisasi Data — Dicoding Indonesia",
  },
  {
    image: "/certificates/optimized/Belajar_dasar_sql.webp",
    text: "Belajar Dasar SQL — Dicoding Indonesia",
  },
  {
    image: "/certificates/optimized/Python.webp",
    text: "Python Programming — Dicoding Indonesia",
  },
  {
    image: "/certificates/optimized/Memulai_python.webp",
    text: "Memulai Pemrograman Python — Dicoding Indonesia",
  },
  {
    image: "/certificates/optimized/Belajar_dasar_manajemen_projek.webp",
    text: "Belajar Dasar Manajemen Proyek — Dicoding Indonesia",
  },
];

export default function Certificates() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="container-width px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8"
        >
          <div className="p-4 rounded-2xl bg-white border border-gray-200/80 shadow-xs text-[#EA580C]">
            <Award size="1.75rem" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-widest text-[#EA580C] uppercase mb-2">
              Credentials
            </h2>
            <h3 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0E0E0C]">
              Licenses &amp; Certifications
            </h3>
          </div>
        </motion.div>
      </div>

      <CertificateCarousel items={certificates} />
    </section>
  );
}
