export interface LearningModule {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  objectiveRef: string;
}

export interface LearningObjective {
  code: string;
  text: string;
}

export interface MotorPartHotspot {
  id: string;
  name: string;
  englishName: string;
  x: number;
  y: number;
  category: 'utama' | 'sokongan';
  summary: string;
  details: string[];
}

export interface GlossaryItem {
  term: string;
  english?: string;
  definition: string;
}

export type MotorCategory = 'Fasa Belah' | 'Penukartertib' | 'Kutub Terteduh' | 'Segerak';
export type RatingLevel = 'Rendah' | 'Tinggi';

export interface MotorTypeInfo {
  id: string;
  tableNumber: number;
  name: string;
  englishName: string;
  category: MotorCategory;
  torqueDesc: string;
  torqueLevel: RatingLevel;
  currentLevel: RatingLevel;
  powerLevel: RatingLevel;
  definition: string;
  workingPoints: string[];
  applications: string[];
  circuitKey:
    | 'split_resistance'
    | 'split_cap_start'
    | 'split_perm_cap'
    | 'split_cap_start_run'
    | 'repulsion'
    | 'universal'
    | 'shaded_pole'
    | 'synchronous';
  photoUrl: string;
  photoCaption: string;
  photoPageRef: string;
  schematicPhotoUrl?: string;
  schematicCaption?: string;
  schematicPageRef?: string;
  specialNote?: string;
}

export interface ProcessScenario {
  id: string;
  title: string;
  motorType: string;
  pdfRef: string;
  refImageUrl: string;
  refImageCaption: string;
  steps: {
    stepNumber: number;
    title: string;
    description: string;
    speedPct: number;
    switchClosed: boolean | null;
    highlightPart: string;
    keyTakeaway: string;
  }[];
}

export interface NameplateSpec {
  id: string;
  label: string;
  symbol: string;
  description: string;
  example: string;
}

export interface NameplateCaseStudy {
  id: string;
  title: string;
  brand: string;
  motorLabel: string;
  pdfPage: string;
  plateImageUrl: string;
  specs: { label: string; value: string }[];
  extraNotes: string[];
  question: string;
  hint: string;
  steps: {
    title: string;
    content: string;
    formula?: string;
  }[];
  finalAnswer: string;
}

export interface ApplicationEntry {
  id: string;
  device: string;
  motorName: string;
  category: MotorCategory;
  requirement: string;
  torqueLevel: RatingLevel;
}

export interface ProConItem {
  title: string;
  detail: string;
}

export interface QuizQuestion {
  id: number;
  topicTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MindMapNode {
  id: string;
  label: string;
  summary: string;
  points: string[];
  page: number;
  colorIndex: number;
  moduleTarget?: string;
  children: MindMapNode[];
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
  pageRef: string;
}

export interface MatchingSet {
  id: string;
  title: string;
  description: string;
  pairs: MatchingPair[];
}

export const COURSE_META = {
  code: 'SEE20132',
  topicTitle: 'Topik 2: Pemasangan dan Kawalan Motor',
  subjectTitle: 'Motor Elektrik Satu Fasa',
  supplySpec: '240V / 50Hz',
  powerLimit: '8 kW',
  conversionFormula: '1 HP = 745.7 W = 0.7457 kW',
};

export const LEARNING_OBJECTIVES: LearningObjective[] = [
  { code: '1.1', text: 'Mengenalpasti bahagian utama dan fungsi bahagian motor elektrik satu fasa' },
  { code: '1.2', text: 'Menjelaskan prinsip kendalian motor elektrik satu fasa' },
  { code: '1.3', text: 'Mengenalpasti jenis-jenis motor elektrik satu fasa' },
  { code: '1.4', text: 'Mengenalpasti spesifikasi yang terdapat pada plat motor elektrik satu fasa' },
  { code: '1.5', text: 'Menerangkan aplikasi motor elektrik satu fasa' },
  { code: '1.6', text: 'Menerangkan kelebihan dan kekurangan motor elektrik satu fasa' },
];

export const MODULES: LearningModule[] = [
  {
    id: 'pengenalan',
    number: '01',
    shortTitle: 'Pengenalan & Binaan',
    title: 'Pengenalan & Binaan Asas Motor',
    subtitle: 'Definisi motor, simbol AT/AU, binaan pemegun, pemutar & suis empar',
    objectiveRef: 'Objektif 1.1',
  },
  {
    id: 'simulator',
    number: '02',
    shortTitle: 'Prinsip & Simulator',
    title: 'Prinsip Kendalian & Simulator Motor',
    subtitle: 'Konsep segerak, konsep aruhan & simulasi suis empar masa nyata',
    objectiveRef: 'Objektif 1.2',
  },
  {
    id: 'jenis-kalkulator',
    number: '03',
    shortTitle: 'Kuasa & Jenis Motor',
    title: 'Kalkulator Kuasa & Jenis Motor 1 Fasa',
    subtitle: 'Penukaran HP/W/kW serta jadual ciri-ciri 9 jenis motor AU satu fasa',
    objectiveRef: 'Objektif 1.3',
  },
  {
    id: 'proses',
    number: '04',
    shortTitle: 'Simulasi Kendalian',
    title: 'Simulasi Proses Permulaan & Kendalian',
    subtitle: 'Visualisasi langkah demi langkah kitaran kapasitor, kutub terteduh & tolakan',
    objectiveRef: 'Objektif 1.2 & 1.3',
  },
  {
    id: 'plat-nama',
    number: '05',
    shortTitle: 'Plat Nama Motor',
    title: 'Spesifikasi & Kajian Kes Plat Nama',
    subtitle: '9 parameter plat nama dan penyelesaian berperingkat 3 contoh plat PDF',
    objectiveRef: 'Objektif 1.4',
  },
  {
    id: 'aplikasi',
    number: '06',
    shortTitle: 'Aplikasi & Pro/Kontra',
    title: 'Aplikasi Dunia Sebenar, Kelebihan & Kekurangan',
    subtitle: 'Katalog peralatan boleh tapis serta analisis kelebihan dan kekurangan',
    objectiveRef: 'Objektif 1.5 & 1.6',
  },
  {
    id: 'peta-minda',
    number: '07',
    shortTitle: 'Peta Minda',
    title: 'Peta Minda Interaktif SEE20132',
    subtitle: 'Visualisasi pokok topik boleh klik merangkumi kesemua 6 hasil pembelajaran',
    objectiveRef: 'Ringkasan 1.1 – 1.6',
  },
  {
    id: 'kuiz',
    number: '08',
    shortTitle: 'Kuiz & Padanan',
    title: 'Kuiz Formatif (Aneka Pilihan & Padanan)',
    subtitle: '15 soalan aneka pilihan (MCQ) dan 3 set kuiz padanan berasaskan nota SEE20132',
    objectiveRef: 'Objektif 1.1 – 1.6',
  },
];

export const MOTOR_PARTS_HOTSPOTS: MotorPartHotspot[] = [
  {
    id: 'pemegun',
    name: 'Pemegun',
    englishName: 'Stator & Belitan Pemegun',
    x: 49,
    y: 28,
    category: 'utama',
    summary: 'Membekalkan medan magnet yang berputar pada pemutar.',
    details: [
      'Medan magnet dihasilkan melalui 2 jenis belitan pada pemegun iaitu belitan pemula dan belitan larian.',
      'Kedua-dua belitan disambung secara selari ke punca bekalan serta bertindih pada pemegun dalam susunan tertentu.',
      'Belitan pemula berfungsi menentukan arah pusingan motor.',
      'Belitan larian berfungsi menentukan kelajuan pusingan motor.',
    ],
  },
  {
    id: 'pemutar',
    name: 'Pemutar (Angker Sangkar Tupai)',
    englishName: 'Squirrel Cage Rotor',
    x: 52,
    y: 52,
    category: 'utama',
    summary: 'Bahagian berputar berbentuk silinder yang menerima daya magnet daripada pemegun.',
    details: [
      'Pemutar motor berbentuk silinder.',
      'Dibina daripada palang-palang pengalir kuprum atau aluminium yang diisi ke dalam lubang teras pemutar bagi membentuk sangkar tupai.',
      'Teras pemutar dibina daripada keluli berlamina.',
    ],
  },
  {
    id: 'suis-empar',
    name: 'Suis Empar',
    englishName: 'Centrifugal Switch',
    x: 70,
    y: 52,
    category: 'utama',
    summary: 'Memutuskan litar belitan pemula secara automatik apabila motor telah berputar laju.',
    details: [
      'Dipasangkan pada bahagian pemutar dalam motor.',
      'Mempunyai sesentuh tetap dan sesentuh bergerak.',
      'Bertindak dengan daya empar ketika motor mula berputar.',
      'Dalam keadaan biasa (motor tidak bekerja / pegun), suis ini tertutup (hidup) dan ia akan terbuka apabila motor telah bekerja (sekitar 70%–80% kelajuan penuh).',
    ],
  },
  {
    id: 'kotak-punca',
    name: 'Kotak Punca',
    englishName: 'Terminal Box',
    x: 42,
    y: 12,
    category: 'sokongan',
    summary: 'Ruang selamat untuk penyambungan kabel punca bekalan AU 240V / 50Hz ke belitan pemegun.',
    details: [
      'Menempatkan terminal penyambungan bagi belitan utama dan belitan pemula.',
      'Memudahkan kerja penyelenggaraan serta penukaran arah pusingan motor jika diperlukan.',
    ],
  },
  {
    id: 'aci',
    name: 'Aci',
    englishName: 'Rotor Shaft',
    x: 13,
    y: 52,
    category: 'sokongan',
    summary: 'Menyalurkan tenaga mekanikal (putaran) daripada pemutar ke beban luaran.',
    details: [
      'Berputar bersama-sama teras pemutar sangkar tupai.',
      'Disambungkan terus kepada beban seperti pam air, kipas, gergaji bulat, atau takal mesin.',
    ],
  },
  {
    id: 'galas-bebola',
    name: 'Galas Bebola',
    englishName: 'Ball Bearing',
    x: 28,
    y: 63,
    category: 'sokongan',
    summary: 'Menyokong aci pemutar agar berputar pada paksi yang tepat dengan geseran minimum.',
    details: [
      'Diletakkan pada penutup depan dan penutup belakang motor (contoh kod galas DE/NDE pada plat: 6205 / 6203).',
      'Mengurangkan kehausan mekanikal serta bunyi semasa kendalian.',
    ],
  },
  {
    id: 'kipas',
    name: 'Kipas Penyejuk',
    englishName: 'Cooling Fan',
    x: 82,
    y: 52,
    category: 'sokongan',
    summary: 'Menyingkirkan haba yang terjana pada belitan semasa motor beroperasi.',
    details: [
      'Dipasang di bahagian belakang aci di dalam penutup belakang.',
      'Membantu mengekalkan suhu kendalian dalam had kelas penebat (contohnya Kelas B atau Kelas F).',
    ],
  },
  {
    id: 'kuk',
    name: 'Kuk & Penutup',
    englishName: 'Yoke / Frame & End Covers',
    x: 52,
    y: 79,
    category: 'sokongan',
    summary: 'Kerangka luaran kukuh (penutup depan, kuk, dan penutup belakang) yang melindungi komponen dalaman.',
    details: [
      'Memberikan perlindungan mekanikal dan tahap perlindungan habuk/air (IP Rating seperti IP54 atau IP55).',
      'Mempunyai sirip penyejuk pada bahagian luar kuk untuk pelesapan haba.',
    ],
  },
];

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Motor Elektrik',
    english: 'Electric Motor',
    definition: 'Mesin yang menukarkan tenaga elektrik kepada tenaga mekanikal.',
  },
  {
    term: 'Belitan Pemula',
    english: 'Start Winding',
    definition: 'Belitan pada pemegun yang disambung selari dengan belitan larian dan berfungsi menentukan arah pusingan serta membantu memulakan putaran motor.',
  },
  {
    term: 'Belitan Larian',
    english: 'Run / Main Winding',
    definition: 'Belitan utama pada pemegun yang berfungsi menentukan kelajuan pusingan motor dan kekal aktif sepanjang operasi.',
  },
  {
    term: 'Sangkar Tupai',
    english: 'Squirrel Cage',
    definition: 'Binaan pemutar daripada palang-palang pengalir kuprum atau aluminium yang diisi ke dalam lubang teras keluli berlamina.',
  },
  {
    term: 'Suis Empar',
    english: 'Centrifugal Switch',
    definition: 'Suis bersesentuh tetap dan bergerak pada pemutar yang tertutup ketika pegun dan terbuka secara daya empar apabila motor mencapai 70%–80% kelajuan penuh.',
  },
  {
    term: 'Horsepower (HP)',
    english: 'Kuasa Kuda',
    definition: 'Unit kuasa kuda bagi motor elektrik di mana 1 HP bersamaan 745.7 Watt (0.7457 kW).',
  },
  {
    term: 'Faktor Kuasa (Cos φ)',
    english: 'Power Factor',
    definition: 'Hubungan antara kuasa sebenar dan kuasa ketara yang menunjukkan kecekapan penggunaan elektrik oleh motor.',
  },
  {
    term: 'Kelajuan Segerak (Ns = Nr)',
    english: 'Synchronous Speed',
    definition: 'Kelajuan putaran rotor yang sama tepat dengan kelajuan medan magnet berputar pemegun berdasarkan frekuensi bekalan dan bilangan kutub.',
  },
  {
    term: 'DOL',
    english: 'Direct-On-Line',
    definition: 'Kaedah penghidup terus pada talian yang digunakan untuk menghidupkan motor seperti motor fasa belah mula pemuat larian pemuat.',
  },
];

