import CertificateCarousel from "./CertificateCarousel";

// All issued by Dicoding Indonesia (stated once in the section lead)
const certificates = [
  {
    image: "/certificates/optimized/Belajar_data_science.webp",
    text: "Belajar Dasar Data Science",
  },
  {
    image: "/certificates/optimized/Belajar_dasar_ai.webp",
    text: "Belajar Dasar AI",
  },
  {
    image: "/certificates/optimized/Belajar_data_visualisasi.webp",
    text: "Belajar Visualisasi Data",
  },
  {
    image: "/certificates/optimized/Belajar_dasar_sql.webp",
    text: "Belajar Dasar SQL",
  },
  {
    image: "/certificates/optimized/Python.webp",
    text: "Python Programming",
  },
  {
    image: "/certificates/optimized/Memulai_python.webp",
    text: "Memulai Pemrograman Python",
  },
  {
    image: "/certificates/optimized/Belajar_dasar_manajemen_projek.webp",
    text: "Belajar Dasar Manajemen Proyek",
  },
];

export default function Certificates() {
  return (
    <section className="section-inner">
      <h2 className="section-title">Certifications</h2>
      <p className="section-lead">
        {certificates.length} courses completed at Dicoding Indonesia. Drag or scroll sideways to see them all.
      </p>

      <div className="mt-10">
        <CertificateCarousel items={certificates} />
      </div>
    </section>
  );
}
