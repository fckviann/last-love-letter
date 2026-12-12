import { useEffect, useRef, useState } from "react";

type Screen = "login" | "meter" | "catch" | "landing" | "letter" | "recap" | "closed";

const QUESTIONS = [
  "do u miss vian?",
  "do u still love vian?",
  "do u still have a hope in the future with vian?",
  "Confess date",
];

const LOGIN_OPTIONS = ["Yes", "No", "Maybe"];

const SONGS = [
  "K. - Cigarettes After Sex",
  "Slut! - Taylor Swift",
  "Ocean & Engines - NIKI",
  "Best Friend - Rex Orange County",
  "The Night We Met - Lord Huron",
];

const TRACKS = [
  "/audio/k-cigarettes-after-sex.mp3",
  "/audio/slut-taylor-swift.mp3",
  "/audio/ocean-and-engines-niki.mp3",
  "/audio/best-friend-rex-orange-county.mp3",
  "/audio/the-night-we-met-lord-huron.mp3",
];

const RECAP_TRACK = "/audio/when-i-close-my-eyes.mp3";
const GLASS_BREAK_SOUND = "/audio/glass-breaking.wav";
const FINAL_RETURN_THRESHOLD = 2;

const GLASS_SHARDS = [
  { x: 49, y: 48, dx: -46, dy: -42, rotate: -95, duration: 0.62 },
  { x: 52, y: 47, dx: 54, dy: -48, rotate: 132, duration: 0.7 },
  { x: 47, y: 52, dx: -62, dy: 31, rotate: -148, duration: 0.74 },
  { x: 53, y: 51, dx: 68, dy: 36, rotate: 184, duration: 0.66 },
  { x: 50, y: 45, dx: -18, dy: -68, rotate: 78, duration: 0.58 },
  { x: 46, y: 49, dx: -78, dy: -9, rotate: -210, duration: 0.77 },
  { x: 55, y: 49, dx: 83, dy: -4, rotate: 246, duration: 0.71 },
  { x: 49, y: 54, dx: -27, dy: 72, rotate: -126, duration: 0.68 },
  { x: 52, y: 54, dx: 34, dy: 78, rotate: 165, duration: 0.75 },
  { x: 44, y: 45, dx: -70, dy: -58, rotate: -172, duration: 0.82 },
  { x: 57, y: 44, dx: 76, dy: -63, rotate: 218, duration: 0.79 },
  { x: 43, y: 56, dx: -82, dy: 59, rotate: -255, duration: 0.84 },
  { x: 58, y: 57, dx: 88, dy: 66, rotate: 284, duration: 0.81 },
  { x: 51, y: 50, dx: 8, dy: -88, rotate: 310, duration: 0.64 },
];