export const MOTOR_TYPES: MotorTypeInfo[] = [
  {
    id: 'mula-rintangan',
    tableNumber: 1,
    name: 'Motor Fasa Belah Mula Rintangan',
    englishName: 'Resistance Start Split-Phase Motor',
    category: 'Fasa Belah',
    torqueDesc: 'Rendah ketika bermula dan kendalian',
    torqueLevel: 'Rendah',
    currentLevel: 'Rendah',
    powerLevel: 'Rendah',
    definition: 'Dikenali juga sebagai motor aruhan fasa pergerakan aruhan dan merupakan antara motor yang paling banyak digunakan.',
    workingPoints: [
      'Litar ditambah rintangan pada bahagian belitan tambahan bertujuan menghadkan aliran arus elektrik.',
      'Menggunakan belitan utama dan belitan tambahan yang disambung bersiri dengan suis empar.',
      'Sesuai untuk mesin yang melakukan kerja yang memerlukan kelajuan tetap.',
    ],
    applications: ['Gergaji bulat', 'Penyembur udara', 'Pengilat logam', 'Pencanai'],
    circuitKey: 'split_resistance',
    photoUrl: '/assets/pdf-images/motor_mula_rintangan.jpg',
    photoCaption: 'Foto Motor Fasa Belah Mula Rintangan (Typical Split-Phase Motor)',
    photoPageRef: 'Hal. 16',
    schematicPhotoUrl: '/assets/pdf-images/litar_mula_rintangan.jpg',
    schematicCaption: 'Rajah Litar Asal Motor Fasa Belah Mula Rintangan',
    schematicPageRef: 'Hal. 17',
  },
  {
    id: 'pemuat-tetap',
    tableNumber: 2,
    name: 'Motor Fasa Belah Mula Pemuat Tetap',
    englishName: 'Split-Phase Motor with Permanent Capacitor',
    category: 'Fasa Belah',
    torqueDesc: 'Rendah ketika bermula dan kendalian',
    torqueLevel: 'Rendah',
    currentLevel: 'Rendah',
    powerLevel: 'Rendah',
    definition: 'Penggunaan motor split-phase dalam sistem di mana beban (load) yang dikenakan ke atas motor tidak berubah atau tetap sepanjang operasi.',
    workingPoints: [
      'Pemuat (kapasitor) kekal bersambung secara berterusan dalam litar tanpa diputuskan oleh suis empar.',
      'Sesuai untuk aplikasi domestik dan pengudaraan berbeban tetap.',
    ],
    applications: ['Kipas siling & kipas angin', 'Mesin pengisar kopi', 'Pam air domestik', 'Mesin gerudi kecil', 'Ventilator dalam sistem HVAC'],
    circuitKey: 'split_perm_cap',
    photoUrl: '/assets/pdf-images/motor_pemuat_tetap.jpg',
    photoCaption: 'Foto Motor Fasa Belah Pemuat Tetap',
    photoPageRef: 'Hal. 20',
    schematicPhotoUrl: '/assets/pdf-images/contoh_pemuat.jpg',
    schematicCaption: 'Contoh Pemuat / Kapasitor Motor Satu Fasa',
    schematicPageRef: 'Hal. 24',
  },
  {
    id: 'mula-pemuat',
    tableNumber: 3,
    name: 'Motor Fasa Belah Mula Pemuat',
    englishName: 'Capacitor Start Split-Phase Motor',
    category: 'Fasa Belah',
    torqueDesc: 'Tinggi ketika bermula dan malar ketika kendalian',
    torqueLevel: 'Tinggi',
    currentLevel: 'Rendah',
    powerLevel: 'Rendah',
    definition: 'Motor induksi fasa tunggal yang menggunakan belitan pemula (start winding) tambahan bersama kapasitor yang disambungkan selari dengan belitan utama (main winding).',
    workingPoints: [
      'Belitan pemula dan kapasitor menghasilkan medan magnet tambahan untuk tork permulaan sederhana hingga tinggi.',
      'Setelah motor mencapai kira-kira 70%–80% kelajuan penuh, suis sentrifugal (suis empar) akan memutuskan belitan pemula.',
      'Motor seterusnya beroperasi hanya dengan belitan utama.',
    ],
    applications: ['Pam air', 'Pemampat (compressor)', 'Mesin basuh', 'Peralatan penyejukan'],
    circuitKey: 'split_cap_start',
    photoUrl: '/assets/pdf-images/motor_mula_pemuat.jpg',
    photoCaption: 'Foto Motor Fasa Belah Mula Pemuat',
    photoPageRef: 'Hal. 18',
    schematicPhotoUrl: '/assets/pdf-images/litar_mula_pemuat.jpg',
    schematicCaption: 'Rajah Litar Asal Motor Fasa Belah Mula Pemuat',
    schematicPageRef: 'Hal. 19',
  },
  {
    id: 'mula-larian-pemuat',
    tableNumber: 4,
    name: 'Motor Fasa Belah Mula Pemuat, Larian Pemuat',
    englishName: 'Capacitor Start – Capacitor Run Split-Phase Motor',
    category: 'Fasa Belah',
    torqueDesc: 'Tinggi ketika bermula dan malar ketika kendalian',
    torqueLevel: 'Tinggi',
    currentLevel: 'Rendah',
    powerLevel: 'Rendah',
    definition: 'Motor fasa belah yang dilengkapi dua pemuat — satu pemuat mula yang diputuskan oleh suis empar dan satu pemuat larian yang kekal dalam litar.',
    workingPoints: [
      'Pemuat pertama dipasang bersiri dengan suis empar dan terbuka daripada litar apabila kelajuan mencapai 70% hingga 80% kelajuan segerak.',
      'Pemuat kedua (3–6 µF) disambung selari dengan pemuat pertama dan bersiri dengan belitan permulaan.',
      'Dihidupkan menggunakan penghidup DOL (Direct-On-Line) dan sesuai untuk mesin yang dimulakan dengan beban.',
    ],
    applications: ['Mesin basuh automatik', 'Mesin gerudi', 'Pengadun makanan industri ringan', 'Pemampat udara kecil'],
    circuitKey: 'split_cap_start_run',
    photoUrl: '/assets/pdf-images/motor_mula_larian_pemuat.jpg',
    photoCaption: 'Foto Motor Fasa Belah Mula Pemuat, Larian Pemuat',
    photoPageRef: 'Hal. 22',
    schematicPhotoUrl: '/assets/pdf-images/litar_mula_larian_pemuat.jpg',
    schematicCaption: 'Rajah Litar Asal Mula Pemuat & Larian Pemuat (3–6 µF)',
    schematicPageRef: 'Hal. 23',
    specialNote: 'Untuk menyongsangkan arah putaran motor, ubah sambungan belitan pergerakan ATAU belitan permulaan sahaja (bukan kedua-duanya sekali).',
  },
  {
    id: 'tolakan',
    tableNumber: 5,
    name: 'Motor Tolakan',
    englishName: 'Repulsion Motor',
    category: 'Penukartertib',
    torqueDesc: 'Tinggi ketika bermula dan kendalian',
    torqueLevel: 'Tinggi',
    currentLevel: 'Rendah',
    powerLevel: 'Rendah',
    definition: 'Motor AC fasa tunggal yang berfungsi berdasarkan prinsip penolakan kutub yang serupa (North tolak North). Ia menggunakan pemutar berbelit dan berus seperti motor DC.',
    workingPoints: [
      'Apabila arus AC dibekalkan, fluks magnet dihasilkan oleh stator dan mengaruh arus dalam pemutar berbelit.',
      'Interaksi penolakan kutub serupa antara fluks stator dan pemutar mencipta tork elektromagnet yang memutar motor secara berterusan pada kedua-dua separuh tempoh AC.',
    ],
    applications: ['Mesin tekstil', 'Kompresor', 'Peralatan dobi', 'Pam petrol', 'Mesin cetak'],
    circuitKey: 'repulsion',
    photoUrl: '/assets/pdf-images/motor_tolakan.jpg',
    photoCaption: 'Foto Motor Tolakan (Repulsion Motor)',
    photoPageRef: 'Hal. 26',
    schematicPhotoUrl: '/assets/pdf-images/rajah_tolakan.jpg',
    schematicCaption: 'Rajah Prinsip Motor Tolakan (First & Second Half Period)',
    schematicPageRef: 'Hal. 27',
  },
  {
    id: 'siri',
    tableNumber: 6,
    name: 'Motor Siri',
    englishName: 'Series Motor',
    category: 'Penukartertib',
    torqueDesc: 'Tinggi ketika bermula dan kendalian',
    torqueLevel: 'Tinggi',
    currentLevel: 'Tinggi',
    powerLevel: 'Tinggi',
    definition: 'Motor penukartertib di mana gelung medan (field coil) disambung secara bersiri dengan angker (armature) melalui penukartertib dan berus karbon.',
    workingPoints: [
      'Cirinya sama dengan motor siri arus terus iaitu kelajuan bertambah jika beban dikurangkan.',
      'Menghasilkan daya kilas, arus, dan kuasa yang tinggi semasa bermula dan kendalian.',
    ],
    applications: ['Gerudi elektrik', 'Vakum', 'Pengisar (blender)'],
    circuitKey: 'universal',
    photoUrl: '/assets/pdf-images/motor_universal.jpg',
    photoCaption: 'Koleksi Foto Motor Penukartertib Siri / Universal',
    photoPageRef: 'Hal. 28',
    schematicPhotoUrl: '/assets/pdf-images/binaan_universal.jpg',
    schematicCaption: 'Rajah Binaan Angker, Gelung Medan & Litar Siri (Universal)',
    schematicPageRef: 'Hal. 29',
  },
  {
    id: 'semesta',
    tableNumber: 7,
    name: 'Motor Semesta (Universal)',
    englishName: 'Universal Motor',
    category: 'Penukartertib',
    torqueDesc: 'Tinggi ketika bermula dan kendalian',
    torqueLevel: 'Tinggi',
    currentLevel: 'Tinggi',
    powerLevel: 'Tinggi',
    definition: 'Motor AC Universal ialah sejenis motor elektrik yang boleh beroperasi dengan arus ulang-alik (AC) atau arus terus (DC). Dinamakan "universal" kerana kebolehannya berfungsi pada kedua-dua jenis arus ini.',
    workingPoints: [
      'Binaan siri dengan teras berlamina, 2 kutub gelung medan, angker berbelit, penukartertib dan berus.',
      'Cirinya sama dengan motor siri AT: kelajuan bertambah apabila beban dikurangkan.',
    ],
    applications: ['Pengisar (blender)', 'Mesin basuh', 'Vakum', 'Gerudi elektrik', 'Pengering rambut'],
    circuitKey: 'universal',
    photoUrl: '/assets/pdf-images/motor_universal.jpg',
    photoCaption: 'Foto Pelbagai Jenis Motor AC Universal',
    photoPageRef: 'Hal. 28',
    schematicPhotoUrl: '/assets/pdf-images/binaan_universal.jpg',
    schematicCaption: 'Rajah Angker (Rotor), Field Coil (2 Pole) & Litar Universal',
    schematicPageRef: 'Hal. 29',
  },
  {
    id: 'kutub-terteduh',
    tableNumber: 8,
    name: 'Motor Kutub Terteduh',
    englishName: 'Shaded Pole Motor',
    category: 'Kutub Terteduh',
    torqueDesc: 'Rendah ketika bermula dan kendalian',
    torqueLevel: 'Rendah',
    currentLevel: 'Rendah',
    powerLevel: 'Rendah',
    definition: 'Motor AC fasa tunggal yang menggunakan gelang tembaga pada kutub stator untuk menghasilkan medan berputar bagi memulakan putaran rotor.',
    workingPoints: [
      'Arus AC melalui lilitan utama menghasilkan fluks magnet dalam teras stator.',
      'Gelang tembaga pada bahagian kutub mencipta arus teraruh (induksi) yang melewatkan fasa fluks (phase-shifted flux).',
      'Kelewatan fasa ini menghasilkan kesan medan berputar lemah untuk memulakan putaran rotor sangkar tupai.',
      'Putaran berterusan selagi bekalan kuasa diberi.',
    ],
    applications: ['Kipas meja atau kipas penyejuk', 'Pam air kecil', 'Pemampat peti sejuk kecil', 'Jam elektrik atau projektor lama'],
    circuitKey: 'shaded_pole',
    photoUrl: '/assets/pdf-images/motor_kutub_terteduh.jpg',
    photoCaption: 'Foto Motor Kutub Terteduh (Shaded Pole Motor)',
    photoPageRef: 'Hal. 31',
    schematicPhotoUrl: '/assets/pdf-images/prinsip_kutub_terteduh.jpg',
    schematicCaption: 'Rajah Prinsip Kerja Motor Kutub Terteduh (Shading Pole)',
    schematicPageRef: 'Hal. 33',
  },
  {
    id: 'segerak',
    tableNumber: 9,
    name: 'Motor Segerak',
    englishName: 'Synchronous Motor',
    category: 'Segerak',
    torqueDesc: 'Rendah ketika bermula dan kendalian',
    torqueLevel: 'Rendah',
    currentLevel: 'Rendah',
    powerLevel: 'Rendah',
    definition: 'Motor elektrik satu fasa yang rotornya berputar pada kelajuan segerak (sama dengan medan magnet berputar pemegun) dan memerlukan bantuan penggerak permulaan kerana tidak boleh memulakan putaran sendiri.',
    workingPoints: [
      'Berputar pada kelajuan sama dengan frekuensi bekalan dan bilangan kutub (Ns = Nr).',
      'Memerlukan bantuan penggerak permulaan (seperti gelang telau / sangkar squirrel) untuk mencapai kelajuan hampir segerak sebelum "terkunci" pada medan magnet pemegun.',
      'Ideal bagi aplikasi yang memerlukan ketepatan dan kestabilan kelajuan tidak bergantung kepada beban.',
    ],
    applications: ['Jam elektrik', 'Pemacu kaset', 'Pemain piringan hitam', 'Aplikasi berkelajuan tetap bebas beban'],
    circuitKey: 'synchronous',
    photoUrl: '/assets/pdf-images/motor_segerak.jpg',
    photoCaption: 'Ilustrasi Keratan Motor Segerak Satu Fasa',
    photoPageRef: 'Hal. 35',
  },
];

