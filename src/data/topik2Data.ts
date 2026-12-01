import { LearningModule, LearningObjective, MindMapNode, MatchingSet, QuizQuestion } from './motorData';

export interface T2ProtectionConcept {
  id: string;
  title: string;
  englishName: string;
  pageRef: string;
  summary: string;
  points: string[];
  keyDevice: string;
  accentColor: 'indigo' | 'teal' | 'amber' | 'rose';
}

export interface T2ControlFunction {
  id: string;
  title: string;
  pageRef: string;
  description: string;
  example: string;
}

export interface T2ControlType {
  id: 'manual' | 'separa-automatik' | 'automatik';
  number: string;
  title: string;
  pageRef: string;
  humanRole: string;
  summary: string;
  points: string[];
  advantages: string[];
  limitations: string[];
  examples: string[];
  diagramUrl: string;
  diagramCaption: string;
}

export type T2ComponentCategory = 'Suis & Input' | 'Pensuisan & Geganti' | 'Perlindungan & Kawalan Laju' | 'Pengesan & Automasi';

export interface T2ControlComponent {
  id: string;
  name: string;
  englishName: string;
  category: T2ComponentCategory;
  pageRef: string;
  summary: string;
  workingDetails: string[];
  terminals: { code: string; meaning: string }[];
  imageUrl: string;
  imageCaption: string;
  secondaryImageUrl?: string;
  secondaryImageCaption?: string;
}

export interface T2StarterWalkthrough {
  id: string;
  title: string;
  subtitle: string;
  pdfRef: string;
  refImageUrl: string;
  refImageCaption: string;
  steps: {
    stepNumber: number;
    title: string;
    description: string;
    keyTakeaway: string;
    coilActive: boolean;
    motorRunning: boolean;
    faultActive?: boolean;
  }[];
}

export const T2_COURSE_META = {
  code: 'SEE20132',
  topicLabel: 'Topik 2',
  topicTitle: 'Topik 2: Pemasangan dan Kawalan Motor',
  subjectTitle: 'Pemasangan & Kawalan Motor',
  subtitle: 'Akta & peraturan asas kawalan, jenis kawalan, komponen & simbol, serta pemula motor elektrik',
};

export const T2_LEARNING_OBJECTIVES: LearningObjective[] = [
  { code: '2.1', text: 'Menerangkan akta dan peraturan elektrik berkaitan konsep asas kawalan motor.' },
  { code: '2.2', text: 'Menerangkan jenis-jenis kawalan motor elektrik.' },
  { code: '2.3', text: 'Menerangkan jenis, simbol dan komponen kawalan motor elektrik.' },
  { code: '2.4', text: 'Mengenal pasti jenis-jenis dan fungsi pemula motor elektrik satu fasa.' },
  { code: '2.5', text: 'Memasang dan menguji litar utama bagi setiap jenis litar pemula (starter) — Amali.' },
];

export const T2_MODULES: LearningModule[] = [
  {
    id: 't2-konsep',
    number: '01',
    shortTitle: 'Konsep & Fungsi',
    title: 'Konsep Asas Perlindungan & Fungsi Kawalan Motor',
    subtitle: '4 perlindungan wajib (Pemencilan, Litar Pintas, Beban Lampau, Tanpa Voltan) & 5 fungsi kawalan',
    objectiveRef: 'Objektif 2.1',
  },
  {
    id: 't2-jenis-sim',
    number: '02',
    shortTitle: 'Jenis Kawalan & Sim',
    title: 'Jenis Kawalan Motor & Simulator Interaktif',
    subtitle: 'Manual, Separa Automatik & Automatik serta simulator DOL + Suis Apung masa nyata',
    objectiveRef: 'Objektif 2.2',
  },
  {
    id: 't2-komponen',
    number: '03',
    shortTitle: 'Komponen & Simbol',
    title: '10 Jenis, Simbol & Komponen Kawalan Motor',
    subtitle: 'Punat tekan NO/NC, penyentuh, geganti, TOR, pemasa, inverter, suis had, kaki, pilihan & apung',
    objectiveRef: 'Objektif 2.3',
  },
  {
    id: 't2-pemula',
    number: '04',
    shortTitle: 'Pemula & Amali',
    title: 'Turutan Litar Pemula & Panduan Pengujian Amali',
    subtitle: 'Langkah demi langkah operasi pemula separa automatik/automatik & senarai semak amali',
    objectiveRef: 'Objektif 2.4 & 2.5',
  },
  {
    id: 't2-peta-minda',
    number: '05',
    shortTitle: 'Peta Minda',
    title: 'Peta Minda Interaktif Topik 2',
    subtitle: 'Visualisasi pokok topik boleh klik merangkumi objektif 2.1 hingga 2.5',
    objectiveRef: 'Ringkasan 2.1 – 2.5',
  },
  {
    id: 't2-kuiz',
    number: '06',
    shortTitle: 'Kuiz & Padanan',
    title: 'Kuiz Formatif Topik 2 (MCQ & Padanan)',
    subtitle: '12 soalan aneka pilihan dan 3 set kuiz padanan berasaskan nota Topik 2',
    objectiveRef: 'Objektif 2.1 – 2.5',
  },
];

export const T2_PROTECTION_CONCEPTS: T2ProtectionConcept[] = [
  {
    id: 'pemencilan',
    title: 'Pemencilan / Pengasingan',
    englishName: 'Isolation',
    pageRef: 'Halaman 5',
    summary: 'Macam suis utama rumah — dipasang di awal litar supaya kita boleh matikan elektrik sepenuhnya dengan selamat masa nak baiki motor.',
    points: [
      'Wajib dipasang di permulaan setiap litar pemula motor untuk putuskan bekalan masa kerosakan, pembaikan atau tambah wayar.',
      'Biasanya diperbuat daripada logam dan bersambung bersama (berangkai).',
      'Di dalamnya ada fius pada setiap fasa untuk lindungi litar daripada litar pintas.',
    ],
    keyDevice: 'Suis Pemencil Utama / Suis Fius Berangkai',
    accentColor: 'indigo',
  },
  {
    id: 'litar-pintas',
    title: 'Perlindungan Litar Pintas',
    englishName: 'Short-Circuit Protection',
    pageRef: 'Halaman 6',
    summary: 'Macam pengawal keselamatan — terus "tendang" (putus elektrik) serta-merta bila wayar Hidup & Neutral berlaga (litar pintas).',
    points: [
      'Wayar Hidup yang masuk ke pemula motor WAJIB ada Fius atau MCB untuk putuskan arus besar bila berlaku litar pintas.',
      'Bahaya jika motor boleh hidup sendiri selepas elektrik terputus (terutama bila pekerja sedang memeriksa mesin).',
      'Sebab itu pemula motor juga dipasang perlindungan tanpa voltan supaya motor hanya hidup bila punat HIDUP ditekan semula.',
    ],
    keyDevice: 'Fius / Pemutus Litar Miniatur (MCB)',
    accentColor: 'rose',
  },
  {
    id: 'beban-lampau',
    title: 'Perlindungan Arus Beban Lampau',
    englishName: 'Overload Protection',
    pageRef: 'Halaman 7',
    summary: 'Macam termometer bila motor "demam" — matikan motor kalau beban terlalu berat sebelum gelung motor hangus terbakar.',
    points: [
      'Menghalang arus elektrik melebihi had kemampuan motor apabila beban terlalu berat atau bekalan tidak stabil.',
      'Biasanya dipasang secara SIRI (sebaris) dengan wayar ke motor bersama gegantinya (TOR).',
      'Jaga belitan motor supaya tidak panas melampau dan rosak.',
    ],
    keyDevice: 'Geganti Beban Lampau Terma (TOR)',
    accentColor: 'amber',
  },
  {
    id: 'tanpa-voltan',
    title: 'Perlindungan Tanpa Voltan',
    englishName: 'No-Volt / Under-Voltage Protection',
    pageRef: 'Halaman 8',
    summary: 'Bila elektrik TNB blackout lalu datang semula, motor TIDAK hidup sendiri secara mengejut — pekerja wajib tekan punat HIDUP semula.',
    points: [
      'Memutuskan litar kawalan secara automatik bila bekalan kuasa terputus atau suis utama ditutup.',
      'Mengelakkan motor berpusing tiba-tiba bila elektrik pulih — ini sangat penting untuk elak kemalangan pada tangan pekerja.',
      'Wajib digunakan dalam bengkel dan kilang untuk melindungi pekerja dan mesin.',
    ],
    keyDevice: 'Gegelung Penyentuh Magnet & Sesentuh Pemegang (13–14)',
    accentColor: 'teal',
  },
];

