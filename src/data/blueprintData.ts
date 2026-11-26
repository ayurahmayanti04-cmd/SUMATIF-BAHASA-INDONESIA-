import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 5) Mata Pelajaran Bahasa Indonesia
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Kurikulum Merdeka Bahasa Indonesia
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi hubungan sebab-akibat dalam teks bacaan informatif.',
    indikatorSoal:
      'Disajikan kutipan teks "Bandara Soekarno-Hatta" yang memuat konjungsi sebab-akibat, peserta didik dapat menentukan bagian kalimat yang menyatakan sebab.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu memirsa ilustrasi dan menentukan informasi akibat dari suatu peristiwa dalam teks bacaan.',
    indikatorSoal:
      'Disajikan gambar ilustrasi bandara dan penggalan teks bacaan, peserta didik dapat menentukan akibat dari kondisi landasan pacu bandara yang memadai.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali unsur-unsur intrinsik dalam teks cerita (tema, latar, alur, penokohan, amanat).',
    indikatorSoal:
      'Disajikan definisi salah satu unsur intrinsik cerita, peserta didik dapat mengidentifikasi unsur latar sebagai penjelas waktu dan tempat terjadinya cerita.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis watak tokoh dan unsur intrinsik dari kutipan cerita pendek.',
    indikatorSoal:
      'Disajikan kutipan cerita tentang sikap tolong-menolong tokoh, peserta didik dapat menentukan unsur intrinsik penokohan yang digambarkan dalam kutipan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu memahami makna gaya bahasa (majas metafora) dalam kalimat.',
    indikatorSoal:
      'Disajikan kalimat bermajas metafora yang memuat ungkapan "kutu buku", peserta didik dapat menentukan makna kiasan ungkapan tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan jenis-jenis majas (metafora, personifikasi, hiperbola) beserta alasannya.',
    indikatorSoal:
      'Disajikan kalimat bermajas personifikasi tentang alam, peserta didik dapat menentukan jenis majas dan alasan penggunaannya secara tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu mengubah kalimat langsung menjadi kalimat tidak langsung sesuai kaidah ejaan.',
    indikatorSoal:
      'Disajikan satu kalimat langsung berdialog, peserta didik dapat memilih bentuk kalimat tidak langsung yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu mengubah kalimat tidak langsung menjadi kalimat langsung menggunakan tanda baca petik dengan tepat.',
    indikatorSoal:
      'Disajikan satu kalimat tidak langsung nasihat orang tua, peserta didik dapat menentukan bentuk kalimat langsung yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan buku teks fiksi dan teks nonfiksi berdasarkan ciri isi dan sampul buku.',
    indikatorSoal:
      'Disajikan gambar sepuluh sampul buku fiksi dan nonfiksi, peserta didik dapat mengelompokkan judul buku yang seluruhnya termasuk teks nonfiksi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu membentuk kata sifat baru menggunakan imbuhan pe- sesuai kaidah peluluhan bunyi.',
    indikatorSoal:
      'Disajikan gambar kartu kata dasar berimbuhan pe-, peserta didik dapat menentukan hasil pembentukan kata sifat dari kata dasar "maaf" dan "sabar".',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu menerapkan kata sifat berimbuhan pe- sesuai konteks sifat tokoh dalam kalimat.',
    indikatorSoal:
      'Disajikan ilustrasi sifat dua tokoh dalam kalimat, peserta didik dapat menentukan dua kata sifat berimbuhan pe- yang tepat secara berurutan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi kata sifat (adjektiva) yang terdapat dalam teks bacaan.',
    indikatorSoal:
      'Disajikan penggalan teks "Pagi yang Sibuk di Rumah Raka", peserta didik dapat memilih kelompok kata dari teks yang seluruhnya merupakan kata sifat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu memirsa kartu kata sifat dan mencocokkannya dengan makna leksikal yang sesuai.',
    indikatorSoal:
      'Disajikan gambar mobil bertuliskan sepuluh kata sifat, peserta didik dapat menentukan kata sifat yang sesuai dengan dua makna kata yang diberikan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu memilih kata hubung yang tepat untuk menyusun kalimat majemuk setara berlawanan.',
    indikatorSoal:
      'Disajikan bagan kata hubung dan dua kalimat tunggal yang situasinya bertentangan, peserta didik dapat menentukan kata hubung berlawanan yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu menggabungkan dua kalimat tunggal menjadi kalimat majemuk setara sebab-akibat.',
    indikatorSoal:
      'Disajikan dua kalimat tunggal yang memiliki hubungan sebab dan akibat, peserta didik dapat menentukan kalimat majemuk gabungan yang paling tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan sinonim (persamaan kata) dari kosakata sifat sehari-hari.',
    indikatorSoal:
      'Disajikan gambar roda segilima sinonim, peserta didik dapat menentukan pasangan sinonim untuk tiga kata yang diminta secara berurutan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis dan memverifikasi pasangan sinonim yang tepat dari stimulus visual.',
    indikatorSoal:
      'Disajikan gambar enam puzzle buah pir sinonim yang sebagian besar teracak, peserta didik dapat menemukan satu pasangan belahan pir yang sudah benar bersinonim.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan antonim (lawan kata) dari kosakata yang disajikan secara visual.',
    indikatorSoal:
      'Disajikan gambar puzzle kumbang antonim yang teracak, peserta didik dapat memasangkan antonim yang tepat untuk tiga kata secara berurutan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis penggunaan dan makna majas hiperbola dalam beberapa kalimat.',
    indikatorSoal:
      'Disajikan dua kalimat bermajas hiperbola beserta tiga pilihan analisis pernyataan, peserta didik dapat memilih lebih dari satu pernyataan yang benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengevaluasi pengelompokan buku fiksi dan nonfiksi berdasarkan ciri teks.',
    indikatorSoal:
      'Disajikan gambar sepuluh sampul buku dan tiga pernyataan pengelompokan, peserta didik dapat memilih seluruh pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengevaluasi ketepatan makna beberapa kata sifat dari stimulus gambar.',
    indikatorSoal:
      'Disajikan gambar mobil kata sifat dan tiga pernyataan makna kata, peserta didik dapat memilih seluruh pernyataan yang sesuai dengan makna yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis struktur sebab, akibat, dan fungsi konjungsi dalam teks bacaan.',
    indikatorSoal:
      'Disajikan penggalan teks "Bandara Soekarno-Hatta" dan tiga pernyataan sebab-akibat, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan definisi tema, alur, dan latar sebagai unsur intrinsik cerita.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang unsur intrinsik cerita, peserta didik dapat mengidentifikasi kebenaran (Benar/Salah) setiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan kalimat bermajas metafora, personifikasi, dan hiperbola.',
    indikatorSoal:
      'Disajikan tiga pernyataan identifikasi majas pada kalimat, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu mengevaluasi ketepatan perubahan pronomina dan tanda baca antara kalimat langsung dan tidak langsung.',
    indikatorSoal:
      'Disajikan tiga pernyataan hasil pengubahan kalimat langsung dan tidak langsung, peserta didik dapat menilai ketepatan (Benar/Salah) masing-masing perubahan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengevaluasi ciri-ciri dan contoh teks fiksi serta nonfiksi.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai pengertian dan contoh teks fiksi maupun nonfiksi, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu mengevaluasi kaidah pembentukan kata sifat berimbuhan pe- pada berbagai huruf awal kata dasar.',
    indikatorSoal:
      'Disajikan tiga pernyataan pembentukan kata sifat berimbuhan pe-, peserta didik dapat menentukan ketepatan (Benar/Salah) penulisan kata bentukan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis ketepatan jenis dan kata hubung pada kalimat majemuk setara.',
    indikatorSoal:
      'Disajikan tiga pernyataan contoh kalimat majemuk setara sejalan, berlawanan, dan sebab-akibat, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengevaluasi pasangan sinonim (persamaan kata) dari berbagai kosakata.',
    indikatorSoal:
      'Disajikan tiga pernyataan pasangan sinonim kosakata Bahasa Indonesia, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis dan menerapkan antonim (lawan kata) sesuai konteks kalimat rumpang.',
    indikatorSoal:
      'Disajikan tiga kalimat rumpang dengan petunjuk lawan katanya dan tiga pernyataan evaluasi antonim, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan materi ${q.topic} dalam pelajaran Bahasa Indonesia.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus bacaan atau gambar tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('langsung') || t.includes('imbuhan') || t.includes('majemuk')) {
    return 'Menulis';
  }
  return 'Membaca dan Memirsa';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