const LETTER_SECTIONS = [
  {
    heading: "",
    paragraphs: [
      "Halo, selamat malam, Clarinta.",
      "Aku nggak tahu kapan tepatnya kamu akan membaca surat ini. Aku juga nggak tahu bagaimana perasaanmu ketika akhirnya sampai pada tulisan ini. Mungkin kamu sudah benar-benar yakin dengan keputusanmu. Mungkin kamu sudah jauh lebih tenang dibandingkan aku. Atau mungkin, ketika kamu membaca surat ini, semuanya sudah terasa seperti bagian dari masa lalu.",
      "Tapi sebelum kamu mulai membaca, aku ingin meminta satu hal. Tolong baca surat ini dengan pikiran dan hati yang terbuka, ya. Aku tahu surat ini mungkin akan sangat panjang. Mungkin ada beberapa hal yang terasa berulang, mungkin ada kalimat yang terdengar berlebihan, dan mungkin ada bagian yang sebenarnya sudah pernah aku sampaikan kepadamu. But please, try to understand what I really mean beyond all these words.",
      "Aku menulis ini bukan untuk menyalahkanmu, bukan untuk membuatmu merasa bersalah, dan bukan juga untuk memaksamu mengubah keputusanmu. Aku hanya ingin menyampaikan hal-hal yang selama ini masih ada di pikiranku. Hal-hal yang mungkin belum sempat aku sampaikan dengan baik ketika kita masih bersama, atau hal-hal yang baru benar-benar aku pahami setelah semuanya berakhir.",
      "Aku nggak tahu apakah ini akan menjadi surat terakhir yang kamu terima dariku. Tapi setidaknya, aku ingin memastikan bahwa sebelum semuanya benar-benar selesai, kamu tahu apa yang sebenarnya aku rasakan.",
      "Aku ingin kamu tahu bahwa semua yang tertulis di sini datang dari hati. Mungkin caraku menyampaikan sesuatu nggak selalu sempurna, tetapi aku benar-benar ingin kamu memahami setiap bagian dari surat ini.",
    ],
  },
  {
    heading: "Tentang satu bulan terakhir",
    paragraphs: [
      "Jujur, satu bulan terakhir ini menjadi salah satu masa paling sulit dalam hidupku.",
      "Aku tahu kehidupan tetap berjalan. Ada kuliah, tugas, praktikum, organisasi, kepanitiaan, teman-teman, dan banyak hal lain yang tetap harus aku kerjakan. Aku tetap harus bangun pagi, berangkat kuliah, mengerjakan tugas, mengikuti kegiatan, dan menjalani hari seperti biasanya. Dari luar mungkin semuanya terlihat normal. Aku masih bisa tertawa, masih bisa pergi bersama teman-teman, masih bisa mengunggah story, dan masih bisa terlihat seperti orang yang baik-baik saja.",
      "But honestly, most of the time, I'm not.",
      "Kadang aku pergi keluar hanya supaya nggak terus-menerus berada di kamar. Kadang aku mengunggah sesuatu karena memang harus menjalani aktivitas dan memenuhi tanggung jawabku. Aku punya tugas, proyek, ujian, dan berbagai hal yang nggak mungkin aku tinggalkan begitu saja. Tapi kalau semua kewajiban itu nggak ada, mungkin aku akan lebih sering menghabiskan waktu sendirian di kamar.",
      "Aku nggak tahu bagaimana menjelaskan keadaan ini tanpa terdengar berlebihan. Yang jelas, sejak kamu nggak lagi menjadi bagian dari hari-hariku, ada banyak hal yang terasa berubah. Kehidupan kuliahku, kehidupan sosialku, bahkan rutinitas kecil yang sebelumnya terasa biasa saja, semuanya ikut berubah.",
      "Aku tahu kamu pernah bilang bahwa setelah kita berpisah, kamu merasa lebih bebas, lebih bahagia, dan lebih hidup. Aku nggak akan menyangkal perasaanmu. Kalau memang itu yang kamu rasakan, aku menghormatinya.",
      "But my experience is completely different.",
      "Aku justru merasa kehilangan banyak hal sekaligus. Bukan cuma kehilangan pacar, tetapi juga kehilangan seseorang yang selama ini menjadi tempatku bercerita, seseorang yang selalu ingin aku temui, dan seseorang yang hampir selalu ada dalam pikiranku ketika aku menjalani hari.",
      "Mungkin bagi orang lain satu bulan bukan waktu yang terlalu lama. Tapi buatku, satu bulan tanpa kamu terasa panjang sekali.",
      "Aku masih sering memikirkanmu di tengah aktivitas. Bahkan ketika sedang bersama banyak orang, pikiranku tetap bisa kembali kepadamu. Kadang aku melihat sesuatu yang menarik, lalu secara otomatis berpikir bahwa mungkin kamu akan menyukainya. Kadang aku menemukan tempat makan baru dan langsung teringat ingin mengajakmu ke sana. Kadang aku mendengar cerita seseorang dan berpikir bahwa dulu aku pasti akan menceritakannya kepadamu.",
      "Hal-hal kecil seperti itu ternyata sulit sekali dihilangkan.",
      "Aku juga masih sering memimpikanmu. Dan anehnya, dalam mimpi itu aku masih bisa menjadi pacarmu. Aku masih bisa berbicara denganmu, menghabiskan waktu bersamamu, dan merasakan kebahagiaan yang sekarang sudah nggak bisa aku rasakan ketika bangun.",
      "Sometimes, I wish I could stay in those dreams a little longer.",
      "Aku tahu ini mungkin terdengar sederhana, tetapi ternyata kehilangan seseorang bukan cuma tentang nggak bisa bertemu dengannya lagi. Kehilangan seseorang juga berarti kehilangan kebiasaan-kebiasaan kecil yang sebelumnya bahkan nggak pernah kita pikirkan akan menjadi sesuatu yang dirindukan.",
    ],
  },
  {
    heading: "Hari ketika aku berhenti menghubungimu",
    paragraphs: [
      "Aku masih ingat percakapan terakhir kita sekitar tanggal 8 Desember. Setelah kurang lebih tiga minggu aku terus mencoba, meminta, dan berharap supaya kita bisa memperbaiki hubungan ini, akhirnya aku mendengar sesuatu yang sebenarnya paling aku takutkan.",
      "Pagi itu kamu menyampaikan bahwa sekalipun masih ada kesempatan untuk kembali bersama, kamu nggak ingin mengambil kesempatan tersebut karena kamu merasa lebih bahagia sekarang.",
      "Jujur, kalimat itu membuatku menyadari bahwa mungkin selama ini aku masih berharap pada sesuatu yang sebenarnya sudah tidak kamu inginkan.",
      "Aku akhirnya mencoba berhenti menghubungimu. Bukan karena aku sudah nggak punya sesuatu untuk disampaikan, tetapi karena aku mulai sadar bahwa terus-menerus memintamu kembali nggak akan mengubah apa yang kamu rasakan.",
      "Hari itu aku pergi bersama Kevin dan Tania sampai sekitar pukul setengah dua belas malam. Aku mencoba menghabiskan waktu di luar, mencoba melakukan hal-hal biasa, dan mencoba mengalihkan pikiranku. Tapi ketika perjalanan pulang, sekitar tengah malam, pikiranku masih dipenuhi banyak hal tentang kita.",
      "Dalam perjalanan itu aku sempat mengalami kecelakaan kecil karena kurang fokus dan mengenai jalan yang rusak. Standar tengah motorku sampai patah dan bergesekan dengan aspal. Kevin dan Tania datang membantu, lalu akhirnya aku bisa pulang sekitar pukul satu malam.",
      "Aku ingin menjelaskan bahwa kejadian itu bukan sesuatu yang disengaja, dan bukan juga sesuatu yang aku lakukan karena hubungan kita. Itu murni kecelakaan. Tapi memang saat itu pikiranku sedang sangat penuh. Bahkan ketika sedang berkendara pulang, pikiranku masih terus kembali kepada percakapan kita pagi itu.",
      "Aku nggak tahu kenapa semuanya harus terasa seberat ini. Aku hanya tahu bahwa hari itu menjadi salah satu hari yang membuatku benar-benar menyadari bahwa aku mungkin harus mulai belajar menjalani hidup tanpa kamu.",
    ],
  },
  {
    heading: "Tentang rencana yang pernah kita bayangkan",
    paragraphs: [
      "Sekarang aku juga sedang mencoba kembali fokus pada hal-hal lain. Aku mendapat tawaran untuk mengerjakan sebuah proyek website untuk UMKM. Kemungkinan besar aku masih punya waktu luang sampai setelah tahun baru, sebelum nantinya mulai mengerjakan proyek tersebut.",
      "Aku mencoba mengisi waktu dengan sesuatu yang bisa aku kerjakan. Tapi jujur, ada satu hal yang masih sering terlintas dalam pikiranku: rencana liburan semester ini.",
      "Dulu aku benar-benar menantikan liburan semester karena aku membayangkan akhirnya kita punya waktu lebih banyak untuk bersama. Setelah kurang lebih enam bulan menjalani hubungan jarak jauh, aku ingin sekali menghabiskan waktu denganmu secara langsung.",
      "Aku ingin mengajakmu pergi ke banyak tempat, mencoba makanan baru, jalan-jalan, mengunjungi tempat yang belum pernah kita datangi, menghabiskan waktu di rumah masing-masing, dan melakukan hal-hal sederhana yang mungkin bagi orang lain nggak terlalu istimewa.",
      "Aku hanya ingin punya lebih banyak waktu bersamamu.",
      "Tapi sekarang, semua rencana itu sudah nggak punya kepastian lagi. Aku bahkan nggak tahu kapan kita akan bertemu berikutnya. Mungkin saat liburan semester empat, mungkin juga nggak kalau nantinya kamu mengikuti KKN. Atau mungkin kita memang nggak akan punya kesempatan untuk bertemu lagi dalam waktu yang cukup lama.",
      "Aku juga sering mendengar bahwa kehilangan pasangan bisa sedikit terobati dengan menghabiskan waktu bersama teman-teman. Dan memang benar, teman-temanku membantu. Aku masih bisa tertawa, masih bisa pergi, dan masih bisa menikmati beberapa momen bersama mereka.",
      "Tapi mereka tetap nggak bisa menggantikan tempatmu.",
      "Bukan berarti teman-temanku kurang baik. Bukan berarti aku nggak menghargai kehadiran mereka. Hanya saja, tempat yang kamu punya dalam hidupku memang berbeda. Selama semester tiga, kita terbiasa bertemu paling tidak setiap dua hari sekali. Kamu menjadi bagian dari rutinitasku. Jadi ketika semua itu tiba-tiba hilang, tentu ada ruang yang nggak bisa langsung diisi oleh orang lain.",
      "Bahkan aku sampai kehilangan motivasi untuk beberapa hal yang sebelumnya ingin aku kerjakan. Salah satunya adalah ketika akhirnya aku memutuskan untuk mundur dari posisi Project Officer atau Ketua Pelaksana Ini Lho ITS 2027.",
      "Sebenarnya, keputusan itu bukan semata-mata karena aku kehilangan motivasi atau sedang nggak ingin menjalankan tanggung jawab. Ada alasan lain yang jauh lebih personal. Selama beberapa waktu terakhir, aku merasa bahwa aku sudah terlalu banyak membebani rekan-rekan dan timku.",
      "Aku merasa terlalu sering menghilang. Ada saat-saat ketika kondisiku sedang nggak stabil, sampai akhirnya aku memilih untuk nggak membuka media sosial sama sekali dan menarik diri dari banyak interaksi. Akibatnya, aku nggak bisa hadir sebagaimana seharusnya seseorang yang memegang tanggung jawab sebagai ketua pelaksana. Ada banyak hal yang seharusnya bisa aku bantu, ada komunikasi yang seharusnya aku jaga, dan ada tanggung jawab yang seharusnya aku jalankan, tetapi justru harus ditanggung atau diambil alih oleh rekan-rekanku.",
      "Dan jujur, salah satu hal yang membuat kondisiku semakin seperti itu adalah perpisahan kita.",
      "Kepergianmu dari hidupku menjadi salah satu kesedihan yang membuatku sangat-sangat goyah. Aku bahkan merasa nggak mampu mempertahankan diriku yang sebelumnya aku kenal. Aku yang biasanya ekstrovert, suka bersosialisasi, suka jalan-jalan, dan senang menghabiskan waktu bersama banyak orang, perlahan justru menarik diri dari semuanya.",
      "Aku menjadi lebih pendiam. Aku mulai membatasi diri untuk membuka HP, terutama media sosial. Bukan karena aku tiba-tiba nggak tertarik dengan kehidupan orang lain, tetapi karena setiap kali ada sesuatu yang berhubungan denganmu, aku merasa kesedihan itu datang lagi. Melihat sesuatu yang mengingatkanku kepadamu, mengetahui kabarmu, atau sekadar menemukan hal kecil yang berkaitan dengan kita terkadang sudah cukup untuk membuat suasana hatiku berubah.",
      "Akhirnya, aku lebih memilih untuk nggak terlalu banyak membuka media sosial dan mengurangi interaksi dengan orang lain. Aku kembali menjadi seseorang yang lebih sering mengurung diri, padahal sebelumnya aku justru menikmati kehidupan sosialku.",
      "Lama-kelamaan, aku merasa semakin sulit untuk hadir secara utuh, bahkan untuk orang-orang yang sebenarnya sedang bekerja bersamaku. Aku merasa terlalu sering menghilang, terlalu sering nggak stabil, dan terlalu sering membuat orang lain harus menyesuaikan diri dengan keadaanku.",
      "Aku merasa keberadaanku justru lebih banyak menjadi beban daripada memberikan kontribusi. Aku merasa nggak pantas untuk tetap berada di posisi tersebut ketika aku sendiri belum mampu memberikan komitmen dan kehadiran yang seharusnya diberikan kepada tim.",
      "Itulah salah satu alasan terbesar yang akhirnya membuatku memutuskan untuk mengundurkan diri dari posisi Ketua Pelaksana. Aku nggak ingin terus mempertahankan sebuah tanggung jawab ketika orang-orang di sekitarku justru harus menanggung lebih banyak hal karena kondisiku.",
      "Aku tahu keputusan itu mungkin mengecewakan beberapa orang. Tapi saat itu, aku merasa bahwa mundur adalah keputusan yang lebih bertanggung jawab daripada terus bertahan tanpa bisa menjalankan peranku dengan baik.",
      "Dan mengenai projekku, itu semata mata aku ambil karena aku tidak memiliki tujuan pada saat liburan, kamu tahu, tujuan utamaku selama ini adalah untuk bisa menghabiskan liburan bersamamau, tapi sekarang itu tidak akan terjadi.",
      "Aku memang senang mendapatkan kesempatan ini, tetapi jika semuanya berbalik posisi, aku akan selalu memilih untuk bisa liburan bersamamu dan menghabiskan waktu kita berdua, setelah lama tidak berjumpa."
    ],
  },
  {
    heading: "Tentang kesalahan dan penyesalanku",
    paragraphs: [
      "Aku ingin meminta maaf sebesar-besarnya atas semua hal yang pernah aku lakukan selama kurang lebih enam bulan hubungan kita.",
      "Aku sudah banyak memikirkan apa yang terjadi di antara kita. Aku mencoba melihat kembali bagaimana aku memperlakukanmu, bagaimana aku mengambil keputusan, bagaimana aku menghadapi masalah, dan bagaimana sikapku mungkin membuatmu merasa nggak nyaman.",
      "Aku sadar ada banyak hal yang seharusnya bisa aku lakukan dengan lebih baik.",
      "Salah satu hal yang paling aku sesali adalah bagaimana aku nggak menetapkan batasan yang jelas sejak awal, terutama dalam beberapa hubungan pertemananku dengan perempuan lain. Aku membawa beberapa kebiasaan dan cara berpikir dari pengalaman masa laluku. Ada hal-hal yang mungkin dulu aku anggap biasa, atau bahkan menjadi mekanisme untuk melindungi diriku sendiri setelah pengalaman buruk yang pernah aku alami.",
      "Tapi sekarang aku sadar bahwa pengalaman masa lalu nggak seharusnya menjadi alasan untuk membuatmu merasa nggak aman dalam hubungan kita.",
      "Aku seharusnya bisa memahami bahwa ketika aku sudah memilih untuk menjalin hubungan denganmu, ada tanggung jawab yang harus aku jalankan. Aku harus bisa menjaga batasan, menjaga kepercayaan, dan memastikan bahwa kamu nggak merasa berada di posisi kedua.",
      "Aku seharusnya nggak menunggu sampai kamu merasa cemburu, kecewa, atau mempertanyakan sikapku untuk mulai memahami bahwa ada sesuatu yang perlu diperbaiki.",
      "This is an explanation, not an excuse.",
      "Aku nggak ingin menggunakan pengalaman masa laluku untuk membenarkan kesalahan yang aku lakukan kepadamu. Aku tahu apa yang aku lakukan tetap menjadi tanggung jawabku sendiri.",
      "Satu bulan terakhir membuatku banyak berpikir. Aku mulai menyadari bahwa menjadi pasangan yang baik bukan hanya tentang memberikan perhatian, meluangkan waktu, atau berusaha memenuhi kebutuhan seseorang. Ada hal-hal yang jauh lebih mendasar, seperti menjaga kepercayaan, memahami batasan, dan membuat pasangan merasa aman.",
      "Aku juga sadar bahwa aku terkadang terlalu banyak memprotes caramu menghadapi masalah. Aku sering mempertanyakan ketika kamu memilih diam, ketika kamu sulit mengungkapkan sesuatu, atau ketika emosimu sedang nggak stabil. Mungkin aku merasa bahwa komunikasi harus segera dilakukan agar masalah bisa selesai, tetapi aku nggak selalu memahami bahwa setiap orang punya cara yang berbeda untuk menghadapi sesuatu.",
      "Aku seharusnya bisa lebih sabar. Aku seharusnya bisa memahami kamu tanpa terus-menerus membuatmu merasa harus menjelaskan segala sesuatu saat itu juga.",
      "Aku masih punya banyak kekurangan, dan aku nggak akan mengatakan bahwa aku sudah menjadi seseorang yang sempurna hanya karena sekarang aku menyadari kesalahanku.",
      "Tapi aku benar-benar ingin berubah.",
      "Kalau suatu hari kita punya kesempatan untuk bersama lagi, aku ingin menjadi pasangan yang lebih baik. Kalau ternyata kita nggak punya kesempatan itu, aku tetap ingin membawa pelajaran ini ke dalam kehidupanku selanjutnya.",
      "Aku nggak ingin mengulangi kesalahan yang sama, baik kepadamu maupun kepada siapa pun yang nantinya menjadi bagian dari hidupku.",
      "Aku juga ingin kamu tahu bahwa meskipun ada beberapa hal di akhir hubungan kita yang masih membuatku merasa sedih dan kecewa, aku tetap bisa mengakui kesalahanku sendiri. Dua hal itu bisa terjadi bersamaan. Aku bisa merasa terluka oleh apa yang terjadi, tetapi aku juga tetap bertanggung jawab atas hal-hal yang pernah aku lakukan.",
      "Aku benar-benar minta maaf, Clar.",
    ],
  },
  {
    heading: "Tentang dirimu dan hal-hal yang pernah kamu ubah dalam hidupku",
    paragraphs: [
      "Ada satu hal yang mungkin belum pernah aku ceritakan sepenuhnya kepadamu.",
      "Sebelum mengenalmu lebih dekat, sebenarnya aku sudah cukup lama nggak punya keinginan untuk menjalin hubungan lagi. Setelah pengalaman hubungan sebelumnya, aku merasa nggak ingin mengulangi hal yang sama. Aku mungkin masih ingin punya seseorang untuk diajak berbicara, tetapi aku nggak punya keberanian dan energi untuk benar-benar membuka hati lagi.",
      "Ketika masuk universitas, aku melihat banyak hal baru. Lingkungan yang lebih luas, orang-orang baru, kesempatan baru, dan berbagai hal yang membuatku merasa masih banyak yang harus aku kejar.",
      "Aku merasa masih tertinggal dalam beberapa hal. Aku ingin memperbaiki diriku sendiri terlebih dahulu. Aku ingin fokus kuliah, mengembangkan kemampuan, mencari pengalaman, bekerja, dan mulai membangun kondisi finansial yang lebih baik.",
      "Aku bahkan pernah berpikir bahwa urusan hubungan bisa menunggu. Kalau suatu hari aku bertemu seseorang, mungkin aku hanya akan menjalani hubungan yang santai, tanpa komitmen yang terlalu serius. Aku nggak pernah benar-benar membayangkan akan menjadikan seseorang sebagai bagian penting dari masa kuliahku.",
      "Tapi kemudian kamu datang.",
      "Kamu mengubah banyak hal yang sebelumnya sudah aku tetapkan sendiri. Aku yang awalnya nggak ingin punya pacar, akhirnya ingin menjalin hubungan denganmu. Aku yang awalnya merasa nggak perlu terlalu dekat dengan seseorang, akhirnya ingin menghabiskan waktu sebanyak mungkin denganmu. Aku yang sebelumnya nggak pernah membayangkan melakukan sleep call, akhirnya terbiasa melakukannya.",
      "Bahkan ada beberapa prinsip kecil yang sebelumnya aku pegang, tetapi perlahan berubah setelah mengenalmu.",
      "Kamu membuatku melihat hubungan dari sudut pandang yang berbeda. Kamu membuatku sadar bahwa mungkin menjalin hubungan ketika masih kuliah bukan selalu sesuatu yang harus dihindari. Bahwa kita tetap bisa bertumbuh, mengejar pendidikan, membangun karier, dan pada saat yang sama memiliki seseorang untuk diajak menjalani proses itu bersama.",
      "Sebelumnya aku ingin menjadi lebih baik supaya suatu hari nanti aku siap untuk seseorang yang tepat. Tapi ketika bersamamu, aku ingin menjadi lebih baik karena aku ingin tumbuh bersamamu.",
      "Aku ingin punya penghasilan yang lebih baik supaya bisa memberikan sesuatu yang lebih baik untukmu. Aku ingin memperbaiki fisikku. Aku ingin punya mimpi yang lebih besar. Aku ingin mengembangkan diriku, bukan hanya untuk kepentinganku sendiri, tetapi juga karena aku ingin menjadi seseorang yang pantas berdiri di sampingmu.",
      "Aku ingin kita saling mendukung. Aku ingin melihat kamu berhasil dengan mimpimu, dan aku juga ingin kamu melihatku berhasil dengan mimpi-mimpiku.",
      "Aku ingin kita tumbuh bersama.",
      "Itulah salah satu alasan mengapa kehilanganmu terasa begitu berat. Karena yang hilang bukan hanya hubungan yang sedang aku jalani, tetapi juga seseorang yang pernah menjadi bagian dari gambaran masa depanku.",
      "Aku tahu mungkin suatu hari nanti aku akan kembali menjalin hubungan dengan seseorang. Tapi jujur, aku nggak merasa siap untuk memikirkan itu dalam waktu dekat. Mungkin beberapa tahun lagi, mungkin empat atau lima tahun lagi, atau entah kapan. Untuk sekarang, aku ingin kembali fokus pada diriku sendiri seperti rencana awalku.",
      "Tapi setidaknya, kamu sudah membuktikan kepadaku bahwa ada hubungan yang bisa terasa sangat berarti meskipun dijalani ketika kita masih kuliah.",
      "Aku nggak pernah menganggap kehadiranmu sebagai kesalahan.",
      "Kadang aku masih bertanya-tanya, kenapa semuanya harus berakhir seperti ini? Apa aku benar-benar pantas kehilangan seseorang yang sangat aku sayangi? Kenapa setelah pengalaman sebelumnya, aku kembali harus menghadapi kehilangan yang sama sekali nggak aku inginkan?",
      "Aku hanya ingin punya seseorang untuk diajak berbicara, bertumbuh, dan membangun mimpi bersama. Aku ingin menyayangi seseorang dan disayangi kembali. Aku ingin punya hubungan yang bisa dijaga bersama-sama.",
      "Dan selama enam bulan itu, aku merasa sangat bahagia karena aku punya kamu.",
    ],
  },
  {
    heading: "Terima kasih untuk enam bulan kita",
    paragraphs: [
      "Aku ingin berterima kasih untuk semua hal yang pernah kamu berikan kepadaku.",
      "Terima kasih karena sudah hadir dalam hidupku. Terima kasih karena pernah meluangkan waktu untukku, mendengarkan ceritaku, memahami kebiasaanku, dan menerima banyak sisi diriku yang mungkin nggak semua orang tahu.",
      "Aku memang orang yang cukup logis dalam banyak hal. Tapi ketika sudah menyangkut seseorang yang aku sayangi, aku bisa menjadi sangat memperhatikan hal-hal kecil. Aku bisa menyadari perubahan sikap, perubahan cara berbicara, atau sesuatu yang mungkin terlihat sepele bagi orang lain.",
      "Aku selalu ingin kita membicarakan masalah ketika ada sesuatu yang terasa berbeda. Aku ingin memahami apa yang sedang terjadi, mencari jalan tengah, dan memperbaiki hal-hal yang mungkin membuat hubungan kita menjadi kurang baik.",
      "Mungkin caraku nggak selalu tepat. Mungkin terkadang aku terlalu banyak bertanya atau terlalu ingin menyelesaikan sesuatu dengan cepat. Tapi semua itu karena aku benar-benar ingin hubungan kita berjalan dengan baik.",
      "Terima kasih sudah pernah menjadi seseorang yang bisa membuatku merasa bahagia. Baik ketika kita menjalani hubungan jarak jauh maupun ketika akhirnya bisa bertemu secara langsung.",
      "Aku nggak pernah menyesal menjalani hubungan ini. Bahkan kalau waktu bisa diulang, aku tetap ingin mengenalmu dan mendekatimu. Aku hanya ingin kali ini bisa melakukan lebih banyak hal dengan benar.",
      "Kita memang punya banyak perbedaan. Kita pernah bertengkar, salah paham, dan memiliki cara pandang yang nggak selalu sama. Tapi aku nggak pernah berharap kamu menjadi orang lain. Aku nggak pernah ingin mengubahmu menjadi seseorang yang sepenuhnya sesuai dengan keinginanku.",
      "Aku senang mengenal kamu sebagai dirimu sendiri.",
      "Aku senang dengan cara kamu berbicara, cara kamu bercerita, cara kamu tertawa, dan banyak hal kecil yang mungkin sekarang justru menjadi sesuatu yang paling aku rindukan.",
      "Aku juga ingin berterima kasih karena kamu pernah membuatku mengenal sisi diriku yang sebelumnya nggak terlalu aku sadari. Ada bagian dari diriku yang baru muncul ketika aku bersamamu. Ada kebiasaan yang berubah, ada cara berpikir yang berkembang, dan ada banyak hal yang akhirnya aku pelajari tentang diriku sendiri.",
      "You made me want to become a better person.",
      "Aku juga ingin kamu tahu bahwa kebahagiaanku ketika bersamamu memang berbeda. Aku bisa bahagia ketika bersama teman-temanku, ketika melakukan hal yang aku sukai, atau ketika berhasil menyelesaikan sesuatu. Tapi kebahagiaan itu nggak sama dengan perasaan yang aku punya ketika bersamamu.",
      "Aku pernah benar-benar bahagia karena menjadi pacarmu.",
      "Dan aku bersyukur pernah merasakan itu.",
    ],
  },
  {
    heading: "Tentang kehilangan kamu sebagai pacar dan teman",
    paragraphs: [
      "Sebenarnya, sebelum menjadi pasangan, kita sudah lebih dulu menjadi teman.",
      "Aku tahu sejak awal bahwa ketika aku memutuskan untuk mendekatimu secara romantis, ada risiko bahwa kalau hubungan kita nggak berhasil, aku mungkin akan kehilangan pertemanan yang sudah kita bangun sebelumnya.",
      "Tapi jujur, aku nggak pernah benar-benar membayangkan bahwa semuanya akan berakhir secepat ini.",
      "Dalam pikiranku, kemungkinan terburuk adalah kamu menolak perasaanku sebelum kita menjalin hubungan. Atau kalau memang kita bersama, aku berharap hubungan itu bisa berlangsung cukup lama dan berkembang menjadi sesuatu yang lebih serius.",
      "Aku nggak pernah membayangkan bahwa dalam waktu kurang dari satu tahun, aku bisa kehilangan dua peran sekaligus: kehilangan kamu sebagai pacar dan mungkin juga kehilangan kamu sebagai teman.",
      "Sebelum menjadi pacarmu, aku sudah menganggapmu sebagai seseorang yang baik. Kamu termasuk orang yang ada di lingkaran pertemananku, bahkan di Close Friends akun keduaku yang jumlahnya nggak sampai dua puluh orang. Aku pernah membagikan banyak hal di sana, dan kamu menjadi salah satu orang yang aku izinkan untuk melihat sisi kehidupan yang nggak selalu aku tunjukkan kepada semua orang.",
      "Aku menganggapmu sebagai teman yang baik, lucu, menyenangkan, dan tentu saja cantik.",
      "Aku senang mengenalmu bahkan sebelum semuanya berubah menjadi hubungan romantis.",
      "Makanya, ada bagian kecil dari diriku yang merasa sedih karena hubungan kita justru membuatku kehilangan pertemanan yang sebelumnya aku hargai. Tapi jangan salah paham. Itu bukan berarti aku menyesal pernah menjadikanmu pacarku. Aku nggak pernah berharap kita kembali menjadi teman hanya karena aku menyesal pernah mencintaimu.",
      "Kalau waktu bisa diulang, aku tetap akan mendekatimu. Aku tetap ingin menyatakan perasaanku. Aku tetap ingin menjadi pacarmu. Aku hanya berharap aku bisa melakukan semuanya dengan lebih baik.",
      "Kamu pernah bertanya apakah kita masih bisa menjadi teman, dan aku tahu itu mungkin terdengar sederhana. Tapi buatku, jawabannya nggak sesederhana itu.",
      "Aku masih sangat menyayangimu. Aku belum benar-benar bisa memisahkan perasaanku sebagai seseorang yang pernah menjadi pacarmu dengan keinginanku untuk tetap mengenalmu sebagai teman. Aku juga sadar bahwa kalau kita langsung berteman ketika perasaanku masih sebesar ini, mungkin aku justru akan semakin sulit untuk melanjutkan hidup.",
      "Tapi aku tetap berharap kita nggak harus kehilangan satu sama lain sepenuhnya.",
      "Aku nggak ingin menjadi seseorang yang terus-menerus mengganggumu, mengirim pesan ketika kamu nggak ingin membalas, atau membuatmu merasa nggak nyaman. Aku juga nggak ingin memaksakan pertemanan ketika kamu memang membutuhkan jarak.",
      "Kalau suatu hari kamu sudah nyaman, aku ingin kita bisa kembali berbicara seperti teman. Teman yang benar-benar teman. Bukan seseorang yang terus meminta hubungan itu kembali, bukan seseorang yang selalu mengganggu, dan bukan seseorang yang membuatmu merasa harus menjaga jarak.",
      "Aku ingin bisa mengetahui kabarmu tanpa membuatmu merasa terbebani. Aku ingin bisa mendengar ceritamu tanpa selalu mengaitkannya dengan hubungan kita yang sudah berakhir.",
      "And who knows, mungkin suatu hari nanti kehidupan akan memberikan kita kesempatan yang berbeda.",
      "Aku nggak tahu.",
    ],
  },
  {
    heading: "Tentang harapan dan kesempatan untuk kembali",
    paragraphs: [
      "Ada satu hal yang ingin aku sampaikan dengan sangat jujur.",
      "Sampai sekarang, aku masih berharap kita bisa kembali bersama.",
      "Aku tahu mungkin kamu sudah kehilangan harapan itu. Aku tahu mungkin kamu sudah sampai pada titik ketika kamu nggak lagi ingin mencoba. Tapi aku belum berada di titik yang sama.",
      "Bahkan setelah semua yang terjadi, aku masih ingin memperbaiki hubungan ini. Aku masih ingin mendapatkan kesempatan untuk membuktikan bahwa aku bisa menjadi pasangan yang lebih baik. Aku masih ingin kita bisa figure things out, make it work, grow together, and achieve our dreams together.",
      "Aku nggak tahu apakah kesempatan itu akan datang dalam waktu dekat atau justru bertahun-tahun lagi. Aku juga nggak tahu apakah suatu hari nanti kita masih memiliki perasaan yang sama.",
      "Tapi aku masih menyimpan harapan itu.",
      "Sebenarnya, aku bukan orang yang suka menunggu tanpa kepastian. Aku butuh afeksi, aku butuh kejelasan, dan aku nggak pernah menyukai posisi mencintai seseorang dalam diam. Bahkan dalam hubungan sebelumnya, aku nggak pernah ingin berada dalam keadaan seperti itu.",
      "But for you, I broke my own rules.",
      "Aku bersedia menghadapi sesuatu yang sebelumnya selalu aku hindari karena aku masih ingin kamu ada dalam hidupku.",
      "Tapi aku juga belajar bahwa keinginan seseorang nggak bisa menjadi alasan untuk memaksakan keinginan orang lain. Kalau kamu memang sudah nggak ingin bersama denganku, aku harus menghormati keputusan itu.",
      "Aku nggak ingin kita kembali hanya karena kamu merasa kasihan. Aku nggak ingin kita kembali hanya karena kamu merasa nggak enak menolakku. Aku ingin kalau suatu hari kita kembali, itu karena kamu memang ingin bersamaku.",
      "Aku ingin kita memilih satu sama lain dengan sadar.",
      "Kalau kita kembali, aku ingin kita kembali sebagai dua orang yang sudah belajar dari kesalahan masing-masing. Aku ingin hubungan yang lebih sehat, komunikasi yang lebih baik, dan rasa aman yang bisa kita bangun bersama.",
      "Aku nggak ingin kita hanya mengulang hubungan yang sama dengan masalah yang sama.",
      "Tapi kalau ternyata kesempatan itu nggak pernah datang, aku akan mencoba menerima bahwa mungkin memang kita punya jalan masing-masing.",
      "Aku nggak tahu kapan aku akan benar-benar bisa menerima semuanya. Tapi aku akan belajar.",
    ],
  },
  {
    heading: "Tentang keluarga dan ibumu",
    paragraphs: [
      "Ada beberapa hal yang juga ingin aku sampaikan kepada keluargamu.",
      "Aku ingin berterima kasih kepada mamahmu karena pernah menerima kehadiranku. Aku pernah menyampaikan beberapa hal kepada beliau yang mungkin sulit aku sampaikan langsung kepadamu, terutama setelah hubungan kita berakhir.",
      "Aku benar-benar menghargai kebaikan beliau. Aku senang pernah mengenal seseorang dari keluargamu yang bisa menerima aku dengan baik.",
      "Terima kasih karena pernah memberikan ruang untukku menjadi bagian kecil dari kehidupan kalian. Terima kasih karena sudah menyambutku dengan baik.",
      "Aku juga ingin meminta maaf apabila selama ini ada hal-hal yang membuat mamahmu merasa nggak nyaman karena aku atau karena hubungan kita.",
      "Aku tahu hubungan antara kamu dan keluargamu adalah sesuatu yang penting. Aku nggak pernah ingin kehadiranku justru membuat hubungan itu menjadi buruk.",
      "Aku juga ingin berterima kasih kepada ayahmu dan seluruh keluargamu. Semoga semuanya selalu sehat dan diberikan banyak hal baik.",
      "Aku pernah bercerita kepada mamahku sendiri tentang beberapa hal yang terjadi setelah hubungan kita berakhir. Mungkin beliau menyadari ada perubahan dalam diriku. Beliau beberapa kali menanyakan kabarku dan bagaimana hubunganku denganmu.",
      "Aku nggak menceritakan semua detail yang terjadi. Ada beberapa hal yang memang lebih banyak aku sampaikan kepada mamahmu.",
      "Tapi ada satu kalimat dari mamahku yang sampai sekarang masih aku ingat:",
      '"If we were really meant to be, then we will be."',
      "Kalimat itu mengingatkanku pada sesuatu yang mungkin selama ini juga kamu yakini. Kalau memang kita ditakdirkan bersama, mungkin suatu hari nanti kita akan dipertemukan kembali.",
      "Aku percaya bahwa ada hal-hal yang memang berada di luar kendali manusia. Tapi aku juga percaya bahwa sesuatu yang baik tetap perlu diperjuangkan.",
      "Aku nggak ingin hanya duduk diam dan menyerahkan semuanya kepada takdir tanpa pernah berusaha. Aku sudah berusaha memperbaiki hubungan ini karena memang aku menginginkannya. Tapi aku juga mulai memahami bahwa ada batas ketika usaha seseorang harus berhenti, terutama ketika orang yang ingin diperjuangkan sudah nggak menginginkan hal yang sama.",
      "Aku pernah menggambarkan keadaan kita seperti sebuah pintu.",
      "Kamu berada di dalam sebuah ruangan. Kamu menutup pintunya dan menguncinya. Sementara aku berada di luar.",
      "Aku bisa mengetuknya berkali-kali, bisa memanggil namamu, bahkan mungkin mencoba memaksanya terbuka. Tapi kalau kamu memang nggak ingin membukanya, semua itu nggak akan membuatmu dengan sukarela menerima kehadiranku.",
      "Dan bahkan kalau aku berhasil membuka pintu itu dengan paksa, belum tentu kamu akan menyambutku dengan baik.",
      "Aku nggak ingin seperti itu.",
      "Aku ingin kalau suatu hari pintu itu terbuka, kamu memang ingin aku masuk.",
      "Kalau memang kita ditakdirkan untuk kembali bersama, aku berharap kita dipertemukan lagi dalam keadaan yang jauh lebih baik. Kamu sudah menjadi seseorang yang lebih memahami dirimu sendiri, aku juga sudah menjadi seseorang yang lebih dewasa. Kita sudah lebih mampu menjaga perasaan masing-masing dan nggak mengulangi kesalahan yang sama.",
    ],
  },
  {
    heading: "Untuk terakhir kalinya, terima kasih",
    paragraphs: [
      "Aku ingin berterima kasih sekali lagi karena sudah menjadi bagian dari hidupku selama enam bulan ini.",
      "Terima kasih karena pernah memilihku. Terima kasih karena pernah memberikan kesempatan kepadaku untuk mengenalmu lebih dekat. Terima kasih karena pernah membuatku menjadi seseorang yang begitu bahagia.",
      "Aku nggak tahu apakah kamu menyadari seberapa besar tempat yang pernah kamu punya dalam hidupku.",
      "Aku mungkin nggak selalu bisa menunjukkan perasaanku dengan cara yang tepat. Tapi aku benar-benar ingin kamu tahu bahwa aku pernah menyayangimu sedalam ini.",
      "Aku nggak pernah menganggapmu sebagai sebuah kesalahan. Aku nggak pernah menyesal pernah mengenalmu. Aku juga nggak pernah berharap waktu kita bersama nggak pernah terjadi.",
      "Kalau aku bisa mengulang waktu, aku tetap ingin bertemu denganmu. Aku tetap ingin mengenalmu. Aku tetap ingin mengajakmu berbicara. Aku tetap ingin menyatakan perasaanku. Aku tetap ingin menjadikanmu pacarku.",
      "Aku hanya ingin melakukan beberapa hal dengan lebih baik.",
      "Kamu pernah menjadi salah satu bagian terbaik dari masa kuliahku. Kamu menjadi seseorang yang membuatku punya alasan untuk menantikan hari esok. Seseorang yang ingin aku temui setelah menjalani hari yang melelahkan. Seseorang yang ingin aku ceritakan tentang hal-hal kecil sekalipun.",
      "Aku pernah membayangkan banyak hal bersamamu. Dan mungkin memang nggak semua hal yang kita bayangkan bisa terjadi.",
      "Tapi aku tetap bersyukur pernah punya kesempatan untuk membayangkannya bersamamu.",
    ],
  },
  {
    heading: "Untuk perjalananmu setelah ini",
    paragraphs: [
      "Clar, setelah semua ini, aku ingin kamu tetap mengejar semua mimpimu.",
      "Semangat untuk semester empatnya. Semangat kalau nanti kamu mengikuti KKN. Semangat untuk kegiatan BEM kalau memang kamu memutuskan untuk melanjutkannya. Semangat untuk skripsi, wisuda, koas, sampai nanti sumpah dokter.",
      "Aku berharap semua proses itu berjalan dengan baik.",
      "Semoga kamu bisa mencapai target kelulusan yang selama ini kamu inginkan. Semoga kamu mendapatkan pekerjaan pertama yang baik. Dan semoga suatu hari nanti kamu benar-benar bisa membuka klinik milikmu sendiri.",
      "Aku dulu ingin sekali menjadi orang yang bisa mendukung semua proses itu. Aku ingin menemanimu dari awal, melihat kamu berjuang, melihat kamu menghadapi kesulitan, sampai akhirnya berhasil mendapatkan sesuatu yang selama ini kamu impikan.",
      "Aku ingin menjadi orang yang bisa bilang bahwa aku bangga kepadamu.",
      "Tapi kalau ternyata sekarang aku nggak bisa menemanimu secara langsung, aku tetap berharap kamu berhasil.",
      "Aku juga berharap kamu bisa membawa dirimu sendiri ke arah yang lebih baik, membahagiakan mamahmu, adikmu, dan seluruh keluargamu. Semoga hubunganmu dengan masmu juga selalu baik.",
      "Jangan terlalu keras sama dirimu sendiri. Jangan lupa istirahat. Jangan lupa makan. Jangan lupa menikmati hal-hal kecil di tengah kesibukanmu.",
      "Dan kalau suatu hari aku melihat kabar baikmu melalui story Instagram, entah itu di third, second, atau first account-mu, aku akan ikut senang.",
      "Mungkin aku nggak akan lagi menjadi orang yang kamu ceritakan secara langsung tentang semua pencapaianmu. Tapi aku tetap ingin kamu berhasil.",
    ],
  },
  {
    heading: "Permintaan maaf untuk semua orang",
    paragraphs: [
      "Sebelum benar-benar mengakhiri surat ini, ada beberapa hal lagi yang ingin aku sampaikan.",
      "Aku ingin meminta maaf sebesar-besarnya kepada mamahmu apabila selama ini pernah ada pertengkaran atau kesalahpahaman antara kamu dan mamah karena kehadiranku atau karena hubungan kita.",
      "Aku juga ingin meminta maaf kepada ayahmu dan masmu apabila pernah ada perselisihan atau hal-hal yang membuat hubungan kalian menjadi kurang baik karena aku.",
      "Tolong sampaikan salam dan rasa terima kasihku kepada mamahmu, ya. Aku sangat berterima kasih karena beliau pernah menerima kehadiranku dalam hidupmu.",
      "Aku juga ingin meminta maaf kepada seluruh teman-temanmu, baik yang ada di Jember maupun yang ada di Blitar.",
      "Tolong sampaikan rasa terima kasihku kepada Nadia, Naya, Nadea, Jasmine, dan Diandra. Aku senang karena mereka pernah menerima aku sebagai seseorang yang hadir dalam kehidupanmu. Terima kasih karena pernah membantu, memberikan nasihat, dan menemanimu ketika kamu sedang menghadapi sesuatu, termasuk ketika hubungan kita sedang nggak baik-baik saja.",
      "Aku juga ingin meminta maaf kepada Grace. Jujur, sampai sekarang mungkin masih ada beberapa hal yang membuatku merasa kecewa dan merasa bahwa kehadirannya turut menyebabkan banyak masalah dalam hubungan kita. But still, I want to say sorry to her. Aku nggak ingin surat terakhir ini menjadi tempat untuk menyimpan dendam kepada siapa pun.",
      "Kepada teman-temanmu, terima kasih karena pernah mendengarkan ceritamu. Terima kasih kalau selama ini mereka sudah berusaha memberikan sudut pandang yang baik, membantu kamu mengambil keputusan, dan menemanimu ketika kamu sedang tidak baik-baik saja. Aku nggak pernah berharap mereka harus selalu berada di pihakku. Aku hanya berharap kamu selalu dikelilingi orang-orang yang benar-benar peduli dan menginginkan hal baik untukmu.",
      "Dan terutama, kepada kamu sendiri, Clar, sekali lagi aku minta maaf.",
      "Maaf atas semua hal yang pernah aku lakukan, baik yang aku sadari maupun yang mungkin baru kamu rasakan setelah semuanya terjadi. Maaf karena pernah membuatmu sedih, marah, kecewa, merasa malu, atau bahkan mempertanyakan dirimu sendiri.",
      "Maaf karena ada beberapa hal yang seharusnya bisa aku lakukan dengan lebih baik, tetapi justru baru benar-benar aku pahami setelah kehilanganmu.",
      "Aku sangat-sangat sayang sama kamu.",
      "I love you, sayangku.",
    ],
  },
  {
    heading: "Tentang kita, dan kemungkinan di masa depan",
    paragraphs: [
      "Kalau kita melihat kembali perjalanan kita, semuanya sebenarnya terasa begitu cepat.",
      "Akhir Januari aku mulai mengambil langkah untuk mendekatimu. Bulan April kita pertama kali bertemu di Surabaya. Tanggal 9 Mei kita bertemu lagi di Surabaya, dan di sana aku menyatakan perasaanku kepadamu. You told me that you felt the same way.",
      "Lalu tanggal 28 Mei, kita akhirnya resmi bersama.",
      "We were finally official.",
      "Setelah sekian lama aku benar-benar nggak membuka hati untuk seseorang, akhirnya aku punya seseorang yang bisa aku sebut sebagai pacarku lagi.",
      "Aku ingat betapa bahagianya aku saat itu. Betapa senangnya mengetahui bahwa perasaanku ternyata nggak bertepuk sebelah tangan. Betapa menyenangkannya mengetahui bahwa setelah semua keraguan dan pertimbangan yang aku punya, akhirnya kita benar-benar memilih satu sama lain.",
      "Lalu tanggal 15 November, semuanya selesai.",
      "Dari akhir Januari sampai 15 November. Dari seseorang yang awalnya hanya ingin aku kenal lebih dekat, menjadi seseorang yang pernah aku panggil sayang setiap hari, lalu kembali menjadi seseorang yang mungkin hanya bisa aku kenang dari jauh.",
      "Enam bulan yang sangat singkat, sangat berkesan, sangat membahagiakan, dan sekaligus sangat menyakitkan ketika harus berakhir.",
      "Tapi satu hal yang pasti, aku nggak pernah menyesal pernah menjalani semuanya bersamamu.",
      "Dan sebelum benar-benar mengakhiri surat ini, ada satu hal lagi yang ingin aku pastikan kepadamu.",
      "Aku nggak pernah menyesal pernah memiliki kamu dalam hidupku. Aku nggak pernah merasa bahwa kamu kurang untukku. Aku juga nggak pernah menganggap bahwa kamu adalah seseorang yang gagal menjadi pasangan yang baik untukku.",
      "Aku sadar, pada dasarnya kita hanya dua manusia biasa. Dua orang yang sama-sama punya kekurangan, sama-sama sedang belajar memahami kehidupan, dan sama-sama belum tentu tahu bagaimana cara memperlakukan seseorang dengan sempurna.",
      "Aku percaya bahwa kita nggak pernah benar-benar punya niat untuk saling menyakiti. Aku percaya bahwa apa yang pernah kita katakan dan rasakan satu sama lain bukan sesuatu yang dibuat-buat. Aku percaya kamu pernah benar-benar menyayangiku. Dan aku juga berharap kamu percaya bahwa selama ini aku benar-benar menyayangimu.",
      "Mungkin memang ada banyak hal yang belum bisa kita pahami. Ada perbedaan yang belum bisa kita jembatani, ada masalah yang belum bisa kita selesaikan, dan ada perasaan yang belum bisa kita sampaikan dengan cara yang tepat. Pada akhirnya, kita masih saling menyakiti meskipun mungkin nggak pernah benar-benar menginginkannya.",
      "But maybe this is part of growing up.",
      "Mungkin ini salah satu fase pendewasaan yang harus kita lewati. Fase ketika kita menyadari bahwa rasa sayang saja ternyata belum selalu cukup untuk membuat dua orang bisa mempertahankan hubungan. Kita masih perlu belajar memahami, mengendalikan diri, berkomunikasi, dan menjadi versi terbaik dari diri kita masing-masing.",
      "Dan jujur, kepergianmu dari hidupku menjadi salah satu pukulan paling telak yang pernah aku terima.",
      "Mungkin ketika kamu membaca kalimat ini, kamu akan berpikir bahwa aku terlalu berlebihan atau bahkan terdengar alay. Tapi aku benar-benar merasakannya seperti itu. Aku nggak pernah membayangkan atau mempersiapkan diriku untuk kemungkinan bahwa suatu hari kita akan berpisah. At least, aku nggak pernah membayangkan semuanya akan terjadi secepat ini dan semendadak ini.",
      "Selama kita bersama, aku selalu punya harapan bahwa hubungan kita bisa bertahan lama. Aku selalu membayangkan bahwa kita bisa be together forever, atau setidaknya kalau suatu hari ada masalah yang terasa begitu besar dan sulit diselesaikan, kita akan tetap mencoba mencari jalan keluarnya bersama-sama.",
      "Aku selalu berpikir bahwa kalau ada sesuatu yang nggak bisa kita selesaikan hari ini, mungkin kita bisa menyelesaikannya besok. Kalau belum bisa besok, mungkin minggu depan. We will try to fix it, we will find a way, and we will figure things out together.",
      "Aku nggak pernah membayangkan bahwa salah satu kemungkinan yang justru terjadi adalah kita berhenti mencoba bersama-sama.",
      "Ketika kamu benar-benar pergi dari hidupku, ada sesuatu dalam diriku yang rasanya ikut hilang. Aku masih menjalani hari, masih kuliah, masih berbicara dengan orang lain, masih tertawa sesekali, dan masih melakukan hal-hal yang harus aku lakukan. But something inside me felt different after that day.",
      "Rasanya seperti ada bagian dari diriku yang tertinggal di hari ketika kita berakhir. Tubuhku masih menjalani kehidupan seperti biasa, tetapi ada bagian dari diriku yang belum benar-benar bisa ikut berjalan. I'm still here, I'm still living my days, but I haven't felt fully alive since that day.",
      "Aku nggak tahu bagaimana menjelaskan perasaan itu dengan lebih sederhana. Aku hanya tahu bahwa kehilanganmu memberikan dampak yang jauh lebih besar daripada yang pernah aku bayangkan.",
      "Tapi Clar, di tengah semua perasaan itu, ada satu hal yang benar-benar ingin aku harapkan untukmu.",
      "You have to live your life to the fullest, okay?",
      "Kamu harus tetap bahagia. Kamu harus tetap mengejar semua mimpimu. Kamu harus tetap tertawa, menghabiskan waktu bersama teman-temanmu, mengunjungi tempat-tempat yang ingin kamu datangi, mencoba hal-hal baru, dan menemukan banyak alasan untuk menikmati kehidupanmu.",
      "Aku ingin kamu menemukan tempat di mana kamu bisa merasa nyaman menjadi dirimu sendiri. Aku ingin kamu menemukan orang-orang yang membuatmu merasa diterima. Aku ingin kamu punya banyak momen yang membuatmu tertawa sampai lupa waktu. Aku ingin kamu punya kehidupan yang selama ini kamu impikan.",
      "Jangan berhenti melakukan hal-hal yang kamu sukai hanya karena hubungan kita sudah berakhir. Jangan berhenti mengejar sesuatu hanya karena ada bagian dari masa lalumu yang nggak berjalan sesuai harapan.",
      "Please, keep living. Keep laughing. Keep chasing your dreams.",
      "Dan kalau suatu hari nanti kamu benar-benar mendapatkan semua hal yang selama ini kamu perjuangkan, aku berharap kamu bisa menikmati setiap detiknya. Aku berharap kamu bisa melihat dirimu sendiri dan merasa bangga dengan semua yang sudah berhasil kamu lewati.",
      "Aku akan ikut senang mengetahui bahwa kamu bahagia. I will be happy to see you happy.",
      "Mungkin aku nggak akan lagi berada di sampingmu ketika semua hal baik itu terjadi. Mungkin aku hanya bisa mengetahuinya dari jauh. Tapi aku tetap ingin kamu mendapatkan semuanya.",
      "Aku nggak tahu apakah kita memang harus melewati semua ini terlebih dahulu sebelum akhirnya bisa bertemu kembali. Aku juga nggak tahu apakah suatu hari nanti kehidupan akan memberikan kita kesempatan yang sama sekali berbeda.",
      "Tapi kalau suatu saat, entah besok, bulan depan, tahun depan, atau kapan pun di masa depan, kesempatan itu benar-benar datang, dan aku masih punya pilihan untuk memperjuangkan kita kembali, I will take that.",
      "Aku akan memilih untuk mencoba lagi.",
      "Tapi kali ini, aku juga membutuhkanmu. Aku nggak bisa memperbaiki hubungan yang dibangun oleh dua orang sendirian. Aku ingin kalau suatu hari kita kembali, kamu juga punya keinginan yang sama untuk memperbaikinya. Aku ingin kita sama-sama berusaha, sama-sama belajar, dan sama-sama menjaga apa yang sebelumnya gagal kita pertahankan.",
      "Dan kalau kamu kembali, aku harap bukan hanya karena sedang kesepian atau sedang membutuhkan seseorang untuk sementara. Aku berharap kalau memang kita mencoba lagi, itu karena kita sama-sama ingin membangun hubungan yang lebih baik.",
      "As I always say, I will wait for you. Whenever you turn around, even if it's just to look at me, I will come. And if there is still a chance for us, I will always want to repair our relationship.",
      "Aku masih ingin kamu, Clar. Aku masih ingin kita. Aku masih berharap ada kesempatan untuk kita di masa depan, di waktu ketika kita sudah menjadi versi diri yang lebih baik. Ketika kita sudah lebih dewasa, lebih mampu memahami satu sama lain, lebih bisa menjaga perasaan masing-masing, dan lebih siap untuk membawa hubungan ini ke arah yang jauh lebih baik.",
      "Aku nggak ingin kita kembali hanya untuk mengulang cerita yang sama. Aku ingin kalau suatu hari kita kembali, kita bisa menciptakan cerita yang berbeda. Cerita yang lebih sehat, lebih dewasa, dan lebih bahagia.",
      "I love you, Clarinta. I always love you with all my soul, with all my heart, more than you will ever know. And that love will always remain a part of me, with or without you by my side.",
      "Kamu harus selalu bahagia, ya. Kamu harus tetap mengejar semua yang selama ini kamu impikan. Semoga kamu bisa mendapatkan masa depan yang selama ini kamu cita-citakan. Semoga jalanmu selalu dimudahkan, semoga setiap perjuanganmu membuahkan hasil, dan semoga kamu selalu dikelilingi oleh orang-orang yang menyayangimu dengan tulus.",
      "Aku akan selalu mendoakan hal-hal baik untukmu. Mungkin nanti aku nggak lagi menjadi orang yang mendengar kabar baikmu secara langsung. Mungkin aku hanya akan mengetahuinya dari jauh, dari cerita atau unggahan yang kamu bagikan.",
      "But I will still be happy to know that you're doing well.",
      "Aku nggak punya dendam kepadamu. Aku nggak pernah berharap hal buruk terjadi padamu. Aku nggak pernah ingin melihatmu gagal, kehilangan sesuatu, atau mengalami kesulitan hanya karena hubungan kita berakhir.",
      "Sebaliknya, aku selalu berharap hal-hal baik datang kepadamu, sekarang maupun di masa depan.",
      "Dan kalau suatu hari nanti kamu menemukan seseorang selain aku, seseorang yang bisa membuatmu merasa lebih dicintai, lebih dipahami, dan lebih bahagia, aku sungguh berharap hubungan kalian berjalan dengan baik.",
      "Aku nggak tahu kapan kita akan bertemu lagi. Aku nggak tahu apakah suatu hari nanti kita akan kembali menjadi kita. Tapi kalau ada satu hal yang masih ingin aku harapkan, aku berharap kehidupan masih menyisakan satu kesempatan untuk kita bertemu lagi dalam keadaan yang jauh lebih baik.",
      "Sampai saat itu, kalau memang hari itu benar-benar datang, jaga dirimu baik-baik, ya, Clar.",
      "Aku akan selalu berharap kamu bahagia.",
    ],
  },
  {
    heading: "Kenang-kenangan terakhir",
    paragraphs: [
      "Setelah surat ini, masih ada sedikit hadiah terakhir atau kenang-kenangan kecil yang ingin aku berikan kepadamu.",
      "Sebuah recap book tentang perjalanan kita selama enam bulan ini.",
      "Mungkin fotonya nggak banyak. Mungkin momennya juga nggak sebanyak pasangan lain. Waktu kita memang singkat, apalagi sebagian besar hubungan kita dijalani dengan jarak yang memisahkan.",
      "Tapi aku ingin mengumpulkan apa pun yang masih bisa aku simpan dari perjalanan itu.",
      "Aku nggak tahu apakah kamu akan sering membukanya atau justru hanya menyimpannya di suatu tempat. It's okay. Aku hanya berharap kamu nggak membuangnya begitu saja. Bukan karena aku ingin memaksamu untuk terus mengingatku, tetapi karena menurutku, sesuatu yang pernah membuat dua orang bahagia tetap pantas disimpan sebagai kenangan.",
      "Oh iya, satu hal lagi. Setiap kali aku membuat sesuatu untukmu, semuanya memang aku buat supaya bisa bertahan lama. Website yang kemarin masih ada, dan website yang ini juga akan tetap ada. Kalau suatu hari kamu ingin melihatnya lagi, semuanya masih bisa kamu buka.",
      "Kalau kamu nggak ingin melihatnya sekarang, nggak apa-apa. Simpan saja kalau kamu mau. Aku hanya berharap hal-hal kecil yang pernah aku buat itu tetap dijaga.",
      "Mungkin kedengarannya sederhana, tetapi aku memang selalu ingin meninggalkan sesuatu yang bisa kamu lihat lagi suatu hari nanti. Sesuatu yang bisa mengingatkanmu bahwa pernah ada seseorang yang meluangkan waktu, pikiran, dan tenaganya untuk membuat sesuatu khusus buat kamu.",
    ],
  },
  {
    heading: "Terima kasih, Clarinta",
    paragraphs: [
      "Dan akhirnya, terima kasih sudah pernah hadir dalam hidupku.",
      "Terima kasih sudah menjadi bagian dari masa kuliahku. Terima kasih sudah pernah menjadi seseorang yang aku tunggu kabarnya setiap hari. Terima kasih sudah pernah membuatku senang hanya dengan sebuah pesan sederhana.",
      "Terima kasih untuk semua pertemuan, percakapan, candaan, foto, cerita, dan hal-hal kecil yang mungkin sekarang sudah nggak bisa kita lakukan lagi.",
      "Aku nggak tahu apakah kamu menyadari seberapa besar tempat yang pernah kamu punya dalam hidupku. Mungkin selama ini aku nggak selalu berhasil menunjukkannya dengan cara yang benar. Tapi aku harap, setidaknya melalui surat ini, kamu bisa tahu bahwa kehadiranmu benar-benar berarti buatku.",
      "Aku pernah sangat bahagia karena kamu.",
      "Dan meskipun sekarang aku harus belajar menjalani hari tanpa kamu, aku nggak ingin menghapus kenyataan bahwa aku pernah sebahagia itu.",
      "Kalau nanti kita benar-benar menjadi dua orang yang hanya saling tahu kabar dari kejauhan, aku harap kamu tetap baik-baik saja. Kalau nanti kita bertemu secara nggak sengaja di kampus, di jalan, atau di tempat yang pernah kita kunjungi, aku harap kita nggak perlu merasa seperti dua orang asing yang nggak pernah saling mengenal.",
      "Karena bagaimanapun juga, kita pernah menjadi bagian penting dalam hidup masing-masing.",
      "Mungkin nanti aku nggak akan lagi menjadi orang pertama yang kamu hubungi ketika ada kabar baik. Mungkin aku juga nggak akan menjadi orang yang kamu cari ketika sedang sedih. Dan mungkin suatu hari nanti, kamu akan menceritakan semua hal itu kepada orang lain.",
      "Aku tahu itu mungkin terjadi.",
      "Tapi aku harap kamu nggak pernah merasa bahwa semua yang pernah kita jalani harus dilupakan hanya karena kita nggak berhasil sampai ke akhir bersama.",
      "Aku nggak tahu bagaimana akhir cerita kita sebenarnya. Mungkin surat ini memang menjadi halaman terakhir. Mungkin juga bukan.",
      "Aku nggak mau berpura-pura bahwa aku sudah bisa melepaskan semuanya, karena kenyataannya aku belum. Tapi untuk sekarang, aku akan berhenti sampai di sini. Aku sudah menyampaikan semua hal yang selama ini ingin aku katakan.",
      "Sisanya, biar waktu dan kehidupan yang menjawab.",
      "Aku pernah memilih kamu dengan sungguh-sungguh, Clar. Dan kalau waktu bisa diulang, aku tetap akan memilih untuk mengenalmu. Aku hanya berharap kali ini aku bisa melakukan lebih banyak hal dengan benar.",
      "Terima kasih sudah pernah menjadi rumah yang ingin aku datangi setiap hari. Terima kasih karena pernah menjadi seseorang yang ingin aku ceritakan tentang apa pun. Dan terima kasih karena pernah membuatku punya seseorang untuk dibayangkan dalam banyak rencana masa depan.",
      "Aku nggak tahu apakah suatu hari nanti kita akan membaca surat ini bersama-sama, atau justru kamu akan membacanya sendirian tanpa aku tahu. Tapi kalau memang suatu hari kita bisa bertemu lagi dalam keadaan yang lebih baik, aku harap kita bisa tersenyum ketika mengingat semua ini.",
      "Untuk sekarang, jaga dirimu baik-baik, ya.",
      "Jangan terlalu keras sama diri sendiri. Jangan lupa istirahat. Jangan lupa makan. Jangan lupa menikmati hal-hal kecil di tengah kesibukanmu.",
      "Semoga kuliahmu lancar, keluargamu selalu diberi kesehatan, dan semua hal yang sedang kamu perjuangkan bisa menemukan jalannya.",
      "And please, be happy. You deserve good things.",
      "Aku sayang kamu, Clar. Sangat-sangat sayang.",
      "I love you, and I will always miss you.",
      "Thank you for being my favorite part of a chapter I wish could have lasted longer.",
      "I'll wait for you to comeback to me, even if it means i'll wait forever, i want us to be together again.",
      "Congratulations for finally finishing your 3rd semester yaa, you are a great and smart woman, i always know that you can.",
      "Next semester, maybe there will be no one standing in your way of getting the perfect grades you've always tell me you dreaming for.",
      "I'm so sorry Clar, i'm proud of you, and thank you so much",
      "Goodbye, Clarinta. Or maybe, see you sayangg.",
    ],
  },
];