export const PROCESS_SCENARIOS: ProcessScenario[] = [
  {
    id: 'cap-start-run',
    title: 'Kitaran Mula & Larian Pemuat (Suis Empar)',
    motorType: 'Motor Fasa Belah Mula Pemuat, Larian Pemuat',
    pdfRef: 'Rujukan Nota: Halaman 9, 19 & 23',
    refImageUrl: '/assets/pdf-images/litar_mula_larian_pemuat.jpg',
    refImageCaption: 'Rajah Litar Asal PDF: Mula Pemuat & Larian Pemuat (3–6 µF)',
    steps: [
      {
        stepNumber: 1,
        title: 'Keadaan Pegun (Standstill)',
        description: 'Motor belum menerima bekalan. Suis empar berada dalam keadaan tertutup (hidup) secara semula jadi, menghubungkan pemuat mula ke litar belitan permulaan.',
        speedPct: 0,
        switchClosed: true,
        highlightPart: 'suis-tertutup',
        keyTakeaway: 'Suis empar sentiasa TERTUTUP apabila rotor tidak berputar.',
      },
      {
        stepNumber: 2,
        title: 'Bekalan AU 240V / 50Hz Dihidupkan (DOL)',
        description: 'Arus mengalir ke belitan utama dan juga ke belitan permulaan melalui kedua-dua pemuat (pemuat mula + pemuat larian 3–6 µF) yang disambung selari.',
        speedPct: 25,
        switchClosed: true,
        highlightPart: 'kedua-pemuat',
        keyTakeaway: 'Tork permulaan tinggi terhasil untuk menggerakkan mesin berbeban.',
      },
      {
        stepNumber: 3,
        title: 'Pecutan Rotor ke 70% – 80% Kelajuan Penuh',
        description: 'Medan magnet berputar memacu rotor sangkar tupai dengan pantas. Daya empar pada mekanisme pemberat suis empar semakin meningkat.',
        speedPct: 75,
        switchClosed: true,
        highlightPart: 'pecutan',
        keyTakeaway: 'Ambang kritikal 70%–80% kelajuan segerak dicapai.',
      },
      {
        stepNumber: 4,
        title: 'Suis Empar Terbuka Secara Automatik',
        description: 'Daya empar menggerakkan kolar mekanisme suis lalu membuka sesentuh bergerak. Pemuat pertama (pemuat mula) diputuskan daripada litar.',
        speedPct: 88,
        switchClosed: false,
        highlightPart: 'suis-terbuka',
        keyTakeaway: 'Pemuat mula terputus bagi melindungi belitan dan pemuat daripada beban lebih.',
      },
      {
        stepNumber: 5,
        title: 'Kendalian Mantap (Larian Pemuat)',
        description: 'Motor terus beroperasi dengan lancar dan daya kilas malar menggunakan belitan utama serta pemuat kedua (3–6 µF) yang kekal bersiri dengan belitan permulaan.',
        speedPct: 100,
        switchClosed: false,
        highlightPart: 'larian-mantap',
        keyTakeaway: 'Operasi stabil dengan kecekapan larian lebih baik.',
      },
    ],
  },
  {
    id: 'shaded-pole',
    title: 'Penjanaan Medan Berputar Motor Kutub Terteduh',
    motorType: 'Motor Kutub Terteduh (Shaded Pole)',
    pdfRef: 'Rujukan Nota: Halaman 32 & 33',
    refImageUrl: '/assets/pdf-images/prinsip_kutub_terteduh.jpg',
    refImageCaption: 'Rajah Asal PDF: Prinsip Kerja Motor Kutub Terteduh',
    steps: [
      {
        stepNumber: 1,
        title: 'Arus AU Mengalir di Lilitan Utama',
        description: 'Bekalan arus ulang-alik (AU) disambungkan ke lilitan utama stator, menjana fluks magnet ulang-alik dalam teras stator.',
        speedPct: 0,
        switchClosed: null,
        highlightPart: 'lilitan-utama',
        keyTakeaway: 'Tiada suis empar atau pemuat diperlukan dalam motor ini.',
      },
      {
        stepNumber: 2,
        title: 'Aruhan Arus pada Gelang Tembaga',
        description: 'Fluks magnet yang berubah-ubah merentasi gelang tembaga (shading pole) pada hujung kutub stator lalu mencipta arus teraruh (induksi).',
        speedPct: 20,
        switchClosed: null,
        highlightPart: 'gelang-tembaga',
        keyTakeaway: 'Gelang tembaga bertindak sebagai litar sekunder tertutup.',
      },
      {
        stepNumber: 3,
        title: 'Kelewatan Fasa Fluks (Phase-Shifted Flux)',
        description: 'Arus teraruh dalam gelang tembaga menentang perubahan fluks asal, menyebabkan fasa fluks di bahagian kutub berteduh dilewatkan berbanding bahagian tidak berteduh.',
        speedPct: 55,
        switchClosed: null,
        highlightPart: 'fasa-lewat',
        keyTakeaway: 'Peralihan fluks dari kutub tidak berteduh ke kutub berteduh menghasilkan medan berputar lemah.',
      },
      {
        stepNumber: 4,
        title: 'Putaran Berterusan Rotor Sangkar Tupai',
        description: 'Medan berputar lemah tersebut memulakan putaran rotor sangkar tupai dan putaran akan berterusan selagi bekalan kuasa AU diberikan.',
        speedPct: 100,
        switchClosed: null,
        highlightPart: 'rotor-berputar',
        keyTakeaway: 'Sesuai untuk beban ringan seperti kipas meja, pam air kecil & jam elektrik.',
      },
    ],
  },
  {
    id: 'repulsion-cycle',
    title: 'Prinsip Tolakan Kutub Serupa (Motor Tolakan)',
    motorType: 'Motor Tolakan (Repulsion Motor)',
    pdfRef: 'Rujukan Nota: Halaman 27',
    refImageUrl: '/assets/pdf-images/rajah_tolakan.jpg',
    refImageCaption: 'Rajah Asal PDF: First Half Period & Second Half Period',
    steps: [
      {
        stepNumber: 1,
        title: 'Separuh Tempoh Pertama Bekalan AU',
        description: 'Bekalan AU membentuk kutub Utara (N) di sebelah kiri dan Selatan (S) di sebelah kanan stator. Fluks ini mengaruh arus dalam pemutar berbelit.',
        speedPct: 35,
        switchClosed: null,
        highlightPart: 'tempoh-1',
        keyTakeaway: 'Pemutar menggunakan lilitan berbelit dan berus seperti motor DC.',
      },
      {
        stepNumber: 2,
        title: 'Penolakan Kutub Serupa (N tolak N)',
        description: 'Kutub magnet yang teraruh pada pemutar adalah serupa dengan kutub stator bersebelahan (North tolak North). Interaksi ini mencipta tork elektromagnet yang kuat.',
        speedPct: 70,
        switchClosed: null,
        highlightPart: 'tolakan',
        keyTakeaway: 'Menghasilkan daya kilas permulaan dan kendalian yang tinggi.',
      },
      {
        stepNumber: 3,
        title: 'Separuh Tempoh Kedua Bekalan AU',
        description: 'Apabila kekutuban AU bertukar (stator menjadi S di kiri dan N di kanan), arah arus teraruh dalam pemutar turut bertukar serentak, mengekalkan daya tolakan pada arah putaran yang sama.',
        speedPct: 100,
        switchClosed: null,
        highlightPart: 'tempoh-2',
        keyTakeaway: 'Arah putaran kekal konsisten merentasi kedua-dua kitaran AU.',
      },
    ],
  },
];