export const T2_CONTROL_FUNCTIONS: T2ControlFunction[] = [
  {
    id: 'hidup-henti',
    title: 'Hidup-Henti',
    pageRef: 'Hal. 10',
    description: 'Menghidupkan dan mematikan motor (1 fasa atau 3 fasa) dengan selamat guna butang kawalan.',
    example: 'Pemula Terus Pada Talian (DOL).',
  },
  {
    id: 'mempercepatkan',
    title: 'Mempercepatkan',
    pageRef: 'Hal. 11',
    description: 'Mengawal pecutan motor (laju atau perlahan) semasa mula hidup supaya arus permulaan tidak terlalu tinggi.',
    example: 'Litar pemula Star-Delta.',
  },
  {
    id: 'kawalan-kelajuan',
    title: 'Kawalan Kelajuan',
    pageRef: 'Hal. 12',
    description: 'Melaras kelajuan putaran motor lebih laju atau lebih perlahan mengikut kerja yang dibuat.',
    example: 'Guna Penyongsang (Inverter) untuk laras kelajuan dengan tombol.',
  },
  {
    id: 'mara-songsang',
    title: 'Gerakan Mara-Songsang',
    pageRef: 'Hal. 13',
    description: 'Pusingan biasa motor ialah ikut jam (CW). Nak pusing terbalik, tukar sambungan SATU belitan sahaja (medan ATAU angker — JANGAN tukar kedua-duanya).',
    example: 'Litar Mara-Songsang (Forward-Reverse) seperti pintu pagar atau lif.',
  },
  {
    id: 'pembrekan',
    title: 'Pembrekan (Brek Motor)',
    pageRef: 'Hal. 9 & 14',
    description: 'Berhentikan motor dengan cepat guna daya kilas bertentangan supaya beban berat tak terus meluncur.',
    example: 'Sangat penting pada kren atau alat angkat barang berat.',
  },
];

export const T2_GLOSSARY = [
  {
    term: 'NO (Normally Open)',
    definition: 'Macam loceng rumah! Asalnya TERBUKA (tiada elektrik lalu). Hanya TERTUTUP (elektrik lalu) bila ditekan atau magnet menarik. Contoh: Punat Hidup Hijau (1–2), Penyentuh (13–14).',
  },
  {
    term: 'NC (Normally Closed)',
    definition: 'Macam suis lampu peti sejuk! Asalnya TERTUTUP (elektrik sedang lalu). Bila ditekan atau trip, ia TERBUKA dan putuskan elektrik. Contoh: Punat Henti Merah (3–4), TOR (95–96).',
  },
  {
    term: 'Penyentuh Magnet (Contactor)',
    definition: 'Suis kuasa besar yang dikawal oleh magnet elektrik. Bila gegelung A1–A2 dapat elektrik, ia tarik semua sesentuh utama (1L1–6T3) supaya motor hidup.',
  },
  {
    term: 'TOR (Thermal Overload Relay)',
    definition: 'Pelindung motor daripada panas melampau. Bila arus terlalu tinggi, TOR akan "trip" dan buka sesentuh 95–96 untuk hentikan motor.',
  },
  {
    term: 'Terpelantik (Tripped)',
    definition: 'Keadaan MCB atau TOR "tendang" sendiri secara automatik kerana ada kerosakan litar pintas atau beban terlalu berat.',
  },
  {
    term: 'Suis Apung (Float Switch)',
    definition: 'Pelampung dalam tangki air yang automatik hidupkan pam bila air kurang, dan matikan pam bila tangki sudah penuh.',
  },
];

export const T2_CONTROL_TYPES: T2ControlType[] = [
  {
    id: 'manual',
    number: '01',
    title: 'Kawalan Manual',
    pageRef: 'Halaman 16',
    humanRole: '100% Guna Tangan Manusia',
    summary: 'Manusia kena kawal semuanya sendiri dari mula sampai habis — macam buka tutup suis atau tuil dengan tangan sepanjang masa.',
    points: [
      'Operator manusia sendiri yang hidupkan, laras, dan matikan motor menggunakan suis, butang atau pengawal gelendong.',
      'Aliran rajah nota: Talian bekalan → Panel bekalan → Kawalan utama → Motor pemutar berlilit → Pengawal gelendong (kawalan manusia) → Perintang sekunder.',
    ],
    advantages: [
      'Mudah nak ubah atau laras serta-merta ikut keadaan kerja sebenar.',
      'Fleksibel untuk kerja ringkas yang jarang digunakan.',
    ],
    limitations: [
      'Senang berlaku kesilapan manusia dan operator kena jaga setiap masa.',
      'Tidak sesuai kalau ada banyak motor dan lambat nak tukar kawalan.',
    ],
    examples: ['Pengawal gelendong (drum controller) dengan perintang', 'Suis hidup/henti manual biasa'],
    diagramUrl: '/assets/pdf-images/topik2/t2_kawalan_manual.jpg',
    diagramCaption: 'Rajah Blok Kawalan Manual (Pengawalan Gelendong & Kawalan Insani)',
  },
  {
    id: 'separa-automatik',
    number: '02',
    title: 'Kawalan Separa Automatik',
    pageRef: 'Halaman 17',
    humanRole: 'Tekan Butang Sekali → Litar Jalan Sendiri',
    summary: 'Paling banyak digunakan sekarang! Manusia cuma tekan punat tekan sekali untuk mula/henti, selebihnya penyentuh magnet dan pelindung yang jaga.',
    points: [
      'Guna punat tekan (push button) — Punat Hidup, Punat Henti, Punat Jog, atau punat kawalan jauh.',
      'Bila punat hidup ditekan, gegelung penyentuh magnet hidup lalu tarik kontak utama untuk alirkan elektrik ke motor.',
      'Motor berhenti bila tekan punat henti, fius putus, atau MCB/TOR terpelantik (trip).',
      'Hampir semua pemula motor di bengkel dan kilang guna cara ini.',
    ],
    advantages: [
      'Lebih selamat — ada perlindungan tanpa voltan dan beban lampau automatik.',
      'Boleh pasang punat tekan di tempat lain (kawalan jauh).',
    ],
    limitations: [
      'Masih perlu manusia tekan butang untuk hidupkan atau matikan motor.',
    ],
    examples: ['Pemula DOL (Direct-On-Line) dengan penyentuh magnet', 'Stesen punat tekan hidup/henti & jog'],
    diagramUrl: '/assets/pdf-images/topik2/t2_kawalan_separa.jpg',
    diagramCaption: 'Rajah Blok & Skematik Kawalan Separa Automatik (Pemula Magnet & Punat Tekan)',
  },
  {
    id: 'automatik',
    number: '03',
    title: 'Kawalan Automatik',
    pageRef: 'Halaman 18',
    humanRole: 'Jalan Sendiri 100% (Guna Pengesan)',
    summary: 'Tak perlu manusia tekan butang lagi — sistem guna pengesan (sensor) untuk hidup dan matikan motor sendiri mengikut paras air, suhu atau tekanan.',
    points: [
      'Hidup dan mati dikawal automatik oleh pengesan seperti pelampung (suis apung), termostat suhu, atau suis tekanan udara.',
      'Sangat sesuai untuk kerja jangka panjang yang berjalan 24 jam tanpa orang jaga.',
      'Dalam rajah nota: Suis apung disambung sebaris (siri) dengan gegelung penyentuh (C) dan beban lebih (b/l) untuk kawal pam air automatik.',
    ],
    advantages: [
      'Boleh berjalan lama tanpa perlu operator tunggu di tepi mesin.',
      'Tindak balas cepat dan tepat bila paras air, suhu atau tekanan berubah.',
    ],
    limitations: [
      'Perlukan alat pengesan tambahan dan perlu diservis secara berkala.',
    ],
    examples: [
      'Pam air tangki guna suis apung (float switch)',
      'Kawalan paras air empangan atau kawasan banjir',
      'Pemampat udara (air compressor) ikut tekanan angin',
    ],
    diagramUrl: '/assets/pdf-images/topik2/t2_kawalan_automatik.jpg',
    diagramCaption: 'Rajah Litar Kawalan Automatik Menggunakan Penyentuh Magnet & Suis Apung',
  },
];

