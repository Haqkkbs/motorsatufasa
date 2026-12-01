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
    summary: 'Suis utama pada permulaan litar pemula motor untuk memutuskan dan mengasingkan litar dengan selamat.',
    points: [
      'Dipasang pada setiap permulaan litar pemula motor bagi memutuskan dan mengasingkan litar motor sewaktu kerosakan, pembaikan atau tambahan litar.',
      'Biasanya berangkai (linked) dan diperbuat daripada logam.',
      'Di dalamnya terdapat fius-fius pada setiap fasa untuk perlindungan daripada litar pintas.',
    ],
    keyDevice: 'Suis Pemencil Utama / Suis Fius Berangkai',
    accentColor: 'indigo',
  },
  {
    id: 'litar-pintas',
    title: 'Perlindungan Litar Pintas',
    englishName: 'Short-Circuit Protection',
    pageRef: 'Halaman 6',
    summary: 'Memutuskan litar serta-merta apabila berlaku lebihan arus mendadak akibat litar pintas.',
    points: [
      'Wayar hidup yang disambung ke pemula motor mesti mempunyai fius atau MCB untuk memutuskan litar jika berlaku lebihan arus disebabkan litar pintas.',
      'Jika motor boleh dihidupkan semula tanpa menekan punat selepas berlaku kegagalan bekalan, ia membahayakan pengguna terutama pekerja yang sedang membaikinya.',
      'Oleh itu, perlindungan tanpa voltan atau voltan rendah turut dipasangkan pada setiap pemula supaya motor tidak hidup sendiri selepas bekalan pulih kecuali setelah menekan punat tekan hidup.',
    ],
    keyDevice: 'Fius / Pemutus Litar Miniatur (MCB)',
    accentColor: 'rose',
  },
  {
    id: 'beban-lampau',
    title: 'Perlindungan Arus Beban Lampau',
    englishName: 'Overload Protection',
    pageRef: 'Halaman 7',
    summary: 'Menghalang arus melebihi had keupayaan motor apabila beban bertambah atau arus bekalan berubah.',
    points: [
      'Penghidup motor mesti mempunyai pelindung arus beban lampau untuk menghalang arus melebihi kemampuan motor akibat pertambahan beban atau perubahan arus bekalan.',
      'Peranti ini biasanya dipasang secara siri dengan bekalan ke motor bersama-sama dengan gegantinya.',
      'Mengelakkan belitan motor daripada terlalu panas dan terbakar semasa kendalian berterusan.',
    ],
    keyDevice: 'Geganti Beban Lampau Terma (TOR)',
    accentColor: 'amber',
  },
  {
    id: 'tanpa-voltan',
    title: 'Perlindungan Tanpa Voltan',
    englishName: 'No-Volt / Under-Voltage Protection',
    pageRef: 'Halaman 8',
    summary: 'Mengelakkan motor daripada hidup semula secara automatik selepas gangguan bekalan kuasa pulih.',
    points: [
      'Suis tanpa voltan memutuskan litar apabila berlaku gangguan bekalan kuasa atau apabila suis utama dimatikan.',
      'Mengelakkan motor daripada dihidupkan semula secara automatik selepas gangguan bekalan kuasa dipulihkan (pengguna mesti menekan punat hidup semula).',
      'Dalam industri, digunakan sebagai langkah keselamatan tambahan untuk melindungi pekerja dan peralatan daripada kerosakan akibat arus yang tidak terkawal.',
    ],
    keyDevice: 'Gegelung Penyentuh Magnet & Litar Pemegang (Holding Contact)',
    accentColor: 'teal',
  },
];