export const NAMEPLATE_SPECS: NameplateSpec[] = [
  {
    id: 'voltan',
    label: 'Voltan',
    symbol: 'V / V~',
    description: 'Voltan bekalan yang diperlukan untuk mengendalikan motor.',
    example: '230V, 240V atau 115/230V',
  },
  {
    id: 'arus',
    label: 'Arus Penuh Beban',
    symbol: 'A / FLA',
    description: 'Arus penuh beban (Full Load Amps - FLA) yang ditarik oleh motor semasa beban penuh.',
    example: '12.53 A atau 13.6 / 6.8 A',
  },
  {
    id: 'kuasa',
    label: 'Kuasa Keluaran',
    symbol: 'kW / HP',
    description: 'Kuasa keluaran mekanikal motor dalam kilowatt (kW) atau kuasa kuda (HP).',
    example: '1 HP atau 2.2 kW',
  },
  {
    id: 'kelajuan',
    label: 'Kelajuan Putaran',
    symbol: 'RPM',
    description: 'Kelajuan putaran aci motor pada keadaan beban penuh.',
    example: '1440 RPM, 1725 RPM, 2800 RPM',
  },
  {
    id: 'frekuensi',
    label: 'Frekuensi Bekalan',
    symbol: 'Hz',
    description: 'Frekuensi arus ulang-alik bekalan yang sesuai bagi motor.',
    example: '50 Hz atau 60 Hz',
  },
  {
    id: 'pf',
    label: 'Faktor Kuasa',
    symbol: 'PF / Cos φ',
    description: 'Hubungan antara kuasa sebenar dan kuasa ketara yang menunjukkan kecekapan penggunaan elektrik.',
    example: 'Cos φ: 0.95',
  },
  {
    id: 'penebat',
    label: 'Peringkat Penebat',
    symbol: 'Insul. Class / I.Cl',
    description: 'Menunjukkan ketahanan bahan penebat belitan motor terhadap haba.',
    example: 'Kelas B, Kelas F',
  },
  {
    id: 'ip',
    label: 'Perlindungan (IP Rating)',
    symbol: 'IP',
    description: 'Peringkat perlindungan kerangka motor daripada kemasukan habuk dan air.',
    example: 'IP54, IP55',
  },
  {
    id: 'siri',
    label: 'Nombor Siri / Model',
    symbol: 'Model / Ser. No.',
    description: 'Nombor pengenalan unik bagi model dan unit produk motor.',
    example: 'FM 140156 / FAY90L2',
  },
];