const CAPTIONS = [
  "our first chat",
  "our confess moment",
  "our first official chat",
  "our official moment",
  "our last chat",
  "our last meet",
  "you at my graduation",
  "im at your graduation",
  "im at your koas moment",
  "im at your sumpah dokter",
  "us on our wedding",
  "us in the future til the day we die",
];

function Heart({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 20.4 3.8 12.7C-.8 8.4 5.8 1.5 10.5 6l1.5 1.5L13.5 6c4.7-4.5 11.3 2.4 6.7 6.7L12 20.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 1c.5 7.4 3.6 10.5 11 11-7.4.5-10.5 3.6-11 11C11.5 15.6 8.4 12.5 1 12 8.4 11.5 11.5 8.4 12 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function DecorativeBackdrop() {
  return (
    <div className="decorations" aria-hidden="true">
      <span className="deco-heart deco-one">♥</span>
      <span className="deco-star deco-two">✦</span>
      <span className="deco-heart deco-three">♥</span>
      <span className="deco-star deco-four">✦</span>
      <span className="curly-line curly-one" />
      <span className="curly-line curly-two" />
    </div>
  );
}

function Login({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState(0);
  const [name, setName] = useState("");
  const [value, setValue] = useState("No");
  const [error, setError] = useState("");
  const [transitioning, setTransitioning] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();

    if (
      name.trim().replace(/\s+/g, " ").toLowerCase() !== "clarinta anindya mirabel".toLowerCase()
    ) {
      setError("Sorry, this little heart isn't for you.");
      return;
    }

    const correct =
      stage === 3
        ? value === "09/05/2026" || value.replace(/\D/g, "") === "09052026"
        : value === "Yes" || value === "Maybe";
    if (!correct) {
      setError("Choose one that representate your feeling");
      return;
    }

    setError("");
    setTransitioning(true);
    window.setTimeout(() => {
      if (stage === 3) onDone();
      else {
        setStage((current) => current + 1);
        setValue(stage === 2 ? "" : "No");
        setTransitioning(false);
      }
    }, 520);
  };

  return (
    <main className={`screen login-screen ${transitioning ? "soft-exit" : ""}`}>
      <DecorativeBackdrop />
      <div className="top-note">
        <span>made with</span>
        <Heart />
        <span>for you</span>
      </div>
      <section className="login-card">
        <div className="card-ribbon">
          <span />
          <Heart />
          <span />
        </div>
        <p className="eyebrow">A little love for Abeel</p>
        <h1>
          Unlock my
          <br />
          <em>heart,</em> darling
        </h1>
        <form onSubmit={submit}>
          <label htmlFor="full-name">Your full name</label>
          <div className="input-wrap">
            <input
              id="full-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Type your beautiful name"
              autoComplete="name"
            />
            <Heart className="field-icon" />
          </div>
          {stage < 3 ? (
            <>
              <label htmlFor="password">{QUESTIONS[stage]}</label>
              <div className="select-wrap">
                <select
                  id="password"
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                >
                  {LOGIN_OPTIONS.map((option) => (
                    <option value={option} key={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span className="chevron" aria-hidden="true" />
              </div>
            </>
          ) : (
            <>
              <label htmlFor="password">{QUESTIONS[stage]}</label>
              <div className="input-wrap">
                <input
                  id="password"
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  placeholder="DD/MM/YYYY"
                  inputMode="numeric"
                  pattern="[0-9/]*"
                  maxLength={10}
                  autoComplete="off"
                />
                <Heart className="field-icon" />
              </div>
            </>
          )}
          <p className="form-message" role="status">
            {error}
          </p>
          <button className="primary-button" type="submit">
            <span>ENTER MY HEART</span>
            <span className="button-heart">♥</span>
          </button>
        </form>
        <span className="corner-heart left">♥</span>
        <span className="corner-heart right">♥</span>
      </section>
    </main>
  );
}

function Meter({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [checking, setChecking] = useState(false);
  const [modal, setModal] = useState(false);

  const checkLove = () => {
    if (checking) return;
    setChecking(true);
    const startedAt = performance.now();
    const duration = 2800;

    const tick = (now: number) => {
      const next = Math.min(100, Math.round(((now - startedAt) / duration) * 100));
      setProgress(next);
      if (next < 100) {
        requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setModal(true), 2000);
      }
    };
    requestAnimationFrame(tick);
  };

  return (
    <main className={`screen generator-screen ${modal ? "window-shake" : ""}`}>
      <DecorativeBackdrop />
      <header className="generator-heading">
        <p>the very scientific</p>
        <h1>Love-o-meter</h1>
      </header>
      <section className="love-machine">
        <div className="name-tag top-name">
          <Sparkle />
          <span>Vian</span>
          <Sparkle />
        </div>
        <div className="heart-meter" style={{ "--fill": `${progress}%` } as React.CSSProperties}>
          <div className="heart-fill" />
          <div className="meter-content">
            <span className="percentage">{progress}%</span>
            <span className="meter-label">
              {progress === 100 ? "overflowing" : "measuring love"}
            </span>
          </div>
          <span className="heart-shine">♡</span>
        </div>
        <div className="connector-line">
          <span>♥</span>
        </div>
        <div className="name-tag bottom-name">
          <Sparkle />
          <span>Clar</span>
          <Sparkle />
        </div>
      </section>
      <button className="check-button" onClick={checkLove} disabled={checking}>
        {progress === 100 ? "LOVE CONFIRMED" : checking ? "CHECKING…" : "CHECK"}
      </button>
      <p className="generator-note">Tap to calculate</p>

      {modal && (
        <div className="modal-layer">
          <section
            className="error-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="error-title"
          >
            <div className="modal-stamp">
              <Heart />
            </div>
            <p className="modal-kicker">unexpected result</p>
            <h2 id="error-title">Error!</h2>
            <div className="modal-divider">
              <span>✦</span>
            </div>
            <p className="modal-copy">
              You guys love is too deep.
              <br />
              You guys are really soulmate.
            </p>
            <button className="primary-button modal-button" onClick={onDone}>
              <span>NEXT</span>
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

function Envelope({ open = false, onClick }: { open?: boolean; onClick?: () => void }) {
  return (
    <button
      className={`envelope ${open ? "is-open" : ""} is-chasing`}
      onClick={onClick}
      aria-label={open ? "Opened love letter" : "Catch the love letter"}
      type="button"
    >
      <span className="letter-paper">
        <span className="paper-lines" />
        <Heart className="paper-heart" />
      </span>
      <span className="envelope-back" />
      <span className="envelope-side left-side" />
      <span className="envelope-side right-side" />
      <span className="envelope-bottom" />
      <span className="envelope-flap" />
      <span className="heart-seal">
        <Heart />
      </span>
    </button>
  );
}

function Catch({ onDone }: { onDone: () => void }) {
  const envelopeWidth = 190;
  const envelopeHeight = 138;
  const screenRef = useRef<HTMLElement | null>(null);
  const [hits, setHits] = useState(0);
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null);
  const [opening, setOpening] = useState(false);

  const moveEnvelope = () => {
    if (opening) return;
    const next = hits + 1;
    setHits(next);
    if (next === 5) {
      setOpening(true);
      window.setTimeout(onDone, 1800);
      return;
    }

    const screen = screenRef.current;
    if (!screen) return;
    const bounds = screen.getBoundingClientRect();
    const margin = 18;
    const maxLeft = Math.max(margin, bounds.width - envelopeWidth - margin);
    const minTop = Math.min(145, Math.max(margin, bounds.height - envelopeHeight - margin));
    const maxTop = Math.max(minTop, bounds.height - envelopeHeight - 85);
    let nextPosition = {
      left: margin + Math.random() * Math.max(0, maxLeft - margin),
      top: minTop + Math.random() * Math.max(0, maxTop - minTop),
    };

    if (
      position &&
      Math.hypot(nextPosition.left - position.left, nextPosition.top - position.top) < 110
    ) {
      nextPosition = {
        left: nextPosition.left > bounds.width / 2 ? margin : maxLeft,
        top: nextPosition.top > bounds.height / 2 ? minTop : maxTop,
      };
    }
    setPosition(nextPosition);
  };

  useEffect(() => {
    const handleResize = () => {
      const screen = screenRef.current;
      if (!screen) return;
      const bounds = screen.getBoundingClientRect();
      const margin = 18;
      const minTop = Math.min(145, Math.max(margin, bounds.height - envelopeHeight - margin));
      const maxLeft = Math.max(margin, bounds.width - envelopeWidth - margin);
      const maxTop = Math.max(minTop, bounds.height - envelopeHeight - 85);
      setPosition((current) =>
        current
          ? {
            left: Math.min(Math.max(margin, current.left), maxLeft),
            top: Math.min(Math.max(minTop, current.top), maxTop),
          }
          : null,
      );
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <main ref={screenRef} className="screen catch-screen">
      <div className="catch-header">
        <p>special delivery</p>
        <h1>Catch the love letter</h1>
      </div>
      <div className="click-counter" aria-label={`${hits} of 5 catches`}>
        {Array.from({ length: 5 }, (_, index) => (
          <Heart key={index} className={index < hits ? "caught" : ""} />
        ))}
      </div>
      <div className="dotted-flight-path" aria-hidden="true" />
      <div
        className={`envelope-positioner ${position ? "has-moved" : "centered"} ${opening ? "opening" : ""
          }`}
        style={position ? { left: position.left, top: position.top } : undefined}
      >
        <Envelope onClick={moveEnvelope} open={opening} />
        {!opening && <span className="tap-hint">tap me!</span>}
      </div>
    </main>
  );
}

function LetterLanding({ onRead }: { onRead: () => void }) {
  return (
    <main className="screen letter-landing">
      <div className="landing-paper">
        <p className="micro-label">THE LAST CHAPTER · FOR CLARINTA</p>
        <div className="stem" />
        <h1>
          Last Love
          <br />
          <em>Letter</em>
        </h1>
        <p className="landing-dedication">
          estimated reading time 15 - 30 minute, read it when you have enough free time
        </p>
        <button onClick={onRead} className="read-link">
          Read <span>→</span>
        </button>
      </div>
    </main>
  );
}

function MusicPanel({ audio }: { audio: React.RefObject<HTMLAudioElement | null> }) {
  const [song, setSong] = useState(0);
  const [volume, setVolume] = useState(55);
  const [open, setOpen] = useState(true);
  const play = () => {
    if (!audio.current) return;
    audio.current.src = TRACKS[song];
    audio.current.volume = volume / 100;
    audio.current.play().catch(() => undefined);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="music-modal-layer">
      <aside className="music-panel" role="dialog" aria-modal="true" aria-labelledby="music-title">
        <div className="music-inner">
          <span className="music-kicker">A soundtrack for this letter</span>
          <p id="music-title">Choose a song</p>
          <select value={song} onChange={(e) => setSong(Number(e.target.value))}>
            {SONGS.map((name, index) => (
              <option value={index} key={name}>
                {name}
              </option>
            ))}
          </select>
          <label>
            <span>Volume</span>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => {
                setVolume(Number(e.target.value));
                if (audio.current) audio.current.volume = Number(e.target.value) / 100;
              }}
            />
          </label>
          <button onClick={play}>OK</button>
        </div>
      </aside>
    </div>
  );
}

function LetterReader({
  onRecap,
  audio,
}: {
  onRecap: () => void;
  audio: React.RefObject<HTMLAudioElement | null>;
}) {
  return (
    <main className="letter-reader">
      <MusicPanel audio={audio} />
      <header className="letter-header">
        <span>Writing</span>
        <p>01 — A LETTER FOR CLARINTA</p>
        <h1>Last Love Letter</h1>
        <div className="letter-meta">
          <span>FROM VIAN</span>
          <i />
          <span>READ SLOWLY</span>
        </div>
      </header>
      <article className="paper-letter">
        <div className="paper-rule" />
        {LETTER_SECTIONS.map((section, sectionIndex) => (
          <section
            key={section.heading || "opening"}
            className={sectionIndex === 0 ? "opening-section" : ""}
          >
            {section.heading && (
              <>
                <span className="section-number">{String(sectionIndex).padStart(2, "0")}</span>
                <h2>{section.heading}</h2>
              </>
            )}
            {section.paragraphs.map((paragraph, index) => (
              <p key={index} className={paragraph.length < 45 && index > 0 ? "emphasis" : ""}>
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <div className="letter-signature">
          <span>with all my love,</span>
          <strong>Vian</strong>
        </div>
        <button className="recap-link" onClick={onRecap}>
          <span>CONTINUE TO</span>Our Relationship Recap →
        </button>
      </article>
    </main>
  );
}

function PhotoSlot({ index }: { index: number }) {
  const real = index < 6;
  const source = real ? `/photo/photo-${index + 1}.jpeg` : "/photo/future-mockup.jpeg";
  const [failed, setFailed] = useState(false);
  return (
    <figure className={`photo-slot slot-${index + 1}`}>
      {!failed && <img src={source} alt={CAPTIONS[index]} onError={() => setFailed(true)} />}
      {failed && (
        <div className="photo-placeholder">
          <span>{real ? `PHOTO ${index + 1}` : "2D ILLUSTRATION"}</span>
          <small>{real ? "portrait 3:4 asset" : "future mockup asset"}</small>
        </div>
      )}
      <figcaption>
        <span>{String(index + 1).padStart(2, "0")}</span>
        {CAPTIONS[index]}
      </figcaption>
    </figure>
  );
}

function BookPage({ page, className = "" }: { page: number; className?: string }) {
  return (
    <section className={`book-page ${className}`}>
      <span className="page-no">{page + 1}</span>
      <PhotoSlot index={page * 2} />
      <PhotoSlot index={page * 2 + 1} />
    </section>
  );
}

function Recap({
  onClose,
  audio,
}: {
  onClose: () => void;
  audio: React.RefObject<HTMLAudioElement | null>;
}) {
  const [opened, setOpened] = useState(false);
  const [position, setPosition] = useState(0);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 700px)").matches);
  const [turning, setTurning] = useState<{
    target: number;
    direction: "next" | "prev";
  } | null>(null);
  const [leftFinal, setLeftFinal] = useState(false);
  const returns = useRef(0);
  const closeTimer = useRef<number | null>(null);
  const turnTimer = useRef<number | null>(null);
  const finalPosition = isMobile ? 5 : 2;

  useEffect(() => {
    const media = window.matchMedia("(max-width: 700px)");
    const updateLayout = () => {
      if (turnTimer.current) window.clearTimeout(turnTimer.current);
      setIsMobile(media.matches);
      setPosition(0);
      setLeftFinal(false);
      setTurning(null);
    };
    media.addEventListener("change", updateLayout);
    return () => {
      media.removeEventListener("change", updateLayout);
      if (turnTimer.current) window.clearTimeout(turnTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!opened) return;
    if (audio.current) {
      audio.current.pause();
      audio.current.src = RECAP_TRACK;
      audio.current.currentTime = 0;
      audio.current.volume = 0.55;
      audio.current.play().catch(() => undefined);
    }
    closeTimer.current = window.setTimeout(onClose, 300000);
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, [opened, onClose, audio]);

  const move = (next: number) => {
    if (next < 0 || next > finalPosition || turning) return;
    const direction = next > position ? "next" : "prev";
    setTurning({ target: next, direction });
    turnTimer.current = window.setTimeout(() => {
      if (position === finalPosition && next < finalPosition) setLeftFinal(true);
      if (next === finalPosition && leftFinal) {
        returns.current += 1;
        setLeftFinal(false);
        if (returns.current >= FINAL_RETURN_THRESHOLD) window.setTimeout(onClose, 650);
      }
      setPosition(next);
      setTurning(null);
    }, 760);
  };
  const displayedPosition = turning?.target ?? position;

  if (!opened)
    return (
      <main className="recap-cover-screen">
        <button className="book-cover" onClick={() => setOpened(true)}>
          <span className="cover-spine" />
          <p>AN ARCHIVE OF US</p>
          <h1>
            Our
            <br />
            <em>Relationship</em>
            <br />
            Recap
          </h1>
          <div className="cover-mark">
            <Heart />
          </div>
          <div className="cover-footer">
            <span>28 / 05 / 2026</span>
            <span>De Classe Gelato</span>
          </div>
          <small>OPEN THE BOOK →</small>
        </button>
      </main>
    );

  return (
    <main className="recap-reader">
      <header>
        <p>OUR RELATIONSHIP RECAP</p>
      </header>
      <div className={`book ${isMobile ? "single-page" : ""}`}>
        {(isMobile ? [displayedPosition] : [displayedPosition * 2, displayedPosition * 2 + 1]).map(
          (page, side) => {
            return (
              <BookPage
                page={page}
                className={isMobile ? "mobile-page" : side ? "right-page" : "left-page"}
                key={page}
              />
            );
          },
        )}
        {turning && (
          <BookPage
            page={
              isMobile ? position : turning.direction === "next" ? position * 2 + 1 : position * 2
            }
            className={`turning-sheet turning-${turning.direction}`}
          />
        )}
        {!isMobile && <span className="book-gutter" />}
      </div>
      <nav className="book-nav">
        <button
          onClick={() => move(position - 1)}
          disabled={position === 0 || Boolean(turning)}
          aria-label={isMobile ? "Previous page" : "Previous spread"}
        >
          ←
        </button>
        <button
          onClick={() => move(position + 1)}
          disabled={position === finalPosition || Boolean(turning)}
          aria-label={isMobile ? "Next page" : "Next spread"}
        >
          →
        </button>
      </nav>
    </main>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [closing, setClosing] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const glassSound = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    const sound = new Audio(GLASS_BREAK_SOUND);
    sound.preload = "auto";
    sound.volume = 0.9;
    glassSound.current = sound;
  }, []);
  const close = () => {
    if (closing) return;
    setClosing(true);
    if (audio.current) {
      audio.current.pause();
      audio.current.currentTime = 0;
    }
    if (glassSound.current) {
      glassSound.current.currentTime = 0;
      glassSound.current.play().catch(() => undefined);
    }
    window.setTimeout(() => setScreen("closed"), 900);
  };
  useEffect(() => {
    document.documentElement.classList.toggle("allow-scroll", screen === "letter");
    window.scrollTo({ top: 0 });
    return () => document.documentElement.classList.remove("allow-scroll");
  }, [screen]);
  return (
    <div className={`app ${closing ? "cracking" : ""}`}>
      <audio ref={audio} loop />
      {screen === "login" && <Login onDone={() => setScreen("meter")} />}
      {screen === "meter" && <Meter onDone={() => setScreen("catch")} />}
      {screen === "catch" && <Catch onDone={() => setScreen("landing")} />}
      {screen === "landing" && <LetterLanding onRead={() => setScreen("letter")} />}
      {screen === "letter" && <LetterReader audio={audio} onRecap={() => setScreen("recap")} />}
      {screen === "recap" && <Recap audio={audio} onClose={close} />}
      {screen === "closed" && <div className="closed" />}
      {screen !== "closed" && (
        <div className="crack-overlay" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => (
            <i key={index} />
          ))}
          {GLASS_SHARDS.map((shard, index) => (
            <span
              className="glass-shard"
              key={index}
              style={
                {
                  "--x": `${shard.x}%`,
                  "--y": `${shard.y}%`,
                  "--dx": `${shard.dx}vw`,
                  "--dy": `${shard.dy}vh`,
                  "--rotation": `${shard.rotate}deg`,
                  "--shard-duration": `${shard.duration}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