export const T2_CONTROL_FUNCTIONS: T2ControlFunction[] = [
  {
    id: 'hidup-henti',
    title: 'Hidup-Henti',
    pageRef: 'Hal. 10',
    description: 'Menghidupkan dan menghentikan sesebuah motor elektrik sama ada 1 fasa atau 3 fasa dengan selamat.',
    example: 'Litar kawalan penghidup terus pada talian (DOL).',
  },
  {
    id: 'mempercepatkan',
    title: 'Mempercepatkan',
    pageRef: 'Hal. 11',
    description: 'Mempercepatkan atau melambatkan sesebuah motor elektrik semasa fasa permulaan atau kendalian.',
    example: 'Litar penghidup Star-Delta.',
  },
  {
    id: 'kawalan-kelajuan',
    title: 'Kawalan Kelajuan',
    pageRef: 'Hal. 12',
    description: 'Berbeza-beza mengikut jenis motor — kelajuan yang dikehendaki mungkin melebihi paras kelajuan biasa motor atau sebaliknya, bergantung kepada kehendak penggunaannya.',
    example: 'Penggunaan Penyongsang (Inverter) untuk output kelajuan boleh ubah.',
  },
  {
    id: 'mara-songsang',
    title: 'Gerakan Mara-Songsang',
    pageRef: 'Hal. 13',
    description: 'Putaran piawai motor adalah mengikut arah pusingan jam (CW). Arah putaran boleh diubah dengan menterbalikkan sambungan belitan medan/angker tetapi BUKAN kedua-duanya sekali.',
    example: 'Litar penghidup Mara-Songsang (Forward-Reverse).',
  },
  {
    id: 'pembrekan',
    title: 'Pembrekan (Pembalikan)',
    pageRef: 'Hal. 9 & 14',
    description: 'Motor ditahan oleh daya kilas yang bertentangan dan seterusnya berhenti dengan cepat serta terkawal.',
    example: 'Amat perlu bagi kren atau sistem angker ketika mengangkut barang-barang.',
  },
];

export const T2_GLOSSARY = [
  {
    term: 'NO (Normally Open)',
    definition: 'Sesentuh lazim terbuka — dalam keadaan asal tidak menyambungkan litar, hanya tertutup (mengalir arus) apabila ditekan atau gegelung bertenaga. Contoh: Punat Tekan Hidup (Hijau), terminal 13-14 Penyentuh.',
  },
  {
    term: 'NC (Normally Closed)',
    definition: 'Sesentuh lazim tertutup — dalam keadaan asal menyambungkan litar, dan terbuka (memutuskan arus) apabila ditekan atau gegelung bertenaga/terpelantik. Contoh: Punat Tekan Henti (Merah), terminal 95-96 TOR.',
  },
  {
    term: 'Penyentuh Magnet (Contactor)',
    definition: 'Suis kendalian elektromagnet (gegelung A1-A2) yang menutup sesentuh utama kuasa (1L1-2T1, 3L2-4T2, 5L3-6T3) serta sesentuh tambahan NO/NC apabila bertenaga.',
  },
  {
    term: 'TOR (Thermal Overload Relay)',
    definition: 'Geganti beban lampau terma yang dipasang bersiri dengan motor untuk memutuskan litar kawalan (sesentuh NC 95-96 terbuka) apabila arus melebihi tetapan arus terpelantik.',
  },
  {
    term: 'Terpelantik (Tripped)',
    definition: 'Keadaan pemutus litar (MCB) atau geganti beban lampau (TOR) memutuskan litar secara automatik disebabkan kerosakan litar pintas atau lebihan beban.',
  },
  {
    term: 'Suis Apung (Float Switch)',
    definition: 'Alat pengesan paras air mekanikal yang membuka atau menutup litar kawalan pam air secara automatik mengikut kenaikan atau penurunan paras air dalam tangki.',
  },
];