export const NAMEPLATE_CASES: NameplateCaseStudy[] = [
  {
    id: 'plate-1',
    title: 'Contoh Plat 1: Pam Empar Monoset (PANYCOM)',
    brand: 'PANYCOM',
    motorLabel: 'CENTRIFUGAL MONOSET PUMP',
    pdfPage: 'Halaman 38',
    plateImageUrl: '/assets/pdf-images/plat_1_panycom.jpg',
    specs: [
      { label: 'Fasa & Bekalan', value: '1 PHASE, 240 VOLT, 50 Hz' },
      { label: 'Bilangan Kutub', value: '2-POLE' },
      { label: 'Kelajuan', value: '2800 RPM' },
      { label: 'Kelas Penebat', value: 'INSUL. CLASS "B"' },
      { label: 'Tugas & Kerangka', value: 'DUTY: S1, TEFC' },
      { label: 'Sambungan Belitan', value: 'CSR (Capacitor Start-Run)' },
      { label: 'Voltan Pemuat Larian', value: 'CAP. RUN 440 V' },
    ],
    extraNotes: [
      'TEFC = Totally Enclosed Fan Cooled (bertutup sepenuhnya dengan kipas penyejuk).',
      'CSR = Capacitor Start-Run (Mula Pemuat, Larian Pemuat).',
    ],
    question: 'Berdasarkan Contoh Plat 1, kenal pasti bekalan elektrik yang diperlukan, jenis sambungan belitan, kelajuan beban penuh, dan kelas penebat motor ini.',
    hint: 'Semak baris spesifikasi fasa/voltan/frekuensi di bahagian atas plat serta kotak SPEED, INSUL. CLASS dan WINDING CONN.',
    steps: [
      {
        title: 'Langkah 1: Semak Spesifikasi Bekalan',
        content: 'Baris utama plat mencatatkan "1 PHASE, 240 VOLT, 2-POLE, 50 Hz". Ini sepadan dengan piawaian bekalan satu fasa 240V / 50Hz di Malaysia.',
      },
      {
        title: 'Langkah 2: Kenal Pasti Kelajuan & Kelas Penebat',
        content: 'Ruangan SPEED menunjukkan 2800 RPM (tipikal bagi motor 2-kutub 50Hz) manakala INSUL. CLASS ialah Kelas "B".',
      },
      {
        title: 'Langkah 3: Tentukan Jenis Belitan',
        content: 'Ruangan WINDING CONN. bertanda CSR, menandakan motor jenis Capacitor Start-Run dengan kapasitor larian berkadar 440 V.',
      },
    ],
    finalAnswer: 'Bekalan: 1 Fasa 240V / 50Hz · Kelajuan: 2800 RPM · Penebat: Kelas B · Belitan: CSR (Mula Pemuat, Larian Pemuat).',
  },
  {
    id: 'plate-2',
    title: 'Contoh Plat 2: Motor Aruhan Dwi-Voltan (FM 140156)',
    brand: 'ISO9001 CE',
    motorLabel: 'SINGLE PHASE INDUCTION MOTOR',
    pdfPage: 'Halaman 39',
    plateImageUrl: '/assets/pdf-images/plat_2_fm140156.jpg',
    specs: [
      { label: 'Model', value: 'FM 140156' },
      { label: 'No. Siri', value: 'FM 14015624040001' },
      { label: 'Kuasa', value: '1 HP' },
      { label: 'Voltan', value: '115 / 230 V (PH-1)' },
      { label: 'Arus Penuh (FLA)', value: '13.6 / 6.8 A' },
      { label: 'Frekuensi & Kelajuan', value: '60 Hz · 1725 RPM' },
      { label: 'Kelas Penebat & Suhu', value: 'INS - F · AMB 40°C' },
      { label: 'Putaran', value: 'ROT-CW-CCW' },
    ],
    extraNotes: [
      'Nota pendawaian pada plat: "CHANGED FROM CCW TO CW IS THE EXCHANGE OF 6 AND 8".',
      'SF-1.15 (Service Factor 1.15), DUTY-CONT (Kendalian berterusan), ENC-TEFC.',
    ],
    question: 'Hitung kuasa motor Contoh Plat 2 dalam Watt (W) dan kW menggunakan formula dalam nota, serta nyatakan arus FLA jika disambungkan kepada bekalan 230V.',
    hint: 'Gunakan penukaran tepat dalam nota (1 HP = 745.7 W) dan padankan voltan lebih tinggi (230V) dengan nilai FLA yang lebih rendah.',
    steps: [
      {
        title: 'Langkah 1: Tukarkan Kuasa 1 HP kepada Watt & kW',
        content: 'Daripada plat, kuasa motor ialah 1 HP. Merujuk nota halaman 5, 1 HP = 745.7 W.',
        formula: '1 HP × 745.7 W/HP = 745.7 W = 0.7457 kW',
      },
      {
        title: 'Langkah 2: Padankan Voltan 230V dengan Arus FLA',
        content: 'Plat menyenaraikan VOLT-115/230V dan FLA-13.6/6.8A mengikut urutan sepadan. Pada 115V arus ialah 13.6A, manakala pada 230V arus ialah 6.8A.',
      },
      {
        title: 'Langkah 3: Semak Cara Menukar Arah Putaran',
        content: 'Nota bawah plat menyatakan arah CCW ke CW ditukar dengan menyaling tukar punca 6 dan 8, selaras dengan prinsip menukar satu belitan sahaja.',
      },
    ],
    finalAnswer: 'Kuasa = 745.7 W (0.7457 kW) · Arus FLA pada 230V = 6.8 A · Penebat Kelas F pada 60Hz (1725 RPM).',
  },
  {
    id: 'plate-3',
    title: 'Contoh Plat 3: Motor Aruhan FASCO (FAY90L2)',
    brand: 'FASCO',
    motorLabel: 'SINGLE PHASE INDUCTION MOTOR',
    pdfPage: 'Halaman 40',
    plateImageUrl: '/assets/pdf-images/plat_3_fasco.jpg',
    specs: [
      { label: 'Jenis / Model', value: 'FAY90L2' },
      { label: 'Voltan & Frekuensi', value: '240 V~ · 50 Hz' },
      { label: 'Kuasa', value: '2.2 kW' },
      { label: 'Arus Penuh', value: '12.53 A' },
      { label: 'Kelajuan', value: '2800 RPM' },
      { label: 'Faktor Kuasa (Cos φ)', value: '0.95' },
      { label: 'Perlindungan & Penebat', value: 'IP 55 · I.Cl F' },
      { label: 'Pemuat & Pelindung', value: 'C1: 55 µF · Protector: 15 A' },
      { label: 'Galas & Berat', value: 'DE/NDE 6205/6203 · 17.4 Kg' },
      { label: 'No. Siri & Kadaran', value: '290808 0355 · Rating S1' },
    ],
    extraNotes: [
      'Plat ini memaparkan kesemua 9 parameter spesifikasi plat nama motor satu fasa yang dipelajari.',
    ],
    question: 'Berdasarkan Contoh Plat 3 (FASCO FAY90L2), tukarkan kuasa 2.2 kW kepada unit Horsepower (HP), dan nyatakan nilai Faktor Kuasa serta penarafan IP motor tersebut.',
    hint: 'Bahagikan nilai kuasa dalam kW (2.2 kW) dengan 0.7457 kW bagi setiap 1 HP, kemudian baca medan Cos φ dan IP pada plat.',
    steps: [
      {
        title: 'Langkah 1: Tukar 2.2 kW kepada Watt dan HP',
        content: '2.2 kW bersamaan 2200 W. Bahagikan dengan 745.7 W untuk mendapatkan kuasa kuda (HP).',
        formula: 'HP = 2200 W ÷ 745.7 W = 2.95 HP (≈ 3 HP)',
      },
      {
        title: 'Langkah 2: Baca Faktor Kuasa & Perlindungan IP',
        content: 'Medan Cos φ menunjukkan 0.95 (kecekapan penggunaan kuasa elektrik yang baik), dan medan IP menunjukkan IP55 (perlindungan daripada habuk dan pancutan air).',
      },
      {
        title: 'Langkah 3: Semak Kesesuaian Had Beban',
        content: 'Dengan kuasa 2.95 HP (< 3 HP dan jauh di bawah had lazim 8 kW), motor ini berada dalam julat tipikal motor satu fasa dengan pelindung 15A dan pemuat 55 µF.',
      },
    ],
    finalAnswer: 'Kuasa ≈ 2.95 HP (2200 W) · Faktor Kuasa (Cos φ) = 0.95 · Perlindungan = IP55 · Penebat = Kelas F.',
  },
];

export const REAL_WORLD_APPLICATIONS: ApplicationEntry[] = [
  { id: 'app-1', device: 'Gergaji Bulat', motorName: 'Motor Fasa Belah Mula Rintangan', category: 'Fasa Belah', requirement: 'Kelajuan tetap dengan daya kilas permulaan rendah', torqueLevel: 'Rendah' },
  { id: 'app-2', device: 'Penyembur Udara', motorName: 'Motor Fasa Belah Mula Rintangan', category: 'Fasa Belah', requirement: 'Kelajuan kendalian yang tetap', torqueLevel: 'Rendah' },
  { id: 'app-3', device: 'Pengilat Logam', motorName: 'Motor Fasa Belah Mula Rintangan', category: 'Fasa Belah', requirement: 'Kelajuan putaran tetap bagi kemasan permukaan', torqueLevel: 'Rendah' },
  { id: 'app-4', device: 'Pencanai', motorName: 'Motor Fasa Belah Mula Rintangan', category: 'Fasa Belah', requirement: 'Kelajuan malar tanpa beban permulaan berat', torqueLevel: 'Rendah' },
  { id: 'app-5', device: 'Pam Air', motorName: 'Motor Fasa Belah Mula Pemuat', category: 'Fasa Belah', requirement: 'Tork permulaan sederhana hingga tinggi', torqueLevel: 'Tinggi' },
  { id: 'app-6', device: 'Pemampat (Compressor)', motorName: 'Motor Fasa Belah Mula Pemuat', category: 'Fasa Belah', requirement: 'Tork permulaan tinggi melawan tekanan awal', torqueLevel: 'Tinggi' },
  { id: 'app-7', device: 'Mesin Basuh', motorName: 'Motor Fasa Belah Mula Pemuat', category: 'Fasa Belah', requirement: 'Tork permulaan sederhana hingga tinggi', torqueLevel: 'Tinggi' },
  { id: 'app-8', device: 'Peralatan Penyejukan', motorName: 'Motor Fasa Belah Mula Pemuat', category: 'Fasa Belah', requirement: 'Tork permulaan tinggi dan operasi stabil', torqueLevel: 'Tinggi' },
  { id: 'app-9', device: 'Kipas Siling & Kipas Angin', motorName: 'Motor Fasa Belah Mula Pemuat Tetap', category: 'Fasa Belah', requirement: 'Beban tetap sepanjang operasi tanpa perubahan mendadak', torqueLevel: 'Rendah' },
  { id: 'app-10', device: 'Mesin Pengisar Kopi', motorName: 'Motor Fasa Belah Mula Pemuat Tetap', category: 'Fasa Belah', requirement: 'Beban ringan hingga sederhana yang tetap', torqueLevel: 'Rendah' },
  { id: 'app-11', device: 'Pam Air Domestik', motorName: 'Motor Fasa Belah Mula Pemuat Tetap', category: 'Fasa Belah', requirement: 'Operasi beban berterusan tetap untuk kediaman', torqueLevel: 'Rendah' },
  { id: 'app-12', device: 'Ventilator Sistem HVAC', motorName: 'Motor Fasa Belah Mula Pemuat Tetap', category: 'Fasa Belah', requirement: 'Pengudaraan berterusan dengan beban udara tetap', torqueLevel: 'Rendah' },
  { id: 'app-13', device: 'Mesin Basuh Automatik', motorName: 'Motor Fasa Belah Mula Pemuat, Larian Pemuat', category: 'Fasa Belah', requirement: 'Dimulakan dengan beban dan memerlukan tork malar', torqueLevel: 'Tinggi' },
  { id: 'app-14', device: 'Pengadun Makanan Industri Ringan', motorName: 'Motor Fasa Belah Mula Pemuat, Larian Pemuat', category: 'Fasa Belah', requirement: 'Dimulakan dengan beban adukan serta hidup DOL', torqueLevel: 'Tinggi' },
  { id: 'app-15', device: 'Pemampat Udara Kecil', motorName: 'Motor Fasa Belah Mula Pemuat, Larian Pemuat', category: 'Fasa Belah', requirement: 'Daya kilas permulaan tinggi dan malar ketika larian', torqueLevel: 'Tinggi' },
  { id: 'app-16', device: 'Mesin Tekstil & Mesin Cetak', motorName: 'Motor Tolakan', category: 'Penukartertib', requirement: 'Daya kilas tinggi ketika bermula dan kendalian', torqueLevel: 'Tinggi' },
  { id: 'app-17', device: 'Peralatan Dobi & Pam Petrol', motorName: 'Motor Tolakan', category: 'Penukartertib', requirement: 'Tork tinggi dengan arus dan kuasa rendah', torqueLevel: 'Tinggi' },
  { id: 'app-18', device: 'Pengisar (Blender) & Pengering Rambut', motorName: 'Motor Siri / Motor Semesta', category: 'Penukartertib', requirement: 'Kelajuan tinggi dan boleh beroperasi dengan AC atau DC', torqueLevel: 'Tinggi' },
  { id: 'app-19', device: 'Vakum & Gerudi Elektrik', motorName: 'Motor Siri / Motor Semesta', category: 'Penukartertib', requirement: 'Daya kilas, arus dan kuasa tinggi; laju apabila beban kurang', torqueLevel: 'Tinggi' },
  { id: 'app-20', device: 'Kipas Meja & Kipas Penyejuk', motorName: 'Motor Kutub Terteduh', category: 'Kutub Terteduh', requirement: 'Binaan ringkas dengan daya kilas permulaan rendah', torqueLevel: 'Rendah' },
  { id: 'app-21', device: 'Pemampat Peti Sejuk Kecil & Pam Air Kecil', motorName: 'Motor Kutub Terteduh', category: 'Kutub Terteduh', requirement: 'Saiz kecil dan kuasa rendah', torqueLevel: 'Rendah' },
  { id: 'app-22', device: 'Projektor Lama', motorName: 'Motor Kutub Terteduh', category: 'Kutub Terteduh', requirement: 'Pemacu peralatan rumah kuasa rendah', torqueLevel: 'Rendah' },
  { id: 'app-23', device: 'Jam Elektrik', motorName: 'Motor Segerak', category: 'Segerak', requirement: 'Ketepatan kelajuan segerak (Ns = Nr) mengikut frekuensi', torqueLevel: 'Rendah' },
  { id: 'app-24', device: 'Pemacu Kaset & Pemain Piringan Hitam', motorName: 'Motor Segerak', category: 'Segerak', requirement: 'Kelajuan rakaman/main balik audio stabil tidak bergantung beban', torqueLevel: 'Rendah' },
];

