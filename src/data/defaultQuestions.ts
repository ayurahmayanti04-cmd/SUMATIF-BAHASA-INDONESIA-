import { Question } from '../types';

export const INITIAL_QUESTIONS: Question[] = [
  // --- PILIHAN GANDA (18 SOAL) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Kalimat Sebab Akibat',
    difficulty: 'Mudah',
    text: 'Bacalah kutipan teks "Bandara Soekarno-Hatta" berikut:\n"Bandara Soekarno-Hatta adalah bandara internasional yang terletak di Tangerang, Banten. Karena letaknya dekat dengan ibu kota Jakarta, bandara ini selalu ramai oleh penumpang dari berbagai daerah dan negara."\n\nBagian yang menunjukkan penyebab (sebab) pada kalimat kedua kutipan di atas adalah...',
    options: [
      { id: 'A', text: 'Bandara Soekarno-Hatta terletak di Tangerang, Banten' },
      { id: 'B', text: 'Bandara ini selalu ramai oleh penumpang' },
      { id: 'C', text: 'Letaknya dekat dengan ibu kota Jakarta' },
      { id: 'D', text: 'Penumpang berasal dari berbagai daerah dan negara' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kata hubung "karena" menandai hubungan sebab-akibat. Bagian setelah kata "karena", yaitu "letaknya dekat dengan ibu kota Jakarta", merupakan sebab, sedangkan "bandara ini selalu ramai oleh penumpang" adalah akibatnya.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Kalimat Sebab Akibat',
    difficulty: 'Mudah',
    imageUrl: '/assets/soal/bandara_ilustrasi.png',
    imageAlt: 'Ilustrasi suasana Bandara Soekarno-Hatta dengan menara pengawas dan pesawat di landasan pacu',
    text: 'Perhatikan gambar ilustrasi bandara berikut! Bacalah penggalan teks "Bandara Soekarno-Hatta":\n"Bandara Soekarno-Hatta memiliki landasan pacu yang panjang dan luas. Karena landasan pacunya memadai, pesawat besar dapat lepas landas dan mendarat dengan aman. Jika cuaca buruk terjadi, maka petugas bandara akan memberikan informasi kepada penumpang."\n\nBerdasarkan bacaan tersebut, akibat dari kondisi landasan pacu bandara yang memadai adalah...',
    options: [
      { id: 'A', text: 'Penumpang tidak terlalu berdesakan di terminal' },
      { id: 'B', text: 'Pesawat besar dapat lepas landas dan mendarat dengan aman' },
      { id: 'C', text: 'Petugas bandara memberikan informasi keterlambatan' },
      { id: 'D', text: 'Penumpang merasa nyaman saat menunggu di restoran' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada kalimat "Karena landasan pacunya memadai, pesawat besar dapat lepas landas dan mendarat dengan aman", kondisi landasan pacu yang memadai adalah sebabnya, dan akibatnya adalah pesawat besar dapat lepas landas dan mendarat dengan aman.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Unsur Intrinsik Cerita',
    difficulty: 'Mudah',
    text: 'Dalam unsur intrinsik cerita pada Bab 2 "Buku Jendela Dunia", unsur yang menjelaskan waktu dan tempat terjadinya suatu peristiwa dalam cerita disebut...',
    options: [
      { id: 'A', text: 'Alur' },
      { id: 'B', text: 'Penokohan' },
      { id: 'C', text: 'Amanat' },
      { id: 'D', text: 'Latar' },
    ],
    correctAnswer: 'D',
    explanation:
      'Latar adalah unsur intrinsik yang menjelaskan waktu, tempat, dan suasana terjadinya cerita. Alur adalah urutan peristiwa, penokohan menggambarkan watak tokoh, sedangkan amanat adalah pesan dalam cerita.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Unsur Intrinsik Cerita',
    difficulty: 'Sedang',
    text: 'Bacalah penggalan cerita berikut:\n"Sebelum pergi, Raka membantu adiknya yang kecil mengenakan sepatu. \'Kamu anak yang sangat baik, Raka,\' kata ibunya sambil tersenyum."\n\nUnsur intrinsik cerita yang tampak menonjol dari penggambaran sifat penyayang dan suka menolong pada diri Raka disebut...',
    options: [
      { id: 'A', text: 'Tema' },
      { id: 'B', text: 'Penokohan' },
      { id: 'C', text: 'Latar' },
      { id: 'D', text: 'Alur' },
    ],
    correctAnswer: 'B',
    explanation:
      'Penokohan adalah unsur intrinsik yang menggambarkan karakter, sifat, atau watak tokoh dalam cerita (misalnya Raka digambarkan sebagai anak yang baik dan suka menolong adiknya).',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Majas',
    difficulty: 'Mudah',
    text: 'Perhatikan kalimat berikut:\n"Kacamata Dika tebal karena ia seorang kutu buku."\n\nKalimat tersebut menggunakan majas metafora. Makna ungkapan "kutu buku" pada kalimat tersebut adalah...',
    options: [
      { id: 'A', text: 'Orang yang sangat gemar membaca buku' },
      { id: 'B', text: 'Hewan kecil yang sering berada di dalam buku' },
      { id: 'C', text: 'Anak yang senang mengoleksi sampul buku' },
      { id: 'D', text: 'Siswa yang selalu membawa banyak buku tulis' },
    ],
    correctAnswer: 'A',
    explanation:
      'Majas metafora membandingkan dua hal secara langsung tanpa kata pembanding. Ungkapan "kutu buku" bermakna orang yang sangat suka atau gemar membaca buku.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Majas',
    difficulty: 'Sedang',
    text: 'Perhatikan kalimat berikut:\n"Alam menangis manakala manusia tidak lagi peduli dan abai terhadapnya."\n\nJenis majas yang digunakan pada kalimat tersebut beserta alasannya yang tepat adalah...',
    options: [
      { id: 'A', text: 'Majas hiperbola, karena melebih-lebihkan kesedihan manusia' },
      { id: 'B', text: 'Majas metafora, karena membandingkan manusia dengan alam' },
      { id: 'C', text: 'Majas personifikasi, karena mengumpamakan alam dapat menangis seperti manusia' },
      { id: 'D', text: 'Majas metafora, karena menggunakan kata kiasan untuk menyindir manusia' },
    ],
    correctAnswer: 'C',
    explanation:
      'Majas personifikasi memberikan sifat atau perilaku manusia kepada benda mati atau alam. Pada kalimat tersebut, "alam" digambarkan dapat "menangis" layaknya manusia.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Kalimat Langsung dan Tidak Langsung',
    difficulty: 'Sedang',
    text: 'Perhatikan kalimat langsung berikut:\n“Aku suka sekali membaca buku,” ujar Rani.\n\nJika diubah menjadi kalimat tidak langsung yang tepat adalah...',
    options: [
      { id: 'A', text: 'Rani berkata, “Aku suka sekali membaca buku.”' },
      { id: 'B', text: 'Rani mengatakan bahwa ia suka sekali membaca buku.' },
      { id: 'C', text: '“Rani suka sekali membaca buku,” kataku kepadanya.' },
      { id: 'D', text: 'Rani bertanya apakah aku suka sekali membaca buku.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Saat mengubah kalimat langsung menjadi kalimat tidak langsung, tanda petik dihilangkan, kata ganti orang pertama "aku" berubah menjadi orang ketiga "ia", dan ditambahkan kata tugas "bahwa".',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Kalimat Langsung dan Tidak Langsung',
    difficulty: 'Sedang',
    text: 'Perhatikan kalimat tidak langsung berikut:\n"Ayah berkata aku harus belajar dengan giat agar kelak menjadi orang sukses."\n\nBentuk kalimat langsung yang paling tepat dari kalimat tersebut adalah...',
    options: [
      { id: 'A', text: 'Ayah berkata, "Kamu harus belajar dengan giat agar kelak menjadi orang sukses!"' },
      { id: 'B', text: 'Ayah berkata bahwa kamu harus belajar dengan giat agar kelak menjadi orang sukses.' },
      { id: 'C', text: '"Ayah harus belajar dengan giat agar kelak menjadi orang sukses," kataku.' },
      { id: 'D', text: 'Ayah bertanya, "Apakah kamu harus belajar dengan giat agar sukses?"' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pada kalimat langsung, ucapan pembicara diapit tanda petik ganda ("...") dan kata ganti orang pertama "aku" dalam kalimat tidak langsung kembali menjadi sapaan "Kamu" ketika diucapkan langsung oleh Ayah.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Teks Fiksi dan Nonfiksi',
    difficulty: 'Mudah',
    imageUrl: '/assets/soal/sampul_buku_fiksi_nonfiksi.png',
    imageAlt: 'Sepuluh gambar sampul buku fiksi dan nonfiksi dari LKPD Bab 2 Buku Jendela Dunia',
    text: 'Perhatikan gambar deretan sampul buku berikut! Kelompok buku yang seluruhnya termasuk teks nonfiksi karena berisi fakta, pengetahuan, dan riwayat hidup nyata adalah...',
    options: [
      { id: 'A', text: 'Kisah Kancil dan Buaya, Timun Mas, dan Laskar Pelangi' },
      { id: 'B', text: 'B.J. Habibie Sebuah Biografi, Kamus Besar Bahasa Indonesia, dan Atlas Indonesia & Dunia' },
      { id: 'C', text: 'Dongeng Putri Salju, Dilan, dan Timun Mas' },
      { id: 'D', text: 'Laskar Pelangi, Dilan, dan Kamus Besar Bahasa Indonesia' },
    ],
    correctAnswer: 'B',
    explanation:
      'Teks nonfiksi ditulis berdasarkan fakta, kenyataan, dan ilmu pengetahuan. Biografi B.J. Habibie, Kamus Besar Bahasa Indonesia (KBBI), dan Atlas Indonesia & Dunia merupakan contoh buku nonfiksi, sedangkan Kisah Kancil, Timun Mas, Putri Salju, Dilan, dan Laskar Pelangi adalah buku fiksi.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Imbuhan Pe- Membentuk Kata Sifat',
    difficulty: 'Mudah',
    imageUrl: '/assets/soal/imbuhan_pe_kartu.png',
    imageAlt: 'Kartu kata dasar untuk imbuhan pe- membentuk kata sifat: Lupa, Maaf, Sabar, Bohong, Riang, Dendam, Tolong, Malas, Malu, Sayang',
    text: 'Perhatikan gambar kartu kata dasar berikut! Jika kata "maaf" dan "sabar" diberi imbuhan pe- untuk membentuk kata sifat, penulisan kata berimbuhan yang benar adalah...',
    options: [
      { id: 'A', text: 'pemaaf dan pesabar' },
      { id: 'B', text: 'penyamaaf dan penyabar' },
      { id: 'C', text: 'pemaaf dan penyabar' },
      { id: 'D', text: 'pemmaaf dan pensabar' },
    ],
    correctAnswer: 'C',
    explanation:
      'Imbuhan pe- pada kata dasar berawalan huruf m (maaf) menjadi pem- -> pemaaf. Imbuhan pe- pada kata dasar berawalan huruf s (sabar) mengalami peluluhan menjadi peny- -> penyabar.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Imbuhan Pe- Membentuk Kata Sifat',
    difficulty: 'Sedang',
    text: 'Bacalah kalimat berikut:\n"Sita selalu membantu teman yang kesulitan, sedangkan Rudi sering menyimpan rasa benci dan tidak mau memaafkan kesalahan temannya."\n\nDua kata sifat berimbuhan pe- yang tepat untuk menggambarkan sifat Sita dan Rudi secara berurutan adalah...',
    options: [
      { id: 'A', text: 'penolong dan pendendam' },
      { id: 'B', text: 'pelupa dan pemalas' },
      { id: 'C', text: 'penolong dan pembohong' },
      { id: 'D', text: 'penyayang dan pemalu' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kata dasar "tolong" mendapat imbuhan pe- menjadi "penolong" (suka membantu). Kata dasar "dendam" mendapat imbuhan pe- menjadi "pendendam" (suka menyimpan rasa benci).',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Kata Sifat',
    difficulty: 'Mudah',
    text: 'Bacalah penggalan teks "Pagi yang Sibuk di Rumah Raka" berikut:\n"Setiap pagi, Raka bangun dari tempat tidurnya yang nyaman. Ia melihat matahari cerah bersinar dari jendela kamarnya yang rapi. Setelah mencuci muka dengan air yang sejuk, Raka segera memakai seragamnya yang bersih dan rapi. Ibunya sudah menyiapkan sarapan yang lezat di meja makan."\n\nKelompok kata dari bacaan di atas yang seluruhnya merupakan kata sifat adalah...',
    options: [
      { id: 'A', text: 'nyaman, rapi, sejuk, lezat' },
      { id: 'B', text: 'bangun, jendela, sarapan, meja' },
      { id: 'C', text: 'matahari, bersinar, mencuci, seragam' },
      { id: 'D', text: 'pagi, kamar, air, makan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kata sifat (adjektiva) adalah kata yang menerangkan sifat atau keadaan suatu benda/orang. Dalam bacaan tersebut, nyaman, cerah, rapi, sejuk, bersih, dan lezat adalah kata sifat.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Kata Sifat & Makna Kata',
    difficulty: 'Sedang',
    imageUrl: '/assets/soal/kata_sifat_mobil.png',
    imageAlt: 'Sepuluh gambar mobil bertuliskan kata sifat: Ramah, Jujur, Mandiri, Sopan, Cerdas, Rapi, Kreatif, Sederhana, Cerdik, Jenaka',
    text: 'Perhatikan gambar mobil kata sifat berikut! Kata sifat pada gambar yang memiliki makna "memiliki daya cipta" dan "tajam pikiran, pintar" secara berurutan adalah...',
    options: [
      { id: 'A', text: 'jenaka dan sederhana' },
      { id: 'B', text: 'kreatif dan cerdas' },
      { id: 'C', text: 'mandiri dan ramah' },
      { id: 'D', text: 'sopan dan rapi' },
    ],
    correctAnswer: 'B',
    explanation:
      'Berdasarkan LKPD Kata Sifat: "kreatif" bermakna memiliki daya cipta; "cerdas" bermakna tajam pikiran atau pintar; "jenaka" bermakna lucu/kocak; "mandiri" bermakna dapat mengerjakan sendiri.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Kalimat Majemuk Setara',
    difficulty: 'Mudah',
    imageUrl: '/assets/soal/kalimat_majemuk_bagan.png',
    imageAlt: 'Bagan kata hubung kalimat majemuk: setara (DAN/ATAU), berlawanan (TETAPI/SEDANGKAN), sebab-akibat (SEHINGGA/KARENA)',
    text: 'Perhatikan bagan kata hubung kalimat majemuk berikut!\nDiketahui dua kalimat tunggal:\n1) Bel sudah berbunyi.\n2) Siswa masih di luar kelas.\n\nKata hubung yang paling tepat untuk menggabungkan kedua kalimat tersebut menjadi kalimat majemuk setara berlawanan adalah...',
    options: [
      { id: 'A', text: 'dan' },
      { id: 'B', text: 'sehingga' },
      { id: 'C', text: 'tetapi' },
      { id: 'D', text: 'karena' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kedua kalimat menunjukkan situasi yang berlawanan (bel sudah berbunyi, seharusnya siswa masuk, namun siswa masih di luar kelas). Kata hubung berlawanan yang tepat adalah "tetapi".',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Kalimat Majemuk Setara',
    difficulty: 'Sedang',
    text: 'Perhatikan dua kalimat tunggal berikut:\n1) Romeo suka makan pedas.\n2) Romeo sakit perut.\n\nPenggabungan kedua kalimat tersebut menjadi kalimat majemuk setara sebab-akibat yang benar adalah...',
    options: [
      { id: 'A', text: 'Romeo suka makan pedas, sedangkan Romeo sakit perut.' },
      { id: 'B', text: 'Romeo suka makan pedas sehingga ia sakit perut.' },
      { id: 'C', text: 'Romeo suka makan pedas atau Romeo sakit perut.' },
      { id: 'D', text: 'Romeo suka makan pedas tetapi ia sakit perut.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Suka makan pedas merupakan sebab dan sakit perut merupakan akibat. Kata hubung yang menyatakan akibat pada kalimat majemuk setara sebab-akibat adalah "sehingga".',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Sinonim',
    difficulty: 'Mudah',
    imageUrl: '/assets/soal/roda_sinonim.png',
    imageAlt: 'Roda segilima sinonim memuat kata Pembohong, Alim, Senang, Nakal, Pintar, Pemalu, Lambat, Jenaka, Lezat, Rajin',
    text: 'Perhatikan gambar roda segilima sinonim berikut! Pasangan sinonim (persamaan kata) yang paling tepat untuk kata PEMBOHONG, LEZAT, dan JENAKA secara berurutan adalah...',
    options: [
      { id: 'A', text: 'pendiam, baik, sabar' },
      { id: 'B', text: 'pembual, enak, lucu' },
      { id: 'C', text: 'pemberani, manis, rajin' },
      { id: 'D', text: 'pemarah, pedas, ramah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sinonim adalah persamaan makna kata: pembohong bersinonim dengan pembual, lezat bersinonim dengan enak/nikmat, dan jenaka bersinonim dengan lucu/kocak.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Sinonim',
    difficulty: 'Sukar',
    imageUrl: '/assets/soal/puzzle_pir_sinonim.png',
    imageAlt: 'Enam puzzle buah pir sinonim: Pembohong-Giat, Alim-Sedih, Rapi-Apik, Supel-Pembual, Nakal-Soleh, Duka-Badung',
    text: 'Perhatikan gambar enam puzzle pir sinonim berikut! Sebagian potongan puzzle masih belum dipasangkan dengan benar. Satu-satunya puzzle pir pada gambar yang kedua belahannya sudah merupakan pasangan sinonim yang tepat adalah...',
    options: [
      { id: 'A', text: 'Pembohong – Giat' },
      { id: 'B', text: 'Alim – Sedih' },
      { id: 'C', text: 'Rapi – Apik' },
      { id: 'D', text: 'Duka – Badung' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pada gambar puzzle pir, pasangan yang benar-benar bersinonim adalah Rapi – Apik (keduanya bermakna teratur, bersih, dan bagus). Adapun Pembohong = Pembual, Alim = Soleh, Supel = Luwes, Nakal = Badung, dan Duka = Sedih.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Antonim',
    difficulty: 'Sedang',
    imageUrl: '/assets/soal/puzzle_kumbang_antonim.png',
    imageAlt: 'Lima puzzle kumbang antonim memuat kata Jahat, Kotor, Dangkal, Lunak, Rendah, Dekat, Murah, Dalam, Luas, Bahagia',
    text: 'Perhatikan gambar puzzle kumbang antonim berikut! Pada gambar tersebut belahan sayap kumbang masih teracak. Pasangan antonim (lawan kata) yang tepat untuk kata Jahat, Dangkal, dan Luas secara berurutan adalah...',
    options: [
      { id: 'A', text: 'Kotor, Lunak, dan Bahagia' },
      { id: 'B', text: 'Baik, Dalam, dan Sempit' },
      { id: 'C', text: 'Dekat, Tinggi, dan Mahal' },
      { id: 'D', text: 'Sedih, Terang, dan Mudah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Antonim adalah kata yang berlawanan maknanya: jahat >< baik, dangkal >< dalam, dan luas >< sempit.',
  },

  // --- PILIHAN GANDA KOMPLEKS (3 SOAL, MASING-MASING 3 PILIHAN JAWABAN) ---
  {
    id: 19,
    type: 'pgk',
    topic: 'Majas',
    difficulty: 'Sukar',
    text: 'Bacalah dua kalimat bermajas dari LKPD Bab 2 berikut:\n1) "Harga kebutuhan pokok di pasar semakin lama semakin mencekik leher."\n2) "Kita harus memperjuangkan hal ini sampai titik darah penghabisan."\n\nPilihlah pernyataan yang BENAR mengenai majas pada kedua kalimat tersebut! (Jawaban benar dapat lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Kedua kalimat menggunakan majas hiperbola karena mengungkapkan sesuatu secara berlebih-lebihan.',
      },
      {
        id: 'B',
        text: 'Ungkapan "mencekik leher" bermakna harga kebutuhan pokok terasa sangat mahal dan memberatkan masyarakat.',
      },
      {
        id: 'C',
        text: 'Ungkapan "titik darah penghabisan" merupakan majas personifikasi karena memberi sifat manusia pada darah.',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Kedua kalimat menggunakan majas hiperbola (ungkapan yang melebih-lebihkan untuk memberi kesan kuat): "mencekik leher" berarti sangat mahal/memberatkan dan "sampai titik darah penghabisan" berarti berjuang sekuat tenaga tanpa menyerah. Jadi pernyataan A dan B benar.',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Teks Fiksi dan Nonfiksi',
    difficulty: 'Sedang',
    imageUrl: '/assets/soal/sampul_buku_fiksi_nonfiksi.png',
    imageAlt: 'Sepuluh sampul buku fiksi dan nonfiksi',
    text: 'Perhatikan gambar sepuluh sampul buku berikut! Pilihlah pernyataan yang BENAR mengenai pengelompokan buku teks fiksi dan nonfiksi pada gambar! (Jawaban benar dapat lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Buku "Kisah Kancil dan Buaya", "Timun Mas", serta "Dongeng Putri Salju" termasuk teks fiksi karena berisi cerita khayalan atau dongeng.',
      },
      {
        id: 'B',
        text: 'Buku "Laskar Pelangi" dan "Dilan" termasuk teks nonfiksi karena menceritakan kehidupan pelajar di sekolah.',
      },
      {
        id: 'C',
        text: 'Buku "B.J. Habibie Sebuah Biografi", "RPAL", dan "Kamus Besar Bahasa Indonesia" termasuk teks nonfiksi karena disusun berdasarkan fakta dan ilmu pengetahuan.',
      },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      'Dongeng dan novel (Kisah Kancil dan Buaya, Timun Mas, Putri Salju, Laskar Pelangi, Dilan) adalah teks fiksi. Sementara biografi tokoh nyata (B.J. Habibie), buku ringkasan pengetahuan alam (RPAL), dan KBBI adalah teks nonfiksi. Jadi pernyataan A dan C benar.',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Kata Sifat & Makna Kata',
    difficulty: 'Sedang',
    imageUrl: '/assets/soal/kata_sifat_mobil.png',
    imageAlt: 'Mobil kata sifat: Ramah, Jujur, Mandiri, Sopan, Cerdas, Rapi, Kreatif, Sederhana, Cerdik, Jenaka',
    text: 'Perhatikan gambar mobil kata sifat berikut! Pilihlah pernyataan yang BENAR tentang makna kata sifat pada gambar! (Jawaban benar dapat lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Kata "jujur" bermakna tidak bohong dan "sopan" bermakna baik tutur kata dan sikap.',
      },
      {
        id: 'B',
        text: 'Kata "mandiri" bermakna dapat mengerjakan sendiri dan "cerdik" bermakna panjang akal atau banyak ide.',
      },
      {
        id: 'C',
        text: 'Kata "sederhana" bermakna tidak teratur dan "jenaka" bermakna sangat pemarah.',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Sesuai materi Kata Sifat: jujur = tidak bohong; sopan = baik tutur kata dan sikap; mandiri = dapat mengerjakan sendiri; cerdik = panjang akal, banyak ide. Sedangkan sederhana = tidak berlebihan dan jenaka = lucu/kocak.',
  },

  // --- PGK KATEGORI BENAR/SALAH (9 SOAL, MASING-MASING 3 PERNYATAAN) ---
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Kalimat Sebab Akibat',
    difficulty: 'Sedang',
    text: 'Bacalah penggalan teks "Bandara Soekarno-Hatta" berikut:\n"Setiap hari, ribuan orang datang dan pergi melalui bandara ini. Karena jumlah penumpang sangat banyak, pihak bandara menyediakan banyak terminal untuk melayani keberangkatan dan kedatangan. Akibatnya, pelayanan menjadi lebih teratur dan penumpang tidak terlalu berdesakan. Jika penumpang mengikuti aturan keamanan, maka perjalanan akan berjalan lancar."\n\nTentukan kebenaran setiap pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Penyediaan banyak terminal oleh pihak bandara disebabkan oleh jumlah penumpang yang sangat banyak.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kata hubung "akibatnya" pada bacaan berfungsi untuk menandai bagian penyebab (sebab).',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Perjalanan yang berjalan lancar merupakan akibat jika penumpang mematuhi aturan keamanan di bandara.',
        correctAnswer: true,
      },
    ],
    explanation:
      'Pernyataan 1 Benar (sebab: jumlah penumpang sangat banyak, akibat: disediakan banyak terminal). Pernyataan 2 Salah (kata "akibatnya" menandai akibat, bukan sebab). Pernyataan 3 Benar (jika penumpang mengikuti aturan keamanan -> sebab, maka perjalanan lancar -> akibat).',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Unsur Intrinsik Cerita',
    difficulty: 'Mudah',
    text: 'Berdasarkan materi Unsur Intrinsik Cerita pada LKPD Bab 2, tentukan kebenaran masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Tema adalah unsur pokok yang menjadi dasar pengembangan seluruh isi cerita.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Alur adalah unsur yang menjelaskan pesan atau nasihat moral yang ingin disampaikan dalam cerita.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Latar adalah unsur yang menjelaskan waktu dan tempat terjadinya peristiwa dalam cerita.',
        correctAnswer: true,
      },
    ],
    explanation:
      'Tema adalah dasar pengembangan cerita (Benar). Pesan dalam cerita adalah Amanat, sedangkan Alur adalah urutan peristiwa dalam cerita (Pernyataan 2 Salah). Latar menjelaskan waktu, tempat, dan suasana cerita (Benar).',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Majas',
    difficulty: 'Sedang',
    text: 'Perhatikan kalimat-kalimat bermajas dari LKPD Bab 2 berikut ini, lalu tentukan kebenaran setiap pernyataan (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Kalimat "Buah hati Bu Siti lahir pada subuh tadi pagi" menggunakan majas metafora yang bermakna anak kesayangan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kalimat "Kacamata Dika tebal karena ia seorang kutu buku" menggunakan majas hiperbola.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Kalimat "Alam menangis manakala manusia tidak lagi peduli terhadapnya" menggunakan majas personifikasi.',
        correctAnswer: true,
      },
    ],
    explanation:
      '"Buah hati" adalah metafora untuk anak (Benar). "Kutu buku" juga merupakan majas metafora, bukan hiperbola (Salah). "Alam menangis" memberi sifat manusia pada alam sehingga termasuk majas personifikasi (Benar).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Kalimat Langsung dan Tidak Langsung',
    difficulty: 'Sukar',
    text: 'Cermati perubahan kalimat langsung dan kalimat tidak langsung berikut ini, lalu tentukan apakah pengubahannya tepat (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Kalimat langsung "Tolong tutup pintu itu!" pinta Ibu dapat diubah menjadi kalimat tidak langsung: Ibu meminta agar pintu itu ditutup.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kalimat langsung Ahmad bertanya, "Siapa yang menyembunyikan pensilku?" diubah menjadi kalimat tidak langsung: Ahmad bertanya tentang siapa yang menyembunyikan pensilku.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Kalimat tidak langsung "Novi bertanya padaku tentang bagaimana aku menyelesaikan ujian secepat itu" berasal dari kalimat langsung: Novi bertanya kepadaku, "Bagaimana kamu menyelesaikan ujian secepat itu?"',
        correctAnswer: true,
      },
    ],
    explanation:
      'Pernyataan 1 Benar. Pernyataan 2 Salah karena kata ganti "pensilku" pada ucapan langsung Ahmad harus berubah menjadi orang ketiga "pensilnya" pada kalimat tidak langsung. Pernyataan 3 Benar karena sapaan langsung "kamu" sesuai dengan subjek "aku" pada kalimat tidak langsung.',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Teks Fiksi dan Nonfiksi',
    difficulty: 'Mudah',
    text: 'Berdasarkan materi Teks Fiksi dan Nonfiksi pada LKPD Bab 2, tentukan kebenaran pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Teks fiksi adalah karangan yang berisi kisah imajinasi atau khayalan pengarang, seperti dongeng dan novel.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Buku pelajaran Bahasa Indonesia dan Kamus Besar Bahasa Indonesia termasuk contoh teks fiksi.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Teks nonfiksi ditulis berdasarkan kenyataan, fakta, data, dan hasil pengamatan yang dapat dibuktikan kebenarannya.',
        correctAnswer: true,
      },
    ],
    explanation:
      'Pernyataan 1 dan 3 benar sesuai definisi teks fiksi (imajinasi) dan teks nonfiksi (fakta/data). Pernyataan 2 salah karena buku pelajaran dan KBBI adalah teks nonfiksi.',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Imbuhan Pe- Membentuk Kata Sifat',
    difficulty: 'Sedang',
    text: 'Perhatikan pembentukan kata sifat dengan imbuhan pe- dari kata dasar: bohong, malu, malas, sayang, dan riang. Tentukan kebenaran pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Kata dasar "bohong" yang diberi imbuhan pe- menjadi "pembohong" yang berarti orang yang suka berbohong.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kata dasar "malu" dan "malas" jika mendapat imbuhan pe- penulisannya menjadi "penymalu" dan "penymalas".',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Kata dasar "sayang" dan "riang" jika mendapat imbuhan pe- menjadi "penyayang" dan "periang".',
        correctAnswer: true,
      },
    ],
    explanation:
      'bohong -> pembohong (Benar). Kata berawalan huruf m seperti malu dan malas mendapat alomorf pe- menjadi pemalu dan pemalas, bukan penymalu/penymalas (Salah). sayang -> penyayang dan riang -> periang (Benar).',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Kalimat Majemuk Setara',
    difficulty: 'Sedang',
    text: 'Perhatikan penggabungan kalimat tunggal menjadi kalimat majemuk setara berikut ini, lalu tentukan kebenarannya (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Kalimat "Nadira dan Naomi adalah siswa kelas 5" merupakan contoh kalimat majemuk setara sejalan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kalimat "Satria pandai berhitung dan tidak suka pelajaran matematika" merupakan kalimat majemuk setara berlawanan yang sudah tepat kata hubungnya.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Kalimat "Suneo tidak naik kelas karena Suneo malas belajar" merupakan kalimat majemuk setara sebab-akibat.',
        correctAnswer: true,
      },
    ],
    explanation:
      'Pernyataan 1 Benar (kata hubung "dan" menyatakan situasi sejalan). Pernyataan 2 Salah karena sifat pandai berhitung dan tidak suka matematika saling berlawanan, seharusnya dihubungkan dengan "tetapi" bukan "dan". Pernyataan 3 Benar (kata hubung "karena" menyatakan sebab-akibat).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Sinonim',
    difficulty: 'Sedang',
    text: 'Berdasarkan materi Sinonim (persamaan kata) pada LKPD, tentukan apakah pasangan sinonim berikut benar atau salah (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Sinonim dari kata "cermat" adalah "teliti", dan sinonim dari kata "pakar" adalah "ahli".',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Sinonim dari kata "angkuh" adalah "ramah", dan sinonim dari kata "bahari" adalah "gunung".',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Sinonim dari kata "pedoman" adalah "panduan", dan sinonim dari kata "klarifikasi" adalah "penjelasan".',
        correctAnswer: true,
      },
    ],
    explanation:
      'cermat = teliti dan pakar = ahli (Benar). angkuh = sombong (bukan ramah) dan bahari = laut (bukan gunung) (Salah). pedoman = panduan dan klarifikasi = penjelasan (Benar).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Antonim',
    difficulty: 'Sukar',
    text: 'Bacalah tiga kalimat rumpang dari LKPD Antonim berikut:\n1) Dito sering membeli mainan yang tidak dibutuhkan. Itu adalah contoh sikap ... (lawan kata: HEMAT).\n2) Meskipun tidak ada yang melihat, Sani tetap tidak menyontek. Ia adalah anak yang ... (lawan kata: PEMBOHONG).\n3) Saat mainan rusak sedikit saja, Lina langsung membentak temannya. Lina bersifat ... (lawan kata: PENYABAR).\n\nTentukan kebenaran setiap pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Kata yang tepat untuk melengkapi kalimat (1) sebagai antonim dari kata "hemat" adalah "boros".',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Antonim dari kata "ramai" adalah "sulit", sedangkan antonim dari kata "keras" adalah "tinggi".',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Kata yang tepat untuk melengkapi kalimat (2) dan (3) berturut-turut adalah "jujur" dan "pemarah".',
        correctAnswer: true,
      },
    ],
    explanation:
      'Lawan kata hemat adalah boros (Benar). Lawan kata ramai adalah tenang/sepi dan lawan kata keras adalah lunak (Pernyataan 2 Salah). Anak yang tidak menyontek bersifat jujur (antonim pembohong) dan anak yang mudah membentak bersifat pemarah (antonim penyabar) (Benar).',
  },
];