export const T2_CONTROL_TYPES: T2ControlType[] = [
  {
    id: 'manual',
    number: '01',
    title: 'Kawalan Manual',
    pageRef: 'Halaman 16',
    humanRole: '100% Operator Manusia',
    summary: 'Operator manusia bertanggungjawab sepenuhnya mengawal operasi motor elektrik menggunakan suis, butang tekan, atau alat kawalan gelendong.',
    points: [
      'Operator manusia mengendalikan semua langkah penghidupan, pelarasan dan pemberhentian secara langsung.',
      'Rajah blok nota: Talian bekalan → Panel bekalan → Kawalan utama → Motor pemutar berlilit → Pengawalan gelendong (kawalan insani) → Perintang sekunder.',
    ],
    advantages: [
      'Fleksibiliti tinggi untuk kendalian ad-hoc.',
      'Keupayaan membuat penyesuaian segera berdasarkan keadaan operasi sebenar.',
    ],
    limitations: [
      'Risiko kesilapan manusia dan memerlukan pengawasan berterusan oleh operator.',
      'Memerlukan pemerhatian khusus, tidak sesuai bagi banyak litar, dan mengambil masa lama untuk menukar kawalan.',
    ],
    examples: ['Pengawalan gelendong (drum controller) dengan perintang sekunder', 'Suis hidup/henti manual asas'],
    diagramUrl: '/assets/pdf-images/topik2/t2_kawalan_manual.jpg',
    diagramCaption: 'Rajah Blok Kawalan Manual (Pengawalan Gelendong & Kawalan Insani)',
  },
  {
    id: 'separa-automatik',
    number: '02',
    title: 'Kawalan Separa Automatik',
    pageRef: 'Halaman 17',
    humanRole: 'Campur Tangan Manusia + Kendalian Sendiri',
    summary: 'Sebahagian operasi memerlukan campur tangan manusia (tekan suis) dan sebahagian lagi berkendali sendiri melalui penyentuh magnet dan pelindung.',
    points: [
      'Menggunakan suis tekan (push button) — termasuk punat tekan hidup, punat tekan henti, punat tekan jog, atau punat tekan kawalan jauh.',
      'Apabila suis tekan dihidupkan, arus mengalir ke gegelung penyentuh magnet lalu menutup kontak utama bagi membolehkan arus mengalir ke motor.',
      'Motor berhenti apabila suis tekan henti dimatikan atau apabila berlaku gangguan bekalan kuasa seperti fius putus atau pemutus litar terpelantik (tripped).',
      'Kebanyakan pemula motor hari ini menggunakan kaedah kawalan separa automatik.',
    ],
    advantages: [
      'Selamat dengan perlindungan tanpa voltan dan beban lebih automatik.',
      'Boleh dikawal dari jauh menggunakan stesen punat tekan.',
    ],
    limitations: [
      'Masih memerlukan operator menekan punat tekan untuk memulakan atau menghentikan operasi.',
    ],
    examples: ['Penghidup DOL (Direct-On-Line) dengan penyentuh magnet', 'Litar kawalan punat tekan hidup/henti & jog'],
    diagramUrl: '/assets/pdf-images/topik2/t2_kawalan_separa.jpg',
    diagramCaption: 'Rajah Blok & Skematik Kawalan Separa Automatik (Pemula Magnet & Punat Tekan)',
  },
  {
    id: 'automatik',
    number: '03',
    title: 'Kawalan Automatik',
    pageRef: 'Halaman 18',
    humanRole: 'Tanpa Campur Tangan Manusia (Pengesan Automatik)',
    summary: 'Tidak memerlukan campur tangan manusia untuk memula atau memberhentikan motor — bekerja sendiri setelah dihidupkan berpandukan alat pengesan.',
    points: [
      'Proses penghidupan dan pemberhentian dikawal sepenuhnya oleh alat pengesan seperti termostat, tekanan udara, suhu air, atau aras air.',
      'Diperlukan apabila litar kawalan melibatkan pelbagai kawalan litar atau tugas jangka masa panjang dan berterusan.',
      'Dalam rajah nota: Suis apung disambung bersiri dengan gegelung penyentuh (C) dan sesentuh beban lebih (b/l) bagi mengawal motor secara automatik.',
    ],
    advantages: [
      'Beroperasi secara berterusan dalam jangka masa panjang tanpa pengawasan operator.',
      'Tindak balas pantas dan konsisten terhadap perubahan paras air, suhu, atau tekanan.',
    ],
    limitations: [
      'Memerlukan alat pengesan tambahan (pelampung, termostat, suis tekanan) serta penentukuran berkala.',
    ],
    examples: [
      'Kawalan pam air menggunakan pelampung (float switch) dalam tangki air',
      'Kawalan paras air di empangan atau kawasan banjir',
      'Kawalan paras tekanan pemampat udara',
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
    summary: 'Suis mekanikal berspring yang digunakan oleh operator untuk memula (NO — Hijau) atau menghentikan (NC — Merah) litar kawalan motor.',
    workingDetails: [
      'Punat Tekan Hidup (Hijau / Kontak NO): Sebelum ditekan, punca 1 dan 2 berada dalam keadaan terbuka (NO). Setelah ditekan, sesentuh tertutup (NC) membenarkan arus mengalir.',
      'Punat Tekan Henti (Merah / Kontak NC): Sebelum ditekan, punca 3 dan 4 tertutup. Setelah ditekan, litar terbuka untuk memutuskan bekalan gegelung penyentuh.',
      'Turut terdapat variasi punat tekan kecemasan (Emergency Stop bentuk cendawan merah) dan punat tekan berkunci.',
    ],
    terminals: [
      { code: '1 – 2 (Hijau)', meaning: 'Kontak NO (Lazim Terbuka) — tertutup ketika ditekan' },
      { code: '3 – 4 (Merah)', meaning: 'Kontak NC (Lazim Tertutup) — terbuka ketika ditekan' },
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
    summary: 'Suis elektromagnet tugas berat yang menyambung atau memutuskan litar kuasa utama motor dan sesentuh tambahan apabila gegelung A1-A2 bertenaga.',
    workingDetails: [
      'Gambar A (Gegelung tidak bertenaga): Saklar terbuka — sesentuh 13-14 berada dalam keadaan terbuka (NO) manakala sesentuh 21-22 tertutup (NC).',
      'Gambar B (Gegelung bertenaga): Saklar ditutup mengalirkan arus ke A1-A2 — daya elektromagnet menarik teras ke bawah sehingga sesentuh 13-14 tertutup dan 21-22 terbuka.',
      'Mempunyai 3 kutub kuasa utama (1L1-2T1, 3L2-4T2, 5L3-6T3) seperti pada model Schneider Electric TeSys LC1D.',
    ],
    terminals: [
      { code: 'A1 – A2', meaning: 'Punca gegelung elektromagnet penyentuh' },
      { code: '1L1–2T1, 3L2–4T2, 5L3–6T3', meaning: 'Sesentuh kuasa utama ke motor' },
      { code: '13 – 14', meaning: 'Sesentuh tambahan NO (Lazim Terbuka / Holding Contact)' },
      { code: '21 – 22', meaning: 'Sesentuh tambahan NC (Lazim Tertutup / Interlock)' },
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
    summary: 'Suis kawalan elektromagnet bersaiz kompak untuk litar kawalan, isyarat lampu pandu, atau pensuisan berbilang litar arus rendah.',
    workingDetails: [
      'Apabila gegelung (punca A1 dan A2) menerima bekalan (cth: 24VDC / AC), teras besi menjadi magnet dan menarik angker.',
      'Sesentuh lazim tertutup (punca 1–2) terbuka manakala sesentuh lazim terbuka (punca 1–4) tertutup.',
      'Dipasang bersama tapak soket (relay base) untuk memudahkan pendawaian dan penggantian pantas.',
    ],
    terminals: [
      { code: 'A1 – A2', meaning: 'Punca bekalan gegelung geganti (Simbol K)' },
      { code: '1 (COM)', meaning: 'Punca sepunya (Common)' },
      { code: '1 – 2', meaning: 'Sesentuh NC (Lazim Tertutup)' },
      { code: '1 – 4', meaning: 'Sesentuh NO (Lazim Terbuka)' },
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
    summary: 'Melindungi motor daripada kerosakan akibat arus beban lampau dengan membuka litar kawalan secara haba (jalur dwilogam).',
    workingDetails: [
      'Dipasang secara siri pada keluaran penyentuh magnet (2T1, 4T2, 6T3) terus ke punca motor.',
      'Dilengkapi tombol Current Trip Setting untuk melaras kadaran arus beban penuh motor.',
      'Mempunyai Trip Indicator & TEST Lever, butang STOP, serta pemilih Manual / Automatic Reset Selector.',
    ],
    terminals: [
      { code: '95 – 96 (NC)', meaning: 'Sesentuh kawalan NC — terbuka apabila TOR terpelantik (trip)' },
      { code: '97 – 98 (NO)', meaning: 'Sesentuh isyarat NO — tertutup untuk menyalakan lampu amaran trip' },
      { code: '2T1, 4T2, 6T3', meaning: 'Terminal talian kuasa utama ke motor' },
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
    summary: 'Mengawal kelewatan masa (saat/minit) untuk menukar keadaan sesentuh NO/NC secara automatik, contohnya dalam litar Star-Delta atau turutan motor.',
    workingDetails: [
      'Gegelung pemasa menerima bekalan melalui punca pin 2 dan pin 7 (contoh: Autonics AT8N 100–240VAC / 24–240VDC).',
      'Apabila masa yang dilaras pada dail (contoh: Omron H3Y / H3YN / AT8N) tamat, sesentuh 1–3/4 dan 8–5/6 bertukar keadaan.',
      'Membolehkan peralihan automatik antara fasa permulaan dan kendalian penuh tanpa campur tangan manusia.',
    ],
    terminals: [
      { code: 'Pin 2 & 7', meaning: 'Punca bekalan kuasa gegelung pemasa (Source)' },
      { code: 'Pin 1 (COM) → 4 (NC) / 3 (NO)', meaning: 'Set sesentuh kelewatan masa pertama' },
      { code: 'Pin 8 (COM) → 5 (NC) / 6 (NO)', meaning: 'Set sesentuh kelewatan masa kedua' },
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
    summary: 'Mengawal kelajuan putaran motor AC dengan mengubah frekuensi dan voltan bekalan keluaran secara elektronik.',
    workingDetails: [
      'Menerima bekalan masuk tetap 50 Hz (Fixed Incoming Supply).',
      'Inverter menukarkan bekalan tetap tersebut kepada bekalan boleh ubah (Variable Supply).',
      'Menghasilkan keluaran kelajuan boleh ubah (Variable Speed Output) pada motor AC dengan lancar.',
    ],
    terminals: [
      { code: 'Masukan (50 Hz)', meaning: 'Bekalan AU tetap dari punca utama' },
      { code: 'Keluaran (Variable)', meaning: 'Voltan & frekuensi boleh laras ke Motor AC' },
      { code: 'Panel RUN / STOP / Dial', meaning: 'Kawalan mula, henti dan pelarasan frekuensi/kelajuan' },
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
    summary: 'Suis pengesan sentuhan fizikal yang menghentikan atau menukar arah gerakan mesin apabila bahagian mekanikal mencapai had pergerakan ditetapkan.',
    workingDetails: [
      'Digiatkan secara mekanikal oleh tuil (lever), penggelek (roller lever), atau pelocok (plunger) apabila disentuh objek bergerak.',
      'Mempunyai tiga punca piawai: COM (sepunya), NC (lazim tertutup), dan NO (lazim terbuka).',
      'Amat penting pada pintu automatik, lif, mesin CNC, dan sistem penghantar (conveyor).',
    ],
    terminals: [
      { code: 'COM', meaning: 'Punca sepunya sambungan input' },
      { code: 'NC', meaning: 'Tertutup ketika suis tidak ditekan' },
      { code: 'NO', meaning: 'Tertutup apabila tuil/penggelek suis had ditekan' },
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
    summary: 'Suis kendalian kaki (pedal) yang membolehkan operator menghidupkan atau menghentikan motor sambil kedua-dua tangan bebas mengendalikan bahan kerja.',
    workingDetails: [
      'Mengandungi sesentuh dalaman COM, NO, dan NC seperti suis mikro industri dalam sarung tahan lasak.',
      'Dalam rajah pendawaian nota: Talian fasa (P) melalui MCB disambung ke COM suis pedal, manakala punca NO disambung terus ke motor satu fasa.',
      'Sesuai untuk mesin jahit industri, mesin kimpalan titik, dan mesin tekan logam.',
    ],
    terminals: [
      { code: 'COM', meaning: 'Menerima bekalan fasa daripada MCB' },
      { code: 'NO', meaning: 'Menyalurkan bekalan ke motor satu fasa ketika pedal dipijak' },
      { code: 'NC', meaning: 'Terbuka apabila pedal dipijak' },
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
    summary: 'Suis putar berbilang kedudukan (contohnya 1 – 0 – 2) untuk memilih mod operasi litar seperti Manual / Henti / Automatik atau Mara / Henti / Songsang.',
    workingDetails: [
      'Kedudukan 0 (tengah) biasanya mematikan litar kawalan (OFF).',
      'Kedudukan 1 dan 2 memilih dua laluan litar kawalan yang berbeza secara mekanikal dan kekal pada kedudukan dipilih.',
      'Dilengkapi blok sesentuh boleh tambah di bahagian belakang panel.',
    ],
    terminals: [
      { code: 'Kedudukan 0', meaning: 'Henti / Terbuka (OFF)' },
      { code: 'Kedudukan 1 / 2', meaning: 'Memilih Mod Operasi 1 atau Mod Operasi 2 (cth: Manual / Auto)' },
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
    summary: 'Suis pengesan paras cecair automatik bagi menghidupkan dan memberhentikan pam air tanpa campur tangan manusia.',
    workingDetails: [
      'Dipasang di dalam tangki simpanan air atas dan/atau tangki bekalan bawah bersama pemberat kabel.',
      'Mengawal gegelung A1–A2 penyentuh magnet (melalui MCB) untuk memacu motor pam air secara automatik.',
      'Menghidupkan pam apabila air tangki atas susut (selagi tangki bawah mempunyai air) dan mematikan pam secara automatik apabila tangki penuh.',
    ],
    terminals: [
      { code: 'MCB (L / N)', meaning: 'Bekalan fasa & neutral dengan perlindungan litar pintas' },
      { code: 'Gegelung A1 – A2', meaning: 'Dikawal secara bersiri oleh suis apung tangki atas & bawah' },
      { code: 'Keluaran Penyentuh', meaning: 'Memacu motor Pam Air (Water Pump)' },
    ],
    imageUrl: '/assets/pdf-images/topik2/t2_suis_apung.jpg',
    imageCaption: 'Suis Apung & Rajah Pendawaian Kawalan Automatik Tangki Air + Pam',
  },
];

export const T2_STARTER_WALKTHROUGHS: T2StarterWalkthrough[] = [
  {
    id: 'dol-semi-auto',
    title: 'Turutan Litar Pemula Separa Automatik (DOL)',
    subtitle: 'Bagaimana punat tekan, penyentuh magnet, sesentuh pemegang & perlindungan tanpa voltan berfungsi bersama',
    pdfRef: 'Rujukan Nota: Halaman 5–8, 17 & 21–24',
    refImageUrl: '/assets/pdf-images/topik2/t2_kawalan_separa.jpg',
    refImageCaption: 'Rajah Kawalan Separa Automatik (Pemula Magnet, Punat Tekan & Beban Lebih)',
    steps: [
      {
        stepNumber: 1,
        title: 'Suis Pemencilan & MCB Dihidupkan (Sedia)',
        description: 'Suis pemencil utama dan MCB ditutup. Bekalan 240V AU tiba di terminal input penyentuh magnet dan punat tekan henti (NC), namun motor masih pegun kerana punat tekan hidup (NO) masih terbuka.',
        keyTakeaway: 'Pemencilan & MCB wajib berada pada permulaan setiap litar pemula motor.',
        coilActive: false,
        motorRunning: false,
      },
      {
        stepNumber: 2,
        title: 'Punat Tekan Hidup (NO — Hijau) Ditekan',
        description: 'Operator menekan punat tekan hidup. Arus kawalan mengalir melalui MCB → sesentuh NC TOR (95-96) → punat henti (NC) → punat hidup → gegelung penyentuh (A1-A2).',
        keyTakeaway: 'Gegelung penyentuh magnet bertenaga serta-merta.',
        coilActive: true,
        motorRunning: true,
      },
      {
        stepNumber: 3,
        title: 'Sesentuh Utama & Pemegang (13-14) Tertutup',
        description: 'Medan magnet gegelung menutup sesentuh kuasa utama ke motor dan menutup sesentuh tambahan NO (13-14). Apabila jari dilepaskan daripada punat hidup, arus kekal mengalir melalui 13-14.',
        keyTakeaway: 'Motor terus berputar lancar dalam mod pegangan kendiri (self-holding).',
        coilActive: true,
        motorRunning: true,
      },
      {
        stepNumber: 4,
        title: 'Ujian Perlindungan Tanpa Voltan / Henti',
        description: 'Jika punat tekan henti (NC) ditekan atau bekalan kuasa terputus seketika, gegelung penyentuh kehilangan tenaga dan sesentuh 13-14 terbuka semula. Apabila bekalan pulih, motor TIDAK hidup sendiri.',
        keyTakeaway: 'Melindungi pekerja daripada motor hidup secara tiba-tiba selepas gangguan bekalan.',
        coilActive: false,
        motorRunning: false,
      },
      {
        stepNumber: 5,
        title: 'Tindakan Geganti Beban Lampau (TOR Trip)',
        description: 'Jika beban motor melebihi had, jalur terma TOR memanas lalu membuka sesentuh NC (95-96) dan menutup NO (97-98). Litar gegelung terputus dan motor berhenti dengan selamat.',
        keyTakeaway: 'Perlu punca masalah disemak dan butang RESET pada TOR ditekan sebelum hidup semula.',
        coilActive: false,
        motorRunning: false,
        faultActive: true,
      },
    ],
  },
  {
    id: 'auto-float-pump',
    title: 'Turutan Litar Kawalan Automatik (Suis Apung & Pam Air)',
    subtitle: 'Kawalan paras air tanpa campur tangan manusia menggunakan penyentuh magnet dan pelampung',
    pdfRef: 'Rujukan Nota: Halaman 18 & 30',
    refImageUrl: '/assets/pdf-images/topik2/t2_suis_apung.jpg',
    refImageCaption: 'Rajah Pendawaian Automatik Suis Apung, Penyentuh & Pam Air',
    steps: [
      {
        stepNumber: 1,
        title: 'Paras Air Tangki Atas Susut (Rendah)',
        description: 'Apabila air digunakan dan paras tangki atas turun di bawah had minimum, pelampung suis apung turun ke bawah dan menutup sesentuhnya.',
        keyTakeaway: 'Suis apung bertindak sebagai pengesan automatik menggantikan punat tekan manusia.',
        coilActive: false,
        motorRunning: false,
      },
      {
        stepNumber: 2,
        title: 'Pengesahan Tangki Bawah & Gegelung Bertenaga',
        description: 'Dengan syarat tangki bawah mempunyai air yang mencukupi (suis apung bawah tertutup), arus kawalan mengalir ke gegelung A1-A2 penyentuh magnet.',
        keyTakeaway: 'Melindungi pam air daripada berjalan kering (dry-run) jika tangki bawah kosong.',
        coilActive: true,
        motorRunning: true,
      },
      {
        stepNumber: 3,
        title: 'Pam Air Mengepam ke Tangki Atas',
        description: 'Sesentuh utama penyentuh tertutup lalu menghidupkan motor pam air. Paras air di tangki atas mula meningkat secara beransur-ansur.',
        keyTakeaway: 'Operasi berjalan automatik untuk tempoh jangka panjang dan berterusan.',
        coilActive: true,
        motorRunning: true,
      },
      {
        stepNumber: 4,
        title: 'Tangki Penuh — Suis Apung Memutuskan Litar',
        description: 'Apabila air mencapai paras maksimum, pelampung terapung naik dan membuka sesentuh suis apung. Gegelung penyentuh nyah-tenaga lalu menghentikan pam air serta-merta.',
        keyTakeaway: 'Mengelakkan limpahan air dan pembaziran tenaga elektrik.',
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
    title: 'Semakan Pemencilan & Perlindungan Litar Pintas',
    detail: 'Pastikan suis pemencil utama berada pada kedudukan OFF dan fius / MCB dipasang pada wayar hidup dengan kadaran yang sesuai sebelum memulakan pendawaian.',
  },
  {
    id: 'chk-2',
    step: '02',
    title: 'Pengesahan Punca NO & NC Menggunakan Meter Pelbagai',
    detail: 'Uji keterusan punca Punat Hidup (NO 1-2), Punat Henti (NC 3-4), Penyentuh (A1-A2, 13-14 NO, 21-22 NC), dan TOR (95-96 NC, 97-98 NO) sebelum menyambung kabel.',
  },
  {
    id: 'chk-3',
    step: '03',
    title: 'Pendawaian Litar Kawalan & Sesentuh Pemegang',
    detail: 'Sambungkan TOR (95-96) dan Punat Henti (NC) secara siri, manakala sesentuh pemegang penyentuh (13-14 NO) disambung selari dengan Punat Hidup bagi perlindungan tanpa voltan.',
  },
  {
    id: 'chk-4',
    step: '04',
    title: 'Pelarasan Arus Terpelantik TOR & Semakan Arah Putaran',
    detail: 'Laraskan tombol Current Trip Setting pada TOR mengikut arus FLA motor. Pastikan sambungan belitan betul (untuk mara-songsang, terbalikkan SATU belitan sahaja).',
  },
  {
    id: 'chk-5',
    step: '05',
    title: 'Ujian Litar Tanpa Beban, Ujian Henti & Ujian Trip TOR',
    detail: 'Hidupkan bekalan kawalan dahulu, uji punat Hidup/Henti, uji butang TEST Lever pada TOR (pastikan litar terputus), dan sahkan motor tidak hidup sendiri selepas bekalan dimatikan dan dihidupkan semula.',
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