export const T2_COMPONENTS: T2ControlComponent[] = [
  {
    id: 'punat-tekan',
    name: 'Punat Tekan Hidup / Henti',
    englishName: 'Push Button (Start / Stop)',
    category: 'Suis & Input',
    pageRef: 'Halaman 20 & 21',
    summary: 'Butang berspring yang kita tekan dengan jari untuk MULA (Hijau — NO) atau HENTI (Merah — NC) litar motor.',
    workingDetails: [
      'Punat Hidup (Hijau / NO): Macam loceng rumah — sebelum tekan, punca 1–2 TERBUKA (tiada elektrik). Bila ditekan, baru tertutup dan elektrik mengalir.',
      'Punat Henti (Merah / NC): Macam suis lampu peti sejuk — sebelum tekan, punca 3–4 TERTUTUP. Bila ditekan, ia terbuka dan matikan gegelung penyentuh.',
      'Juga ada butang kecemasan (Emergency Stop bentuk cendawan merah besar) untuk hentikan mesin segera bila bahaya.',
    ],
    terminals: [
      { code: '1 – 2 (Hijau)', meaning: 'Kontak NO (Asal Terbuka) — sambung elektrik bila ditekan' },
      { code: '3 – 4 (Merah)', meaning: 'Kontak NC (Asal Tertutup) — putus elektrik bila ditekan' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_punat_tekan_rajah.jpg',
    imageCaption: 'Rajah Keadaan Kontak NO & NC Sebelum dan Setelah Ditekan',
    secondaryImageUrl: '/assets/pdf-images/topik2/t2_punat_tekan_foto.jpg',
    secondaryImageCaption: 'Koleksi Pelbagai Jenis Punat Tekan Hidup / Henti Industri',
  },
  {
    id: 'penyentuh',
    name: 'Penyentuh / Sesentuh',
    englishName: 'Magnetic Contactor',
    category: 'Pensuisan & Geganti',
    pageRef: 'Halaman 22',
    summary: 'Suis kuasa besar yang bergerak guna magnet elektrik. Bila gegelung A1–A2 terima elektrik, magnet tarik sesentuh supaya motor hidup.',
    workingDetails: [
      'Gambar A (Tiada elektrik pada A1–A2): Sesentuh 13–14 TERBUKA (NO), manakala 21–22 TERTUTUP (NC).',
      'Gambar B (A1–A2 dapat elektrik): Magnet menarik teras ke bawah — terus terbalik! 13–14 jadi TERTUTUP dan 21–22 jadi TERBUKA.',
      'Ada 3 laluan kuasa utama (1L1–2T1, 3L2–4T2, 5L3–6T3) untuk bawa arus besar ke motor (cth: Schneider LC1D).',
    ],
    terminals: [
      { code: 'A1 – A2', meaning: 'Punca gegelung magnet penyentuh (beri elektrik di sini untuk tarik magnet)' },
      { code: '1L1–2T1, 3L2–4T2, 5L3–6T3', meaning: '3 laluan kuasa utama ke motor' },
      { code: '13 – 14', meaning: 'Sesentuh tambahan NO (guna sebagai Holding Contact supaya motor kekal jalan)' },
      { code: '21 – 22', meaning: 'Sesentuh tambahan NC (guna untuk lampu Henti atau kunci litar / Interlock)' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_penyentuh.jpg',
    imageCaption: 'Penyentuh Schneider LC1D & Rajah Mekanisme Gambar A / Gambar B',
  },
  {
    id: 'geganti',
    name: 'Geganti Kawalan',
    englishName: 'Control Relay',
    category: 'Pensuisan & Geganti',
    pageRef: 'Halaman 23',
    summary: 'Adik kecil kepada Penyentuh! Guna magnet elektrik yang sama, tapi untuk arus kecil seperti lampu pandu dan isyarat kawalan.',
    workingDetails: [
      'Bila gegelung (A1–A2) dapat elektrik, magnet menarik angker kecil di dalamnya.',
      'Sesentuh NC (1–2) akan terbuka, manakala sesentuh NO (1–4) akan tertutup.',
      'Dicucuk atas tapak soket (relay base) supaya senang dicabut dan diganti kalau rosak.',
    ],
    terminals: [
      { code: 'A1 – A2', meaning: 'Punca elektrik untuk gegelung geganti (Simbol K)' },
      { code: '1 (COM)', meaning: 'Punca sepunya (wayar masuk utama)' },
      { code: '1 – 2', meaning: 'Sesentuh NC (Asal Tertutup)' },
      { code: '1 – 4', meaning: 'Sesentuh NO (Asal Terbuka)' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_geganti.jpg',
    imageCaption: 'Geganti Kawalan (Relay), Tapak Soket & Rajah Dalaman Simbol K',
  },
  {
    id: 'tor',
    name: 'Geganti Beban Lampau (TOR)',
    englishName: 'Thermal Overload Relay',
    category: 'Perlindungan & Kawalan Laju',
    pageRef: 'Halaman 24',
    summary: 'Pelindung motor daripada panas melampau. Bila arus motor terlalu tinggi (beban berat), TOR akan "trip" dan hentikan motor.',
    workingDetails: [
      'Dipasang terus di bawah penyentuh magnet (2T1, 4T2, 6T3) secara sebaris sebelum wayar pergi ke motor.',
      'Ada tombol "Current Trip Setting" untuk laras nilai Ampere ikut plat nama motor.',
      'Ada butang TEST untuk uji trip, butang STOP, dan butang RESET (Manual / Auto) untuk hidupkan balik selepas trip.',
    ],
    terminals: [
      { code: '95 – 96 (NC)', meaning: 'Sesentuh kawalan NC — TERBUKA bila trip untuk matikan gegelung penyentuh' },
      { code: '97 – 98 (NO)', meaning: 'Sesentuh isyarat NO — TERTUTUP bila trip untuk nyalakan lampu amaran merah/kuning' },
      { code: '2T1, 4T2, 6T3', meaning: 'Terminal kuasa utama terus ke motor' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_tor.jpg',
    imageCaption: 'TOR TeSys LRD & Rajah Bahagian Berlabel Siemens 3RU',
  },
  {
    id: 'pemasa',
    name: 'Pemasa (Timer)',
    englishName: 'Time Delay Relay',
    category: 'Pensuisan & Geganti',
    pageRef: 'Halaman 25',
    summary: 'Jam pengira masa automatik! Kita laras berapa saat (cth: 5 saat), cukup masa ia terus tukar sesentuh NO/NC secara automatik.',
    workingDetails: [
      'Gegelung pemasa 8-pin terima elektrik melalui pin 2 dan pin 7 (contoh: Autonics AT8N atau Omron H3Y).',
      'Lepas masa yang kita dail tamat, sesentuh 1–3/4 dan 8–5/6 terus bertukar keadaan.',
      'Sangat berguna dalam litar Star-Delta atau bila nak hidupkan Motor 1 dulu, lepas 5 saat baru Motor 2 hidup.',
    ],
    terminals: [
      { code: 'Pin 2 & 7', meaning: 'Punca bekalan elektrik untuk hidupkan pemasa (Source)' },
      { code: 'Pin 1 (COM) → 4 (NC) / 3 (NO)', meaning: 'Set sesentuh masa pertama' },
      { code: 'Pin 8 (COM) → 5 (NC) / 6 (NO)', meaning: 'Set sesentuh masa kedua' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_pemasa.jpg',
    imageCaption: 'Pelbagai Pemasa (Omron H3Y/H3YN, Autonics AT8N) & Simbol 8-Pin Timer',
  },
  {
    id: 'inverter',
    name: 'Penyongsang (Inverter)',
    englishName: 'Variable Frequency Drive / VFD',
    category: 'Perlindungan & Kawalan Laju',
    pageRef: 'Halaman 26',
    summary: 'Macam "pengawal kipas moden" untuk motor AC — pusing tombol untuk lajukan atau perlahankan motor dengan lancar.',
    workingDetails: [
      'Terima elektrik biasa dari dinding (frekuensi tetap 50 Hz).',
      'Inverter ubah frekuensi dan voltan keluarannya jadi boleh laras (Variable Supply).',
      'Hasilnya: kelajuan motor AC boleh dilaras ikut suka (perlahan, sederhana atau laju) dengan jimat elektrik.',
    ],
    terminals: [
      { code: 'Masukan (50 Hz)', meaning: 'Bekalan elektrik AU tetap dari sumber utama' },
      { code: 'Keluaran (Variable)', meaning: 'Voltan & frekuensi boleh laras dihantar ke Motor AC' },
      { code: 'Panel RUN / STOP / Dial', meaning: 'Butang mula, henti dan tombol laras kelajuan' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_inverter.jpg',
    imageCaption: 'Penyongsang (Inverter) & Rajah Aliran 50 Hz Tetap → Kelajuan Boleh Ubah',
  },
  {
    id: 'suis-had',
    name: 'Suis Had',
    englishName: 'Limit Switch',
    category: 'Pengesan & Automasi',
    pageRef: 'Halaman 27',
    summary: 'Suis pengesan "langgar" — bila pintu pagar atau mesin bergerak sampai hujung dan langgar tuil suis ini, motor terus berhenti.',
    workingDetails: [
      'Ditekan secara fizikal oleh objek bergerak melalui tuil (lever), roda penggelek (roller), atau pin penolak.',
      'Ada 3 kaki punca biasa: COM (masuk), NC (asal tutup), dan NO (asal buka).',
      'Banyak dipasang pada pintu pagar automatik, lif, mesin CNC, dan tali sawat penghantar (conveyor).',
    ],
    terminals: [
      { code: 'COM', meaning: 'Punca sepunya (wayar masuk)' },
      { code: 'NC', meaning: 'Bersambung bila suis TIDAK dilanggar' },
      { code: 'NO', meaning: 'Bersambung bila tuil/roda suis dilanggar' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_suis_had.jpg',
    imageCaption: '3 Jenis Suis Had Mikro serta Rajah Konstruksi & Simbol Limit Switch',
  },
  {
    id: 'suis-kaki',
    name: 'Suis Kaki',
    englishName: 'Foot Switch / Pedal Switch',
    category: 'Suis & Input',
    pageRef: 'Halaman 28',
    summary: 'Suis pedal pijak macam pedal minyak kereta — pijak untuk hidupkan mesin supaya kedua-dua tangan bebas pegang bahan kerja.',
    workingDetails: [
      'Di dalamnya ada suis mikro COM, NO, dan NC yang dibalut sarung keras tahan pijak.',
      'Dalam rajah nota: Wayar fasa (P) dari MCB masuk ke COM, punca NO keluar terus ke motor 1 fasa.',
      'Biasa digunakan pada mesin jahit industri, mesin kimpalan titik, dan mesin tekan logam.',
    ],
    terminals: [
      { code: 'COM', meaning: 'Terima wayar fasa daripada MCB' },
      { code: 'NO', meaning: 'Hantar elektrik ke motor bila pedal dipijak' },
      { code: 'NC', meaning: 'Terputus bila pedal dipijak' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_suis_kaki.jpg',
    imageCaption: 'Pelbagai Suis Kaki Industri & Rajah Pendawaian Pedal Switch ke Motor 1 Fasa',
  },
  {
    id: 'suis-pilihan',
    name: 'Suis Pilihan',
    englishName: 'Selector Switch',
    category: 'Suis & Input',
    pageRef: 'Halaman 29',
    summary: 'Suis pulas 3 kedudukan (1 – 0 – 2) untuk pilih cara kerja mesin — contohnya pilih mod Manual, Mati (0), atau Automatik.',
    workingDetails: [
      'Kedudukan 0 (tengah) = MATI (OFF).',
      'Pulas ke 1 atau 2 = pilih satu daripada dua litar (contoh: Manual / Auto, atau Mara / Songsang) dan ia kekal di situ.',
      'Boleh tambah blok sesentuh di belakangnya ikut keperluan litar.',
    ],
    terminals: [
      { code: 'Kedudukan 0', meaning: 'Mati / Litar Terbuka (OFF)' },
      { code: 'Kedudukan 1 / 2', meaning: 'Pilih Mod 1 atau Mod 2 (cth: Manual / Automatik)' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_suis_pilihan.jpg',
    imageCaption: 'Pelbagai Jenis Suis Pilihan (Switch Selector 1 – 0 – 2)',
  },
  {
    id: 'suis-apung',
    name: 'Suis Apung',
    englishName: 'Float Switch',
    category: 'Pengesan & Automasi',
    pageRef: 'Halaman 30',
    summary: 'Pelampung pintar dalam tangki air — automatik hidupkan pam bila air kurang, dan matikan pam bila tangki sudah penuh.',
    workingDetails: [
      'Digantung dalam tangki air atas (dan tangki bawah) bersama pemberat kabel.',
      'Mengawal gegelung A1–A2 penyentuh magnet (melalui MCB) untuk hidup/matikan pam air tanpa campur tangan manusia.',
      'Bila air tangki atas susut (dan tangki bawah ada air), pam terus mengepam. Bila penuh, pam terus berhenti sendiri.',
    ],
    terminals: [
      { code: 'MCB (L / N)', meaning: 'Bekalan fasa & neutral dengan pelindung litar pintas' },
      { code: 'Gegelung A1 – A2', meaning: 'Dikawal secara sebaris oleh suis apung tangki atas & bawah' },
      { code: 'Keluaran Penyentuh', meaning: 'Sambung terus ke motor Pam Air (Water Pump)' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_suis_apung.jpg',
    imageCaption: 'Suis Apung & Rajah Pendawaian Kawalan Automatik Tangki Air + Pam',
  },
];

export const T2_STARTER_WALKTHROUGHS: T2StarterWalkthrough[] = [
  {
    id: 'dol-semi-auto',
    title: 'Turutan Litar Pemula Separa Automatik (DOL)',
    subtitle: 'Tengok langkah demi langkah macam mana punat tekan, penyentuh magnet & perlindungan tanpa voltan bekerja',
    pdfRef: 'Rujukan Nota: Halaman 5–8, 17 & 21–24',
    refImageUrl: '/assets/pdf-images/topik2/t2_kawalan_separa.jpg',
    refImageCaption: 'Rajah Kawalan Separa Automatik (Pemula Magnet, Punat Tekan & Beban Lebih)',
    steps: [
      {
        stepNumber: 1,
        title: 'Suis Pemencil & MCB Ditutup (Sedia)',
        description: 'Bekalan 240V sudah sampai ke pintu masuk penyentuh dan punat henti (NC), tetapi motor masih diam sebab punat hidup (NO) belum ditekan.',
        keyTakeaway: 'Pemencil & MCB mesti sentiasa berada di permulaan litar.',
        coilActive: false,
        motorRunning: false,
      },
      {
        stepNumber: 2,
        title: 'Tekan Punat Hidup (Hijau — NO)',
        description: 'Bila jari tekan punat hijau, elektrik mengalir melalui MCB → TOR (95–96) → Punat Henti (NC) → Punat Hidup → Gegelung Penyentuh (A1–A2).',
        keyTakeaway: 'Gegelung penyentuh terus jadi magnet!',
        coilActive: true,
        motorRunning: true,
      },
      {
        stepNumber: 3,
        title: 'Sesentuh Pemegang (13–14) "Pegang" Litar',
        description: 'Magnet penyentuh menutup laluan utama ke motor dan juga menutup sesentuh 13–14. Jadi bila jari dilepaskan dari butang hijau, elektrik tetap lalu melalui 13–14.',
        keyTakeaway: 'Motor terus berpusing lancar walaupun jari sudah lepas butang!',
        coilActive: true,
        motorRunning: true,
      },
      {
        stepNumber: 4,
        title: 'Tekan Henti ATAU Elektrik Blackout (Tanpa Voltan)',
        description: 'Bila punat merah ditekan atau elektrik terputus seketika, magnet hilang dan 13–14 terbuka balik. Bila elektrik datang semula, motor TIDAK hidup sendiri.',
        keyTakeaway: 'Selamatkan pekerja — mesti tekan punat hijau semula baru motor jalan.',
        coilActive: false,
        motorRunning: false,
      },
      {
        stepNumber: 5,
        title: 'Beban Terlalu Berat (TOR Trip)',
        description: 'Jika motor bekerja terlalu berat dan panas, TOR akan "trip" — membuka sesentuh 95–96 (matikan motor) dan menutup 97–98 (nyalakan lampu amaran).',
        keyTakeaway: 'Periksa punca kerosakan dulu, baru tekan butang RESET pada TOR.',
        coilActive: false,
        motorRunning: false,
        faultActive: true,
      },
    ],
  },
  {
    id: 'auto-float-pump',
    title: 'Turutan Litar Automatik (Suis Apung & Pam Air)',
    subtitle: 'Macam mana tangki air isi sendiri tanpa perlu manusia tekan suis',
    pdfRef: 'Rujukan Nota: Halaman 18 & 30',
    refImageUrl: '/assets/pdf-images/topik2/t2_suis_apung.jpg',
    refImageCaption: 'Rajah Pendawaian Automatik Suis Apung, Penyentuh & Pam Air',
    steps: [
      {
        stepNumber: 1,
        title: 'Air Tangki Atas Mula Kurang',
        description: 'Bila air digunakan sampai paras rendah, pelampung tangki atas jatuh ke bawah dan menutup suis di dalamnya.',
        keyTakeaway: 'Suis apung jadi "mata" automatik menggantikan tangan manusia.',
        coilActive: false,
        motorRunning: false,
      },
      {
        stepNumber: 2,
        title: 'Tangki Bawah Ada Air → Penyentuh Hidup',
        description: 'Selagi tangki bawah masih ada air, elektrik berjaya sampai ke gegelung A1–A2 penyentuh magnet.',
        keyTakeaway: 'Elakkan pam daripada berpusing kosong (dry-run) kalau tangki bawah kering.',
        coilActive: true,
        motorRunning: true,
      },
      {
        stepNumber: 3,
        title: 'Pam Air Mengepam Naik ke Tangki Atas',
        description: 'Sesentuh utama penyentuh tertutup lalu motor pam air berpusing mengepam air naik perlahan-lahan.',
        keyTakeaway: 'Sistem berjalan sendiri 24 jam tanpa perlu orang tunggu.',
        coilActive: true,
        motorRunning: true,
      },
      {
        stepNumber: 4,
        title: 'Tangki Penuh → Pam Berhenti Sendiri',
        description: 'Bila tangki sudah penuh, pelampung naik ke atas lalu membuka suis. Magnet penyentuh mati dan pam terus berhenti.',
        keyTakeaway: 'Air tak melimpah dan jimat bil elektrik!',
        coilActive: false,
        motorRunning: false,
      },
    ],
  },
];

export const T2_PRACTICAL_CHECKLIST = [
  {
    id: 'chk-1',
    step: '01',
    title: 'Pastikan Suis Utama OFF & MCB Betul',
    detail: 'Sebelum sentuh sebarang wayar di bengkel, pastikan suis pemencil OFF dan MCB/fius dipasang pada wayar Hidup.',
  },
  {
    id: 'chk-2',
    step: '02',
    title: 'Uji Punca NO & NC Guna Multimeter',
    detail: 'Guna mod "beep" (keterusan) pada multimeter untuk sahkan Punat Hidup (NO 1–2), Punat Henti (NC 3–4), Penyentuh (13–14 NO, 21–22 NC), dan TOR (95–96 NC).',
  },
  {
    id: 'chk-3',
    step: '03',
    title: 'Sambung Litar Kawalan & Sesentuh Pemegang (13–14)',
    detail: 'Sambung TOR (95–96) dan Punat Henti (NC) secara SEBARIS (siri). Sambung 13–14 (NO) secara SELARI dengan Punat Hidup.',
  },
  {
    id: 'chk-4',
    step: '04',
    title: 'Laras Tombol TOR & Semak Arah Pusingan',
    detail: 'Laras tombol Ampere TOR ikut nilai FLA pada plat nama motor. Kalau nak terbalikkan arah pusingan, tukar SATU belitan sahaja.',
  },
  {
    id: 'chk-5',
    step: '05',
    title: 'Uji Tanpa Beban, Uji Butang TEST TOR & Uji Blackout',
    detail: 'Hidupkan bekalan, tekan Hidup/Henti, tekan tuil TEST pada TOR (motor mesti mati), dan tutup/buka MCB untuk sahkan motor TIDAK hidup sendiri.',
  },
];

export const T2_MINDMAP: MindMapNode = {
  id: 't2-root',
  label: 'Topik 2: Pemasangan & Kawalan Motor',
  summary: 'Peta minda komprehensif SEE20132 Topik 2 merangkumi konsep asas perlindungan, 5 fungsi kawalan, 3 jenis kawalan, 10 komponen & simbol, serta persediaan amali litar pemula.',
  points: [
    '5 Hasil Pembelajaran: 2.1 hingga 2.5 (termasuk amali litar pemula).',
    '4 Perlindungan Wajib: Pemencilan, Litar Pintas, Beban Lampau & Tanpa Voltan.',
    '3 Jenis Kawalan: Manual, Separa Automatik & Automatik.',
  ],
  page: 2,
  colorIndex: 0,
  moduleTarget: 't2-konsep',
  children: [
    {
      id: 't2-mm-1',
      label: '2.1 Konsep Asas & Perlindungan',
      summary: 'Akta dan peraturan elektrik berkaitan 4 konsep asas keselamatan litar pemula motor.',
      points: [
        'Pemencilan (Isolation): suis utama berangkai + fius pada permulaan litar.',
        'Litar Pintas: fius atau MCB pada wayar hidup.',
        'Beban Lampau: pelindung arus dipasang siri bersama geganti.',
        'Tanpa Voltan: elak motor hidup sendiri selepas bekalan pulih.',
      ],
      page: 4,
      colorIndex: 0,
      moduleTarget: 't2-konsep',
      children: [
        {
          id: 't2-mm-1a',
          label: 'Pemencilan & Litar Pintas',
          summary: 'Mengasingkan litar semasa pembaikan dan memutuskan arus litar pintas dengan fius/MCB.',
          points: ['Suis utama logam berangkai dengan fius setiap fasa (Hal. 5).', 'Wayar hidup wajib ada fius atau MCB (Hal. 6).'],
          page: 5,
          colorIndex: 0,
          moduleTarget: 't2-konsep',
          children: [],
        },
        {
          id: 't2-mm-1b',
          label: 'Beban Lampau & Tanpa Voltan',
          summary: 'Melindungi belitan motor daripada arus berlebihan dan melindungi pekerja daripada penghidupan automatik tidak sengaja.',
          points: ['Pelindung beban lampau dipasang siri dengan bekalan ke motor (Hal. 7).', 'Suis tanpa voltan memutuskan litar bila bekalan terganggu (Hal. 8).'],
          page: 7,
          colorIndex: 0,
          moduleTarget: 't2-konsep',
          children: [],
        },
      ],
    },
    {
      id: 't2-mm-2',
      label: '5 Fungsi Kawalan Motor',
      summary: 'Lima tujuan utama sistem kawalan motor dalam pemasangan elektrik dan industri.',
      points: [
        'Hidup-henti (cth: DOL).',
        'Mempercepatkan (cth: Star-Delta).',
        'Kawalan kelajuan (cth: Inverter).',
        'Gerakan mara-songsang & Pembrekan (cth: kren).',
      ],
      page: 9,
      colorIndex: 1,
      moduleTarget: 't2-konsep',
      children: [
        {
          id: 't2-mm-2a',
          label: 'Hidup-Henti, Pecutan & Kelajuan',
          summary: 'Mengawal mula/henti (DOL), fasa pecutan (Star-Delta), dan kelajuan operasi motor.',
          points: ['Hidup-henti: motor 1 fasa atau 3 fasa (Hal. 10).', 'Mempercepatkan: Star-Delta (Hal. 11).', 'Kawalan kelajuan mengikut keperluan penggunaan (Hal. 12).'],
          page: 10,
          colorIndex: 1,
          moduleTarget: 't2-konsep',
          children: [],
        },
        {
          id: 't2-mm-2b',
          label: 'Mara-Songsang & Pembrekan',
          summary: 'Menukar arah putaran piawai CW dan memberhentikan beban berat seperti kren.',
          points: ['Terbalikkan belitan medan/angker tetapi BUKAN kedua-duanya (Hal. 13).', 'Pembrekan guna daya kilas bertentangan, penting untuk kren (Hal. 14).'],
          page: 13,
          colorIndex: 1,
          moduleTarget: 't2-konsep',
          children: [],
        },
      ],
    },
    {
      id: 't2-mm-3',
      label: '2.2 Jenis Kawalan Motor',
      summary: 'Perbandingan tiga kategori sistem kawalan berdasarkan tahap campur tangan manusia.',
      points: [
        'Manual: 100% dikawal operator manusia.',
        'Separa Automatik: suis tekan + penyentuh magnet (paling banyak digunakan).',
        'Automatik: dikawal alat pengesan (suis apung, termostat, tekanan).',
      ],
      page: 15,
      colorIndex: 2,
      moduleTarget: 't2-jenis-sim',
      children: [
        {
          id: 't2-mm-3a',
          label: 'Manual & Separa Automatik',
          summary: 'Manual fleksibel tetapi berisiko kesilapan manusia; Separa Automatik menggunakan push button & penyentuh magnet.',
          points: ['Manual guna pengawalan gelendong & perintang sekunder (Hal. 16).', 'Separa automatik berhenti bila punat dimatikan atau fius/MCB terpelantik (Hal. 17).'],
          page: 16,
          colorIndex: 2,
          moduleTarget: 't2-jenis-sim',
          children: [],
        },
        {
          id: 't2-mm-3b',
          label: 'Kawalan Automatik',
          summary: 'Bekerja sendiri untuk tugas jangka panjang menggunakan alat pengesan.',
          points: ['Contoh: pam air dengan suis apung (float switch) dalam tangki air.', 'Kawalan paras air empangan/banjir & tekanan pemampat (Hal. 18).'],
          page: 18,
          colorIndex: 2,
          moduleTarget: 't2-jenis-sim',
          children: [],
        },
      ],
    },
    {
      id: 't2-mm-4',
      label: '2.3 Komponen & Simbol (10 Jenis)',
      summary: 'Peranti kawalan fizikal, fungsi, serta terminal NO/NC yang digunakan dalam panel kawalan.',
      points: [
        'Input: Punat Tekan, Suis Kaki, Suis Pilihan.',
        'Pensuisan: Penyentuh (Contactor), Geganti (Relay), Pemasa (Timer).',
        'Perlindungan/Laju/Pengesan: TOR, Inverter, Suis Had, Suis Apung.',
      ],
      page: 19,
      colorIndex: 3,
      moduleTarget: 't2-komponen',
      children: [
        {
          id: 't2-mm-4a',
          label: 'Punat Tekan, Penyentuh & Geganti',
          summary: 'Komponen teras litar kawalan DOL dengan sesentuh NO/NC dan gegelung A1-A2.',
          points: ['Punat Hidup = NO (1-2), Punat Henti = NC (3-4).', 'Penyentuh: A1-A2, 13-14 NO, 21-22 NC (Hal. 22).'],
          page: 20,
          colorIndex: 3,
          moduleTarget: 't2-komponen',
          children: [],
        },
        {
          id: 't2-mm-4b',
          label: 'TOR, Pemasa & Inverter',
          summary: 'Perlindungan terma (95-96 NC), kawalan masa (pin 2-7), dan kawalan frekuensi kelajuan.',
          points: ['TOR ada Current Trip Setting, TEST Lever & Reset (Hal. 24).', 'Inverter tukar 50Hz tetap kepada bekalan boleh ubah (Hal. 26).'],
          page: 24,
          colorIndex: 3,
          moduleTarget: 't2-komponen',
          children: [],
        },
        {
          id: 't2-mm-4c',
          label: 'Suis Had, Kaki, Pilihan & Apung',
          summary: 'Suis pengesan fizikal, suis bebas tangan, pemilih mod 1-0-2, dan pelampung tangki air.',
          points: ['Suis Had & Suis Kaki guna punca COM, NO, NC (Hal. 27–28).', 'Suis Apung kawal gegelung penyentuh pam air secara automatik (Hal. 30).'],
          page: 27,
          colorIndex: 3,
          moduleTarget: 't2-komponen',
          children: [],
        },
      ],
    },
    {
      id: 't2-mm-5',
      label: '2.4 & 2.5 Litar Pemula & Amali',
      summary: 'Pemasangan, pengujian keterusan NO/NC, ujian tanpa voltan dan ujian trip TOR secara amali.',
      points: [
        'Sahkan keselamatan pemencilan sebelum menyentuh pendawaian.',
        'Uji keterusan semua sesentuh kawalan sebelum bekalan dihidupkan.',
        'Pastikan litar pemegang terbuka apabila bekalan terputus.',
      ],
      page: 2,
      colorIndex: 4,
      moduleTarget: 't2-pemula',
      children: [],
    },
  ],
};

export const T2_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 201,
    topicTag: 'Konsep Pemencilan',
    question: 'Apakah tujuan utama suis pemencilan (isolation) dipasang pada setiap permulaan litar pemula motor?',
    options: [
      'Untuk meningkatkan kelajuan putaran motor melebihi paras biasa',
      'Untuk memutuskan dan mengasingkan litar motor sewaktu kerosakan, pembaikan atau tambahan litar',
      'Untuk menukarkan arus terus kepada arus ulang-alik',
      'Untuk mengawal paras air di dalam tangki secara automatik',
    ],
    correctIndex: 1,
    explanation: 'Nota halaman 5 menyatakan pemencilan ialah suis utama pada permulaan litar pemula motor untuk memutuskan dan mengasingkan litar sewaktu kerosakan, pembaikan atau tambahan litar.',
  },
  {
    id: 202,
    topicTag: 'Litar Pintas',
    question: 'Peranti apakah yang mesti dipasang pada wayar hidup ke pemula motor untuk memutuskan litar jika berlaku lebihan arus akibat litar pintas?',
    options: [
      'Suis apung atau termostat',
      'Fius atau MCB',
      'Pemasa (Timer) 8-pin',
      'Suis kaki (Foot Switch)',
    ],
    correctIndex: 1,
    explanation: 'Menurut nota halaman 6, wayar hidup yang disambung ke pemula motor mesti ada fius atau MCB untuk memutuskan litar apabila berlaku lebihan arus akibat litar pintas.',
  },
  {
    id: 203,
    topicTag: 'Beban Lampau',
    question: 'Bagaimanakah peranti pelindung arus beban lampau (TOR) biasanya disambungkan dengan bekalan ke motor?',
    options: [
      'Secara selari dengan lampu pandu sahaja',
      'Secara siri dengan bekalan ke motor bersama-sama dengan gegantinya',
      'Disambung terus ke punca bumi (Earth)',
      'Hanya digunakan ketika motor dimatikan',
    ],
    correctIndex: 1,
    explanation: 'Nota halaman 7 menerangkan pelindung arus beban lampau biasanya dipasang secara siri dengan bekalan ke motor bersama-sama dengan gegantinya.',
  },
  {
    id: 204,
    topicTag: 'Tanpa Voltan',
    question: 'Mengapakah perlindungan tanpa voltan amat penting dalam litar kawalan motor industri?',
    options: [
      'Supaya motor hidup sendiri dengan cepat sebaik sahaja bekalan pulih',
      'Untuk mengelakkan motor daripada dihidupkan semula secara automatik selepas gangguan bekalan kuasa pulih',
      'Untuk menaikkan voltan bekalan dari 240V ke 415V',
      'Untuk menggantikan fungsi galas bebola pada aci motor',
    ],
    correctIndex: 1,
    explanation: 'Nota halaman 6 & 8 menegaskan suis tanpa voltan memutuskan litar apabila berlaku gangguan bekalan supaya motor tidak hidup sendiri selepas bekalan pulih kecuali setelah menekan punat tekan hidup.',
  },
  {
    id: 205,
    topicTag: 'Fungsi Kawalan',
    question: 'Apakah arah putaran piawai bagi sesebuah motor elektrik, dan bagaimanakah arah putarannya boleh disongsangkan?',
    options: [
      'Lawan jam; tukar sambungan kedua-dua belitan medan dan angker serentak',
      'Ikut arah pusingan jam (CW); menterbalikkan sambungan belitan medan/angker tetapi BUKAN kedua-duanya sekali',
      'Ikut arah jam; tambah fius yang lebih besar pada wayar neutral',
      'Arah putaran motor tidak boleh diubah selepas dikilangkan',
    ],
    correctIndex: 1,
    explanation: 'Nota halaman 13 menyatakan putaran piawai motor adalah mengikut arah pusingan jam, dan boleh diubah dengan menterbalikkan sambungan belitan medan/angker tetapi bukan kedua-duanya.',
  },
  {
    id: 206,
    topicTag: 'Fungsi Pembrekan',
    question: 'Dalam aplikasi manakah fungsi kawalan pembrekan (menahan motor dengan daya kilas bertentangan) amat diperlukan menurut nota?',
    options: [
      'Kipas meja kecil',
      'Jam elektrik dinding',
      'Kren atau sistem angker ketika mengangkut barang-barang',
      'Pengering rambut domestik',
    ],
    correctIndex: 2,
    explanation: 'Nota halaman 14 menyatakan pemberhentian melalui pembrekan amat perlu bagi kren atau sistem angker ketika mengangkut barang-barang.',
  },
  {
    id: 207,
    topicTag: 'Jenis Kawalan',
    question: 'Antara berikut, apakah kelemahan utama sistem Kawalan Manual?',
    options: [
      'Tidak boleh membuat penyesuaian segera semasa operasi',
      'Risiko kesilapan manusia dan memerlukan pengawasan berterusan oleh operator',
      'Menggunakan terlalu banyak pelampung dan termostat',
      'Hanya boleh berfungsi pada motor 3 fasa sahaja',
    ],
    correctIndex: 1,
    explanation: 'Nota halaman 16 menerangkan kelemahan utama kawalan manual ialah risiko kesilapan manusia, perlu pengawasan berterusan, tidak sesuai untuk banyak litar dan mengambil masa lama untuk perubahan kawalan.',
  },
  {
    id: 208,
    topicTag: 'Separa Automatik',
    question: 'Apakah kaedah kawalan motor yang paling banyak digunakan oleh kebanyakan pemula motor hari ini?',
    options: [
      'Kawalan Manual dengan pengawalan gelendong',
      'Kawalan Separa Automatik (menggunakan suis tekan & penyentuh magnet)',
      'Kawalan tanpa sebarang fius atau pemencil',
      'Kawalan mekanikal tali sawat sahaja',
    ],
    correctIndex: 1,
    explanation: 'Nota halaman 17 menyatakan kebanyakan pemula motor hari ini menggunakan kaedah kawalan separa automatik seperti suis tekan bersama penyentuh magnet.',
  },
  {
    id: 209,
    topicTag: 'Kawalan Automatik',
    question: 'Apakah contoh komponen pengesan yang digunakan dalam kawalan automatik pam air tangki menurut halaman 18 & 30?',
    options: [
      'Suis Kaki (Foot Switch)',
      'Suis Apung / Pelampung (Float Switch)',
      'Punat Tekan Jog',
      'Perintang Sekunder',
    ],
    correctIndex: 1,
    explanation: 'Nota halaman 18 dan 30 menunjukkan kawalan automatik pam air menggunakan suis apung / pelampung (float switch) yang mengawal gegelung penyentuh magnet.',
  },
  {
    id: 210,
    topicTag: 'Punat Tekan NO/NC',
    question: 'Apakah keadaan kontak bagi Punat Tekan Hidup (Hijau — Kontak NO) SEBELUM dan SETELAH ditekan?',
    options: [
      'Tertutup sebelum ditekan, terbuka setelah ditekan',
      'Terbuka (NO) sebelum ditekan, tertutup (NC) setelah ditekan',
      'Sentiasa terbuka walaupun ditekan',
      'Sentiasa tertutup sepanjang masa',
    ],
    correctIndex: 1,
    explanation: 'Merujuk rajah halaman 21, punat tekan hijau mempunyai kontak NO (terbuka) sebelum ditekan dan berubah menjadi tertutup setelah ditekan.',
  },
  {
    id: 211,
    topicTag: 'Penyentuh (Contactor)',
    question: 'Berdasarkan rajah Penyentuh Magnet halaman 22, apakah yang berlaku kepada sesentuh 13-14 dan 21-22 apabila gegelung A1-A2 bertenaga?',
    options: [
      '13-14 kekal terbuka dan 21-22 kekal tertutup',
      '13-14 tertutup manakala 21-22 terbuka',
      'Kedua-dua 13-14 dan 21-22 terputus terus',
      'Punca A1 dan A2 akan menghasilkan voltan 415V',
    ],
    correctIndex: 1,
    explanation: 'Rajah Gambar A dan Gambar B pada halaman 22 menunjukkan apabila saklar menghidupkan gegelung A1-A2, sesentuh NO (13-14) tertutup dan sesentuh NC (21-22) terbuka.',
  },
  {
    id: 212,
    topicTag: 'Inverter',
    question: 'Bagaimanakah Penyongsang (Inverter) mengawal kelajuan motor AC seperti ditunjukkan pada rajah halaman 26?',
    options: [
      'Menukarkan bekalan masuk tetap 50 Hz kepada bekalan boleh ubah (Variable Supply) untuk keluaran kelajuan boleh ubah',
      'Memutuskan wayar neutral secara rawak',
      'Menambah pemberat mekanikal pada aci motor',
      'Mengurangkan bilangan kutub fizikal pada stator secara manual',
    ],
    correctIndex: 0,
    explanation: 'Rajah aliran pada halaman 26 menunjukkan: 50 Hz Fixed Incoming Supply → Inverter → Variable Supply → Motor AC (Variable Speed Output).',
  },
];

export const T2_MATCHING_SETS: MatchingSet[] = [
  {
    id: 't2-match-1',
    title: 'Set 1: 4 Konsep Perlindungan Kawalan Motor',
    description: 'Padankan setiap konsep asas kawalan motor (kiri) dengan peranan keselamatannya yang tepat (kanan).',
    pairs: [
      {
        id: 't2p1-1',
        left: 'Pemencilan (Isolation)',
        right: 'Suis utama berangkai untuk mengasingkan litar motor semasa kerosakan, pembaikan atau tambahan litar.',
        pageRef: 'Hal. 5',
      },
      {
        id: 't2p1-2',
        left: 'Perlindungan Litar Pintas',
        right: 'Menggunakan fius atau MCB pada wayar hidup bagi memutuskan litar apabila berlaku lebihan arus litar pintas.',
        pageRef: 'Hal. 6',
      },
      {
        id: 't2p1-3',
        left: 'Perlindungan Beban Lampau',
        right: 'Dipasang siri bersama geganti untuk menghalang arus melebihi kemampuan motor akibat pertambahan beban.',
        pageRef: 'Hal. 7',
      },
      {
        id: 't2p1-4',
        left: 'Perlindungan Tanpa Voltan',
        right: 'Memutuskan litar semasa gangguan bekalan supaya motor tidak hidup sendiri secara automatik apabila bekalan pulih.',
        pageRef: 'Hal. 8',
      },
    ],
  },
  {
    id: 't2-match-2',
    title: 'Set 2: Fungsi & Jenis Kawalan Motor',
    description: 'Padankan fungsi atau jenis kawalan motor (kiri) dengan contoh litar atau ciri yang sepadan (kanan).',
    pairs: [
      {
        id: 't2p2-1',
        left: 'Fungsi Hidup-Henti',
        right: 'Menghidupkan dan menghentikan motor 1 fasa atau 3 fasa, contohnya penghidup terus pada talian (DOL).',
        pageRef: 'Hal. 10',
      },
      {
        id: 't2p2-2',
        left: 'Fungsi Mempercepatkan',
        right: 'Mempercepatkan atau melambatkan motor elektrik, contohnya litar penghidup Star-Delta.',
        pageRef: 'Hal. 11',
      },
      {
        id: 't2p2-3',
        left: 'Fungsi Pembrekan',
        right: 'Menahan motor dengan daya kilas bertentangan; amat perlu bagi kren atau sistem angker.',
        pageRef: 'Hal. 14',
      },
      {
        id: 't2p2-4',
        left: 'Kawalan Separa Automatik',
        right: 'Menggunakan suis tekan (push button) dan gegelung penyentuh magnet; paling meluas pada pemula motor masa kini.',
        pageRef: 'Hal. 17',
      },
      {
        id: 't2p2-5',
        left: 'Kawalan Automatik',
        right: 'Tidak perlu campur tangan manusia; dikawal alat pengesan seperti suis apung, termostat atau tekanan udara.',
        pageRef: 'Hal. 18',
      },
    ],
  },
  {
    id: 't2-match-3',
    title: 'Set 3: Komponen Kawalan & Ciri Terminal',
    description: 'Padankan komponen kawalan motor (kiri) dengan simbol, terminal atau fungsinya dalam nota (kanan).',
    pairs: [
      {
        id: 't2p3-1',
        left: 'Penyentuh (Contactor)',
        right: 'Mempunyai gegelung A1-A2, sesentuh utama 1L1-6T3, serta sesentuh tambahan 13-14 (NO) & 21-22 (NC).',
        pageRef: 'Hal. 22',
      },
      {
        id: 't2p3-2',
        left: 'Geganti Beban Lampau (TOR)',
        right: 'Dilengkapi Current Trip Setting, Trip Indicator & TEST Lever, serta sesentuh 95-96 (NC) & 97-98 (NO).',
        pageRef: 'Hal. 24',
      },
      {
        id: 't2p3-3',
        left: 'Pemasa (Timer 8-Pin)',
        right: 'Punca gegelung pada pin 2 dan 7 untuk kawalan kelewatan masa pada sesentuh 1-3-4 dan 8-5-6.',
        pageRef: 'Hal. 25',
      },
      {
        id: 't2p3-4',
        left: 'Penyongsang (Inverter)',
        right: 'Menukar bekalan masuk tetap 50 Hz kepada bekalan boleh ubah bagi kawalan kelajuan motor AC.',
        pageRef: 'Hal. 26',
      },
      {
        id: 't2p3-5',
        left: 'Suis Had (Limit Switch)',
        right: 'Suis sentuhan mekanikal (tuil/penggelek) bertanda terminal COM, NO dan NC.',
        pageRef: 'Hal. 27',
      },
    ],
  },
];