export const MOTOR_ADVANTAGES: ProConItem[] = [
  {
    title: 'Reka bentuk ringkas',
    detail: 'Komponen kurang berbanding motor 3 fasa, jadi lebih mudah diselenggara.',
  },
  {
    title: 'Kos lebih murah',
    detail: 'Harga lebih murah kerana tidak memerlukan sistem bekalan 3 fasa.',
  },
  {
    title: 'Mudah didapati',
    detail: 'Meluas digunakan di rumah atau bengkel kecil menggunakan bekalan domestik.',
  },
  {
    title: 'Saiz kompak',
    detail: 'Dimensi fizikal lebih kecil daripada motor 3 fasa.',
  },
  {
    title: 'Penyelenggaraan mudah',
    detail: 'Komponen dan unit motor mudah diganti serta diperbaiki.',
  },
];

export const MOTOR_DISADVANTAGES: ProConItem[] = [
  {
    title: 'Kecekapan lebih rendah',
    detail: 'Banyak tenaga elektrik hilang sebagai haba semasa operasi.',
  },
  {
    title: 'Kuasa terhad',
    detail: 'Sesuai untuk beban ringan hingga sederhana sahaja (biasanya < 3 HP; lazimnya dihadkan sehingga 8 kW).',
  },
  {
    title: 'Getaran & bunyi lebih tinggi',
    detail: 'Disebabkan tork tidak sekata yang menyebabkan operasi kurang lancar.',
  },
  {
    title: 'Sukar memulakan pusingan sendiri',
    detail: 'Memerlukan komponen tambahan seperti kapasitor atau lilitan pemula untuk menghasilkan medan berputar.',
  },
  {
    title: 'Kurang tahan untuk operasi berterusan berat',
    detail: 'Tidak sesuai digunakan dalam industri berat atau aplikasi beban tinggi.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topicTag: 'Pengenalan',
    question: 'Apakah fungsi asas sesebuah motor elektrik?',
    options: [
      'Menukarkan tenaga mekanikal kepada tenaga elektrik',
      'Menukarkan tenaga elektrik kepada tenaga mekanikal',
      'Menukarkan arus ulang-alik kepada arus terus',
      'Menyimpan tenaga elektrik dalam bentuk medan elektrostatik',
    ],
    correctIndex: 1,
    explanation: 'Menurut nota halaman 5, motor elektrik ialah mesin yang menukarkan tenaga elektrik kepada tenaga mekanikal.',
  },
  {
    id: 2,
    topicTag: 'Kuasa & Unit',
    question: 'Berapakah nilai persamaan kuasa bagi 1 Horsepower (1 HP) dalam unit Watt dan kilowatt?',
    options: [
      '1 HP = 500 W = 0.5 kW',
      '1 HP = 745.7 W = 0.7457 kW',
      '1 HP = 1000 W = 1.0 kW',
      '1 HP = 800 W = 0.8 kW',
    ],
    correctIndex: 1,
    explanation: 'Nota halaman 5 menyatakan dengan tepat bahawa 1 HP = 745.7 W dan 745.7 W = 0.7457 kW.',
  },
  {
    id: 3,
    topicTag: 'Pengenalan Motor AU',
    question: 'Berapakah bekalan piawai dan had kuasa lazim bagi motor aruhan satu fasa yang dinyatakan dalam nota?',
    options: [
      '415V / 50Hz dan dihadkan sehingga 15 kW',
      '110V / 60Hz dan dihadkan sehingga 2 kW',
      '240V / 50Hz dan lazimnya dihadkan sehingga 8 kW sahaja',
      '24V DC dan dihadkan sehingga 5 kW',
    ],
    correctIndex: 2,
    explanation: 'Nota halaman 3 menyatakan motor aruhan fasa tunggal dikendalikan menggunakan bekalan 240V / 50Hz dan lazimnya dihadkan sehingga 8 kW sahaja.',
  },
  {
    id: 4,
    topicTag: 'Binaan Pemegun',
    question: 'Apakah perbezaan fungsi antara belitan pemula dan belitan larian pada pemegun?',
    options: [
      'Belitan pemula menentukan kelajuan; belitan larian menentukan arah pusingan',
      'Belitan pemula menentukan arah pusingan; belitan larian menentukan kelajuan pusingan motor',
      'Kedua-dua belitan hanya aktif ketika motor dihentikan',
      'Belitan pemula menyejukkan rotor; belitan larian mengurangkan bunyi',
    ],
    correctIndex: 1,
    explanation: 'Menurut halaman 7, belitan pemula berfungsi menentukan arah pusingan motor manakala belitan larian berfungsi menentukan kelajuan pusingan motor.',
  },
  {
    id: 5,
    topicTag: 'Binaan Pemutar',
    question: 'Apakah bahan yang digunakan untuk membina palang pengalir dan teras pemutar sangkar tupai?',
    options: [
      'Palang keluli tahan karat dalam teras plastik penebat',
      'Palang karbon dalam teras tembaga padu',
      'Palang pengalir kuprum atau aluminium dalam teras keluli berlamina',
      'Palang besi tuang dalam teras getah sintetik',
    ],
    correctIndex: 2,
    explanation: 'Halaman 8 menerangkan pemutar berbentuk silinder dibina daripada palang pengalir kuprum atau aluminium yang diisi ke dalam lubang teras pemutar keluli berlamina.',
  },
  {
    id: 6,
    topicTag: 'Suis Empar',
    question: 'Bagaimanakah keadaan suis empar ketika motor tidak bekerja (pegun) dan apabila motor telah bekerja mencapai 70%–80% kelajuan penuh?',
    options: [
      'Terbuka ketika pegun, dan tertutup apabila mencapai 70%–80% kelajuan penuh',
      'Tertutup (hidup) ketika pegun, dan terbuka apabila mencapai 70%–80% kelajuan penuh',
      'Sentiasa tertutup sepanjang masa operasi motor',
      'Sentiasa terbuka kecuali apabila butang henti ditekan',
    ],
    correctIndex: 1,
    explanation: 'Halaman 9 & 19 menjelaskan dalam keadaan biasa (motor tidak bekerja) suis empar tertutup (hidup), dan daya empar akan membukanya apabila motor mencapai 70%–80% kelajuan penuh.',
  },
  {
    id: 7,
    topicTag: 'Prinsip Kendalian',
    question: 'Antara berikut, pernyataan manakah yang tepat menggambarkan Konsep Aruhan bagi motor AU?',
    options: [
      'Motor segerak yang sentiasa mempunyai kelajuan rotor sama tepat dengan kelajuan medan stator',
      'Motor tidak segerak di mana kuasa dibekalkan kepada rotor melalui aruhan elektromagnet antara stator dan rotor',
      'Motor yang hanya boleh menggunakan bateri arus terus sahaja',
      'Motor yang tidak memerlukan medan magnet pada stator',
    ],
    correctIndex: 1,
    explanation: 'Halaman 14 menyatakan konsep aruhan ialah motor tidak segerak di mana kuasa dibekalkan kepada rotor melalui aruhan elektromagnet, berputar akibat daya magnet antara stator pegun dan rotor berputar.',
  },
  {
    id: 8,
    topicTag: 'Motor Fasa Belah',
    question: 'Apakah kaedah yang betul untuk menyongsangkan arah putaran Motor Fasa Belah Mula Pemuat Larian Pemuat?',
    options: [
      'Menukar punca bekalan L dan N pada palam utama sahaja',
      'Mengubah sambungan kedua-dua belitan pergerakan dan belitan permulaan serentak',
      'Mengubah sambungan belitan pergerakan ATAU belitan permulaan sahaja (tidak kedua-duanya sekali)',
      'Menanggalkan suis empar daripada aci rotor',
    ],
    correctIndex: 2,
    explanation: 'Halaman 23 menegaskan bahawa untuk menyongsangkan arah putaran motor, sambungan belitan pergerakan atau belitan permulaan perlulah diubah (tidak kedua-duanya sekali).',
  },
  {
    id: 9,
    topicTag: 'Motor Penukartertib',
    question: 'Apakah prinsip kerja utama bagi Motor Tolakan (Repulsion Motor)?',
    options: [
      'Kelewatan fasa fluks oleh gelang tembaga pada kutub stator',
      'Penolakan kutub magnet yang serupa (North tolak North) antara fluks stator dan pemutar berbelit',
      'Penguncian rotor pada kelajuan segerak Ns = Nr',
      'Penggunaan dua pemuat secara selari tanpa berus karbon',
    ],
    correctIndex: 1,
    explanation: 'Halaman 27 menerangkan motor tolakan berfungsi berdasarkan prinsip penolakan kutub yang serupa (North tolak North) menggunakan pemutar berbelit dan berus seperti motor DC.',
  },
  {
    id: 10,
    topicTag: 'Motor Universal',
    question: 'Mengapakah Motor Siri / Motor Semesta dinamakan "Universal Motor" dan apakah ciri kelajuannya?',
    options: [
      'Kerana ia boleh beroperasi pada AC atau DC, dan kelajuannya bertambah jika beban dikurangkan',
      'Kerana ia hanya digunakan di Eropah dan kelajuannya sentiasa malar',
      'Kerana ia tidak mempunyai belitan dan kelajuannya menurun jika beban dikurangkan',
      'Kerana ia menggunakan tiga fasa dan mempunyai arus permulaan rendah',
    ],
    correctIndex: 0,
    explanation: 'Halaman 29 menyatakan Motor AC Universal boleh beroperasi dengan arus ulang-alik (AC) atau arus terus (DC), dan cirinya sama dengan motor siri AT iaitu kelajuan bertambah jika beban dikurangkan.',
  },
  {
    id: 11,
    topicTag: 'Motor Kutub Terteduh',
    question: 'Apakah peranan gelang tembaga pada kutub stator dalam Motor Kutub Terteduh (Shaded Pole Motor)?',
    options: [
      'Meningkatkan kuasa motor melebihi 8 kW',
      'Mencipta arus teraruh yang melewatkan fasa fluks untuk menghasilkan medan berputar lemah',
      'Menyongsangkan arah putaran motor secara automatik',
      'Memutuskan bekalan kuasa apabila suhu melebihi Kelas F',
    ],
    correctIndex: 1,
    explanation: 'Halaman 32 menjelaskan gelang tembaga mencipta arus teraruh (induksi) yang melewatkan fasa fluks, menghasilkan kesan medan berputar lemah bagi memulakan putaran rotor sangkar tupai.',
  },
  {
    id: 12,
    topicTag: 'Motor Segerak',
    question: 'Mengapakah Motor Segerak satu fasa sangat sesuai digunakan pada jam elektrik dan pemain piringan hitam?',
    options: [
      'Kerana ia mempunyai daya kilas permulaan paling tinggi',
      'Kerana ia boleh bermula sendiri tanpa sebarang bantuan',
      'Kerana rotornya berputar pada kelajuan segerak (Ns = Nr) yang stabil dan tidak bergantung kepada beban',
      'Kerana ia menarik arus dan kuasa yang sangat tinggi',
    ],
    correctIndex: 2,
    explanation: 'Halaman 36 menyatakan motor segerak berputar pada kelajuan sama dengan frekuensi bekalan dan bilangan kutub (Ns = Nr), menjadikannya ideal untuk kelajuan stabil seperti jam elektrik dan peralatan audio.',
  },
  {
    id: 13,
    topicTag: 'Spesifikasi Plat Nama',
    question: 'Pada plat nama motor satu fasa, apakah maksud "Peringkat Penebat (Insulation Class)" seperti Kelas B atau Kelas F?',
    options: [
      'Peringkat perlindungan motor daripada habuk dan pancutan air',
      'Ketahanan bahan penebat motor terhadap haba',
      'Arus penuh beban (FLA) yang ditarik oleh motor',
      'Nisbah antara kuasa sebenar dan kuasa ketara',
    ],
    correctIndex: 1,
    explanation: 'Halaman 37 menerangkan Peringkat Penebat (Insulation Class) menunjukkan ketahanan penebat motor terhadap haba (contohnya Kelas B, F), manakala perlindungan habuk dan air ialah IP Rating.',
  },
  {
    id: 14,
    topicTag: 'Ciri-ciri Motor AC 1 Fasa',
    question: 'Merujuk jadual Ciri-ciri Motor AC 1 Fasa (halaman 42–43), jenis motor manakah yang mempunyai Daya Kilas TINGGI, Arus TINGGI, dan Kuasa TINGGI?',
    options: [
      'Motor Fasa Belah Mula Rintangan dan Motor Kutub Terteduh',
      'Motor Fasa Belah Mula Pemuat dan Motor Tolakan',
      'Motor Siri dan Motor Semesta',
      'Motor Segerak dan Motor Pemuat Tetap',
    ],
    correctIndex: 2,
    explanation: 'Jadual halaman 43 menunjukkan hanya Motor Siri (bil. 6) dan Motor Semesta (bil. 7) yang mempunyai ketiga-tiga ciri Tinggi bagi Daya Kilas, Arus, dan Kuasa.',
  },
  {
    id: 15,
    topicTag: 'Kelebihan & Kekurangan',
    question: 'Manakah antara berikut merupakan KEKURANGAN utama motor elektrik satu fasa berbanding motor tiga fasa?',
    options: [
      'Saiznya terlalu besar dan kosnya sangat mahal',
      'Komponennya lebih banyak dan sukar didapati untuk rumah',
      'Kecekapan lebih rendah, getaran/bunyi lebih tinggi, dan sukar memulakan pusingan sendiri tanpa komponen tambahan',
      'Tidak boleh digunakan dengan bekalan elektrik domestik',
    ],
    correctIndex: 2,
    explanation: 'Halaman 41 menyenaraikan kekurangan motor satu fasa termasuk kecekapan lebih rendah (hilang haba), kuasa terhad (< 3 HP), getaran & bunyi lebih tinggi, sukar bermula sendiri, dan kurang tahan operasi berterusan berat.',
  },
];

