import galleryData from "./gallery.json";

export interface GalleryItem {
  id: string;
  src: string;
  category: string;
  caption: string;
  projectName: string | null;
  location: string | null;
  width: number | null;
  height: number | null;
}

export interface GalleryCategoryMeta {
  slug: string;
  label: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  introParagraphs: string[];
  relatedServiceSlug?: string;
}

export const GALLERY_CATEGORIES: GalleryCategoryMeta[] = [
  {
    slug: "kubah",
    label: "Kubah",
    seoTitle: "Koleksi Foto Kubah GRC Masjid | PT Adiya Cahaya Gemilang",
    metaDescription:
      "Galeri hasil pekerjaan kubah GRC masjid oleh PT Adiya Cahaya Gemilang. Referensi bentuk, proporsi, dan finishing kubah GRC custom.",
    h1: "Koleksi Proyek Kubah GRC",
    introParagraphs: [
      "Halaman ini menampilkan dokumentasi pekerjaan kubah GRC yang diproduksi dan dipasang oleh PT Adiya Cahaya Gemilang. Setiap kubah dirancang menyesuaikan proporsi bangunan masjid, baik untuk masjid baru maupun proyek renovasi penggantian atau penambahan kubah.",
      "Panel kubah GRC dicetak per segmen di workshop kami di Cibinong, Bogor, menggunakan campuran semen, agregat halus, dan serat kaca tahan alkali. Teknik ini menghasilkan permukaan yang halus, sambungan antar panel yang rapat, serta bobot yang lebih ringan dibandingkan pengecoran beton konvensional di atas atap.",
      "Bagi arsitek, konsultan, maupun pengurus DKM dan yayasan, koleksi foto berikut dapat menjadi referensi visual untuk menentukan bentuk lengkung, motif permukaan, serta detail mahkota kubah sebelum memasuki tahap konsultasi desain dan perhitungan anggaran.",
    ],
    relatedServiceSlug: "kubah-grc",
  },
  {
    slug: "masjid-lengkap",
    label: "Masjid Lengkap",
    seoTitle: "Koleksi Proyek Masjid GRC Lengkap | PT Adiya Cahaya Gemilang",
    metaDescription:
      "Dokumentasi pekerjaan arsitektur masjid lengkap berbahan GRC: kombinasi kubah, menara, fasad, krawangan, dan ornamen.",
    h1: "Koleksi Proyek Masjid Lengkap",
    introParagraphs: [
      "Selain mengerjakan elemen satuan, PT Adiya Cahaya Gemilang juga dipercaya menangani paket pekerjaan arsitektur masjid secara terpadu—menggabungkan kubah GRC, menara, fasad, krawangan, lisplank, hingga ornamen interior mihrab dalam satu kesatuan desain yang selaras.",
      "Pendekatan terpadu ini memudahkan pengurus DKM, yayasan, pondok pesantren, maupun kontraktor utama dalam menjaga konsistensi motif, proporsi, dan kualitas finishing di seluruh bagian bangunan. Setiap komponen diproduksi di workshop kami di Cibinong, Bogor sebelum dikirim dan dipasang di lokasi.",
      "Lihat dokumentasi visual di bawah ini untuk mengamati bagaimana elemen-elemen GRC menyatu membentuk karakter bangunan masjid yang kokoh, rapi, dan berwibawa.",
    ],
    relatedServiceSlug: "kubah-grc",
  },
  {
    slug: "menara",
    label: "Menara",
    seoTitle: "Koleksi Foto Menara Masjid GRC | PT Adiya Cahaya Gemilang",
    metaDescription:
      "Galeri proyek menara masjid GRC custom. Menampilkan detail badan menara, balkon, krawangan, dan mahkota menara.",
    h1: "Koleksi Proyek Menara Masjid GRC",
    introParagraphs: [
      "Menara masjid merupakan elemen vertikal yang menjadi penanda visual sekaligus memperkuat identitas arsitektur kawasan. Penggunaan panel GRC pada selubung menara memungkinkan pembentukan relung, profil klasik, dan lubang krawangan yang presisi tanpa membebani struktur rangka secara berlebihan.",
      "Dalam koleksi ini, Anda dapat melihat variasi desain menara masjid GRC yang telah kami kerjakan, mulai dari bagian kaki, badan menara, balkon, hingga puncak mahkota dan kubah kecil. Setiap modul dicetak terkontrol agar ketajaman garis dan kepadatan material tetap seragam.",
      "Tim kami siap membantu menerjemahkan gambar kerja arsitek maupun kebutuhan desain pengurus masjid untuk proyek menara baru ataupun pelapisan menara eksisting di seluruh Indonesia.",
    ],
    relatedServiceSlug: "menara-masjid",
  },
  {
    slug: "kaligrafi-krawangan",
    label: "Kaligrafi & Krawangan",
    seoTitle: "Koleksi Kaligrafi & Krawangan GRC | PT Adiya Cahaya Gemilang",
    metaDescription:
      "Galeri panel kaligrafi GRC dan krawangan GRC motif islami serta geometris untuk masjid, fasad bangunan, dan partisi.",
    h1: "Koleksi Kaligrafi & Krawangan GRC",
    introParagraphs: [
      "Panel kaligrafi dan krawangan GRC memadukan fungsi sirkulasi udara, pencahayaan alami, serta estetika seni arsitektur. Melalui proses cetak GRC, garis khat kaligrafi maupun pola geometris berlubang dapat diproduksi dengan detail yang tajam dan ketebalan yang konsisten.",
      "Koleksi foto di halaman ini memperlihatkan berbagai aplikasi kaligrafi GRC dan krawangan GRC pada dinding mihrab, fasad masjid, kisi-kisi jendela, hingga elemen pembatas ruang. Material GRC tahan terhadap cuaca panas dan hujan sehingga cocok untuk penggunaan eksterior maupun interior.",
      "Desain motif dapat disesuaikan dengan gambar kerja dari arsitek dan desainer, atau menggunakan pola islami dan geometris yang telah kami siapkan.",
    ],
    relatedServiceSlug: "kaligrafi-krawangan",
  },
  {
    slug: "fasad-eksterior",
    label: "Fasad",
    seoTitle: "Koleksi Fasad, Lisplank & Kolom GRC | PT Adiya Cahaya Gemilang",
    metaDescription:
      "Galeri pekerjaan fasad eksterior GRC meliputi lisplank GRC, selubung kolom, dan cladding dinding untuk masjid, rumah, dan gedung.",
    h1: "Koleksi Fasad, Lisplank & Kolom GRC",
    introParagraphs: [
      "Elemen fasad eksterior seperti lisplank profil, selubung kolom, dan panel cladding GRC berperan penting dalam membentuk karakter tampak depan bangunan. Dengan GRC, garis tarikan profil klasik maupun modern dapat dicetak rapi di workshop dan dipasang lebih cepat di lapangan.",
      "Dokumentasi pada halaman ini menampilkan hasil pekerjaan fasad eksterior GRC untuk berbagai tipe bangunan, mulai dari masjid, gedung lembaga, hingga hunian. Setiap sambungan dirancang agar minim celah dan siap menerima lapisan cat eksterior tahan cuaca.",
      "Konsultasikan kebutuhan profil lisplank, ukuran kolom, atau cladding fasad proyek Anda bersama tim PT Adiya Cahaya Gemilang.",
    ],
    relatedServiceSlug: "lisplank-kolom-cladding",
  },
  {
    slug: "interior",
    label: "Interior",
    seoTitle: "Koleksi Ornamen GRC Interior & Mihrab | PT Adiya Cahaya Gemilang",
    metaDescription:
      "Galeri ornamen GRC interior: mihrab masjid, plafon kubah, relung dinding, dan elemen dekoratif arsitektural custom.",
    h1: "Koleksi Ornamen Interior GRC",
    introParagraphs: [
      "Ornamen GRC tidak hanya unggul di area luar ruangan, tetapi juga banyak digunakan untuk memperindah interior masjid dan bangunan publik. Contoh penerapannya meliputi bingkai mihrab, plafon bagian dalam kubah, relung dinding, serta panel relief dekoratif.",
      "Permukaan GRC yang halus memudahkan proses finishing cat interior, termasuk permainan warna netral maupun aksen kuningan yang elegan. Setiap komponen dicetak sesuai ukuran ruang sehingga proporsi detail tetap terjaga.",
      "Jelajahi koleksi foto ornamen interior GRC di bawah ini sebagai referensi visual untuk proyek desain interior Anda.",
    ],
    relatedServiceSlug: "ornamen-interior",
  },
  {
    slug: "proses-pemasangan",
    label: "Proses",
    seoTitle: "Dokumentasi Proses Pemasangan GRC | PT Adiya Cahaya Gemilang",
    metaDescription:
      "Foto proses pengiriman dan pemasangan panel GRC di lapangan oleh tim teknisi PT Adiya Cahaya Gemilang.",
    h1: "Dokumentasi Proses Pemasangan GRC",
    introParagraphs: [
      "Kualitas pekerjaan GRC tidak hanya ditentukan oleh hasil cetakan di workshop, tetapi juga oleh ketelitian pemasangan di lokasi proyek. Halaman ini mendokumentasikan aktivitas tim lapangan PT Adiya Cahaya Gemilang saat melakukan perakitan rangka, pengangkatan panel, hingga penyambungan di ketinggian.",
      "Setiap tahapan pemasangan dilakukan dengan memperhatikan keselamatan kerja, kelurusan garis arsitektur, serta kekuatan angkur pada struktur utama bangunan.",
    ],
  },
  {
    slug: "material",
    label: "Material",
    seoTitle: "Material & Produksi Workshop GRC | PT Adiya Cahaya Gemilang",
    metaDescription:
      "Gambaran material GRC, cetakan, dan proses produksi di workshop PT Adiya Cahaya Gemilang, Cibinong, Bogor.",
    h1: "Material & Produksi Workshop GRC",
    introParagraphs: [
      "PT Adiya Cahaya Gemilang memproduksi seluruh komponen GRC di workshop kami di Cibinong, Kabupaten Bogor. Penggunaan bahan baku semen, agregat pilihan, dan serat kaca tahan alkali (alkali-resistant glassfiber) memastikan setiap panel memiliki kekuatan lentur dan ketahanan cuaca yang baik.",
      "Berikut adalah dokumentasi material dan komponen GRC sebelum dan selama proses finishing.",
    ],
  },
];

export const ALL_GALLERY_ITEMS: GalleryItem[] = galleryData as GalleryItem[];

export function getGalleryByCategory(categorySlug?: string): GalleryItem[] {
  if (!categorySlug || categorySlug === "semua") {
    return ALL_GALLERY_ITEMS;
  }
  return ALL_GALLERY_ITEMS.filter((item) => item.category === categorySlug);
}

export function getCategoryMeta(slug: string): GalleryCategoryMeta | undefined {
  return GALLERY_CATEGORIES.find((c) => c.slug === slug);
}

export function getFeaturedGalleryItems(count = 8): GalleryItem[] {
  const picks = [
    "menara-02",
    "kaligrafi-krawangan-01",
    "interior-01",
    "kubah-06",
    "fasad-eksterior-01",
    "menara-01",
    "kubah-02",
    "proses-pemasangan-01",
  ];
  const selected = picks
    .map((id) => ALL_GALLERY_ITEMS.find((item) => item.id === id))
    .filter((item): item is GalleryItem => Boolean(item));
  return selected.slice(0, count);
}