export const SEE20132_MINDMAP: MindMapNode = {
  id: 'see-root',
  label: 'SEE20132: Motor Elektrik Satu Fasa',
  summary:
    'Topik 2: Pemasangan dan Kawalan Motor — merangkumi 6 hasil pembelajaran (1.1 hingga 1.6) daripada binaan asas, prinsip kendalian, jenis motor, spesifikasi plat nama, aplikasi, dan kelebihan/kekurangan.',
  points: [
    'Mesin yang menukarkan tenaga elektrik kepada tenaga mekanikal.',
    'Bekalan piawai AU satu fasa: 240V / 50Hz dengan had lazim sehingga 8 kW.',
    'Penukaran unit kuasa tepat: 1 HP = 745.7 W = 0.7457 kW.',
  ],
  page: 1,
  colorIndex: 0,
  moduleTarget: 'pengenalan',
  children: [
    {
      id: 'mm-1',
      label: '1.1 Bahagian Utama & Fungsi',
      summary: 'Komponen teras motor AU satu fasa yang menjana medan magnet berputar, putaran rotor, dan pemutusan automatik belitan pemula.',
      points: [
        'Terdiri daripada Pemegun (Stator), Pemutar (Rotor Sangkar Tupai), dan Suis Empar.',
        'Dilengkapi komponen sokongan: Kotak punca, Aci, Galas bebola, Kipas, dan Kuk.',
      ],
      page: 4,
      colorIndex: 0,
      moduleTarget: 'pengenalan',
      children: [
        {
          id: 'mm-1-1',
          label: 'Pemegun (Stator)',
          summary: 'Membekalkan medan magnet berputar melalui Belitan Pemula (arah pusingan) dan Belitan Larian (kelajuan pusingan).',
          points: [
            'Belitan pemula & belitan larian disambung secara selari ke bekalan.',
            'Belitan pemula menentukan arah pusingan; belitan larian menentukan kelajuan.',
          ],
          page: 7,
          colorIndex: 0,
          moduleTarget: 'pengenalan',
          children: [],
        },
        {
          id: 'mm-1-2',
          label: 'Pemutar Sangkar Tupai',
          summary: 'Silinder keluli berlamina dengan palang pengalir kuprum atau aluminium.',
          points: [
            'Palang kuprum/aluminium diisi ke dalam teras keluli berlamina membentuk sangkar tupai.',
          ],
          page: 8,
          colorIndex: 0,
          moduleTarget: 'pengenalan',
          children: [],
        },
        {
          id: 'mm-1-3',
          label: 'Suis Empar',
          summary: 'Bertindak dengan daya empar — tertutup ketika pegun dan terbuka apabila motor mencapai 70%–80% kelajuan penuh.',
          points: [
            'Dipasang pada bahagian pemutar; mempunyai sesentuh tetap dan bergerak.',
          ],
          page: 9,
          colorIndex: 0,
          moduleTarget: 'pengenalan',
          children: [],
        },
      ],
    },
    {
      id: 'mm-2',
      label: '1.2 Prinsip Kendalian',
      summary: 'Dua konsep utama operasi motor AU satu fasa: Konsep Segerak dan Konsep Aruhan.',
      points: [
        'Motor AU satu fasa tidak boleh berputar tanpa bantuan medan magnet berputar.',
      ],
      page: 11,
      colorIndex: 1,
      moduleTarget: 'simulator',
      children: [
        {
          id: 'mm-2-1',
          label: 'Konsep Segerak (Ns = Nr)',
          summary: 'Kelajuan malar, tidak boleh bergerak sendiri dan perlukan penggerak luar/dalam.',
          points: [
            'Mempunyai bahagian pemegun (medan berputar) dan pemutar (medan malar).',
          ],
          page: 13,
          colorIndex: 1,
          moduleTarget: 'simulator',
          children: [],
        },
        {
          id: 'mm-2-2',
          label: 'Konsep Aruhan',
          summary: 'Motor tidak segerak; kuasa dibekalkan ke rotor melalui aruhan elektromagnet.',
          points: [
            'Putaran terhasil daripada daya magnet antara stator pegun dan rotor berputar.',
          ],
          page: 14,
          colorIndex: 1,
          moduleTarget: 'simulator',
          children: [],
        },
      ],
    },
    {
      id: 'mm-3',
      label: '1.3 Jenis-Jenis Motor 1 Fasa',
      summary: 'Empat keluarga besar merangkumi 9 jenis motor dalam jadual ciri-ciri halaman 42–43.',
      points: [
        'Fasa Belah (4 jenis), Penukartertib (Tolakan, Siri, Semesta), Kutub Terteduh, dan Segerak.',
      ],
      page: 15,
      colorIndex: 2,
      moduleTarget: 'jenis-kalkulator',
      children: [
        {
          id: 'mm-3-1',
          label: 'Motor Aruhan Fasa Belah',
          summary: 'Mula Rintangan, Mula Pemuat, Pemuat Tetap, dan Mula Pemuat Larian Pemuat (2 pemuat, hidup DOL).',
          points: [
            'Tukar satu belitan sahaja (pemula ATAU larian) untuk menyongsangkan arah putaran.',
          ],
          page: 16,
          colorIndex: 2,
          moduleTarget: 'jenis-kalkulator',
          children: [],
        },
        {
          id: 'mm-3-2',
          label: 'Motor Penukartertib',
          summary: 'Motor Tolakan (N tolak N) & Motor Siri/Semesta (beroperasi AC/DC, arus & kuasa tinggi).',
          points: [
            'Motor Semesta: kelajuan bertambah jika beban dikurangkan.',
          ],
          page: 25,
          colorIndex: 2,
          moduleTarget: 'jenis-kalkulator',
          children: [],
        },
        {
          id: 'mm-3-3',
          label: 'Kutub Terteduh & Segerak',
          summary: 'Kutub Terteduh guna gelang tembaga melewatkan fasa fluks; Segerak berputar tepat Ns = Nr.',
          points: [
            'Kedua-duanya mempunyai daya kilas, arus, dan kuasa rendah.',
          ],
          page: 30,
          colorIndex: 2,
          moduleTarget: 'proses',
          children: [],
        },
      ],
    },
    {
      id: 'mm-4',
      label: '1.4 Spesifikasi Plat Nama',
      summary: '9 maklumat wajib pada plat motor serta 3 contoh plat sebenar (PANYCOM, FM 140156, FASCO).',
      points: [
        'Voltan (V), Arus (FLA), Kuasa (kW/HP), Kelajuan (RPM), Frekuensi (Hz).',
        'Faktor Kuasa (Cos φ), Peringkat Penebat (Kelas B/F), IP Rating (IP54/IP55), No. Siri/Model.',
      ],
      page: 37,
      colorIndex: 3,
      moduleTarget: 'plat-nama',
      children: [
        {
          id: 'mm-4-1',
          label: 'Contoh Plat 1–3',
          summary: 'PANYCOM 240V 2800 RPM · FM 140156 1HP 115/230V · FASCO 2.2kW IP55 Cos φ 0.95.',
          points: [
            'Contoh Plat 3 (FASCO FAY90L2) memaparkan kesemua 9 parameter utama.',
          ],
          page: 38,
          colorIndex: 3,
          moduleTarget: 'plat-nama',
          children: [],
        },
      ],
    },
    {
      id: 'mm-5',
      label: '1.5 Aplikasi Dunia Sebenar',
      summary: 'Pemadanan peralatan domestik & industri ringan mengikut keperluan daya kilas dan kestabilan kelajuan.',
      points: [
        'Tork tinggi: pam air, pemampat, mesin basuh automatik, mesin cetak, gerudi elektrik.',
        'Beban tetap/ringan: kipas siling, kipas meja, ventilator HVAC, jam elektrik, pemain audio.',
      ],
      page: 17,
      colorIndex: 4,
      moduleTarget: 'aplikasi',
      children: [],
    },
    {
      id: 'mm-6',
      label: '1.6 Kelebihan & Kekurangan',
      summary: 'Perbandingan praktikal motor satu fasa berbanding motor tiga fasa.',
      points: [
        'Kelebihan: Reka bentuk ringkas, kos murah, mudah didapati, saiz kompak, penyelenggaraan mudah.',
        'Kekurangan: Kecekapan rendah (haba), kuasa terhad (< 3 HP), getaran/bunyi tinggi, perlukan pemula, kurang tahan beban berat berterusan.',
      ],
      page: 41,
      colorIndex: 5,
      moduleTarget: 'aplikasi',
      children: [],
    },
  ],
};

export const SEE20132_MATCHING_SETS: MatchingSet[] = [
  {
    id: 'match-parts',
    title: 'Set 1: Bahagian Utama & Spesifikasi Plat Nama',
    description: 'Padankan setiap bahagian atau istilah motor di kiri dengan fungsi tepat daripada nota SEE20132 di kanan.',
    pairs: [
      {
        id: 'mp-1',
        left: 'Belitan Pemula (Start Winding)',
        right: 'Menentukan arah pusingan motor dan membantu permulaan',
        pageRef: 'Hal. 7',
      },
      {
        id: 'mp-2',
        left: 'Belitan Larian (Run Winding)',
        right: 'Menentukan kelajuan pusingan motor semasa kendalian',
        pageRef: 'Hal. 7',
      },
      {
        id: 'mp-3',
        left: 'Suis Empar (Centrifugal Switch)',
        right: 'Tertutup ketika pegun dan terbuka pada 70%–80% kelajuan penuh',
        pageRef: 'Hal. 9 & 19',
      },
      {
        id: 'mp-4',
        left: 'Peringkat Penebat (Kelas B, F)',
        right: 'Menunjukkan ketahanan bahan penebat motor terhadap haba',
        pageRef: 'Hal. 37',
      },
      {
        id: 'mp-5',
        left: 'Perlindungan (IP Rating)',
        right: 'Peringkat perlindungan motor daripada habuk dan air (cth. IP54)',
        pageRef: 'Hal. 37',
      },
    ],
  },
  {
    id: 'match-principles',
    title: 'Set 2: Jenis Motor & Prinsip Kerja Utama',
    description: 'Padankan jenis motor elektrik satu fasa dengan prinsip kendalian atau ciri khasnya.',
    pairs: [
      {
        id: 'mpr-1',
        left: 'Motor Tolakan (Repulsion)',
        right: 'Berfungsi atas prinsip penolakan kutub serupa (North tolak North)',
        pageRef: 'Hal. 27',
      },
      {
        id: 'mpr-2',
        left: 'Motor Semesta (Universal)',
        right: 'Boleh beroperasi dengan AC atau DC; laju bertambah jika beban kurang',
        pageRef: 'Hal. 29',
      },
      {
        id: 'mpr-3',
        left: 'Motor Kutub Terteduh',
        right: 'Menggunakan gelang tembaga untuk melewatkan fasa fluks magnet',
        pageRef: 'Hal. 32',
      },
      {
        id: 'mpr-4',
        left: 'Motor Segerak (Synchronous)',
        right: 'Berputar tepat pada kelajuan segerak (Ns = Nr) mengikut frekuensi',
        pageRef: 'Hal. 36',
      },
      {
        id: 'mpr-5',
        left: 'Mula Pemuat, Larian Pemuat',
        right: 'Menggunakan dua pemuat (pemuat mula + pemuat larian) dan hidup DOL',
        pageRef: 'Hal. 23',
      },
    ],
  },
  {
    id: 'match-apps',
    title: 'Set 3: Jenis Motor & Aplikasi Dunia Sebenar',
    description: 'Padankan jenis motor dengan contoh peralatan sebenar yang disenaraikan dalam nota PDF.',
    pairs: [
      {
        id: 'ma-1',
        left: 'Fasa Belah Mula Rintangan',
        right: 'Gergaji bulat, penyembur udara, pengilat logam dan pencanai',
        pageRef: 'Hal. 17',
      },
      {
        id: 'ma-2',
        left: 'Fasa Belah Mula Pemuat Tetap',
        right: 'Kipas siling, pengisar kopi dan ventilator dalam sistem HVAC',
        pageRef: 'Hal. 21',
      },
      {
        id: 'ma-3',
        left: 'Motor Tolakan',
        right: 'Mesin tekstil, peralatan dobi, pam petrol dan mesin cetak',
        pageRef: 'Hal. 27',
      },
      {
        id: 'ma-4',
        left: 'Motor Siri / Semesta',
        right: 'Pengisar (blender), vakum, gerudi elektrik dan pengering rambut',
        pageRef: 'Hal. 29',
      },
      {
        id: 'ma-5',
        left: 'Motor Segerak',
        right: 'Jam elektrik, pemacu kaset dan pemain piringan hitam',
        pageRef: 'Hal. 36',
      },
    ],
  },
];

