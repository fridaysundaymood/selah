// Teks dari buku doa Michael; halaman = nomor halaman di buku.
// Paragraf dipisah baris kosong; baris tunggal = pindah baris (puisi/litani).
const P = {
  tuhan108: { title: "Tuhan", page: "108", text:
`Aku menyerahkan keuanganku kepadaMu,
kiranya aku menjadi hamba yang baik dari setiap keping talenta yang telah Engkau titipkan kepadaku
dan tolong aku mengingat bahwa segala kepunyaanku sebetulnya adalah milikMu.
Aku berdoa supaya aku mudah untuk memberi kepadaMu dan sesamaku.
Aku tahu, bahwa jika aku mencari kerajaanMu terlebih dahulu, semua yang kubutuhkan akan ditambahkan kepadaku.
Amin.` },

  setiapSaat: { title: "Doa Setiap Saat", page: "109", kind: "days",
    note: "Dipanjatkan berulang-ulang sesering mungkin, baik dalam hati maupun diucapkan.",
    days: [
      ["Terpujilah Yesus", "Minggu"],
      ["Terima kasih Yesus", "Senin"],
      ["Yesus hidup dalam diriku", "Selasa"],
      ["Yesus mengasihiku", "Rabu"],
      ["Yesus jadikan aku penerus kasihMu", "Kamis"],
      ["Yesus kasihani dan ampuni aku", "Jumat"],
      ["Yesus kepadaMu kuserahkan diriku", "Sabtu"],
    ] },

  pengampunan: { title: "Doa Pengampunan", page: "109", text:
`Ya Bapa Mahamurah, Putera-Mu Yesus Kristus mengampuni dan mendoakan musuh-musuh yang menyalibkanNya. Dari atas salib Ia berdoa "Ya Bapa ampunilah mereka sebab mereka tidak tahu apa yang mereka perbuat".

Kami adalah orang-orang berdosa yang selalu membutuhkan pengampunanMu. Ampunilah dosa-dosa dan kesalahan yang telah kami perbuat terhadap Dikau dan sesama. Lembutkanlah hati kami, agar dapat mengampuni semua orang yang bersalah kepada kami (sebutkan nama-nama orang yang akan engkau ampuni….).

Kami juga mau mengampuni diri sendiri yang kadangkala berlaku bodoh dan tidak menjalankan kehendakMu. Ya Bapa, bebaskanlah hati kami dari kebencian, kepahitan, kemarahan, dan balas dendam. Engkau tahu ya Bapa, bahwa mengampuni tidak selalu mudah, maka curahkanlah rahmat-Mu ke dalam hati kami agar dapat mengampuni dengan segenap hati. Utuslah Roh Kudus-Mu dan jamahlah hati kami, anugerahilah buah Roh: kasih, sukacita, damai sejahtera, kebaikan, kesabaran, kemurahan, kesetiaan, kelemah-lembutan dan penguasaan diri sebagai tanda dari pengampunan yang sejati. Demi Yesus Kristus Tuhan dan pengantara kami. Amin.` },

  pagi: { title: "Doa Pagi", page: "110", note: "Bila didoakan secara pribadi, kata \u201ckami\u201d boleh diganti dengan \u201caku\u201d atau \u201cku\u201d.", text:
`Ya Allah, Bapa Maharahim aku dan kekuargaku bersyukur atas perlindungan-Mu sepanjang malam tadi. Pada pagi hari yang indah ini, kami, mohon, bimbinglah kami dan berilah kami rahmat-Mu: cinta kasih, kedamaian, kesabaran, kebijaksanaan, kesejahteraan, kesederhanaan, kesehatan dan keselamatan sepanjang hari ini.

Penuhilah diri kami dengan Roh Kudus-Mu, tumbuhkan dan kuatkan iman kami, sehingga apa yang kami pikir, lihat, dengar, ucap, rasa dan perbuat semuanya berkenan dihati-Mu, sesuai dengan firman dan sabda-Mu, dan terjadi menurut kehendak dan rencanaMu. Jauhkanlah kami dari segala yang jahat dan kuasa kegelapan, dan berkatilah keluarga kami dan semua orang yang akan kami jumpai hari ini.

Allah yang penuh kasih, kami mohon tuntunan dan penyertaan Roh Hikmat dan Roh nasihat dalam melaksanaan pekerjaan kami hari ini. Segala jerih payah dan kesulitan yang kami jumpai nanti kami persatukan dalam pengorbanan Yesus Kristus, yang hidup bersama Dikau dalam persatuan dengan Roh kudus.

Semoga segala karya kami merupakan berkat dan rahmat bagi sesama. Allah, kami mohon terangilah akal budi dan semangat kami untuk belajar dan memahami pelajaran yang kami terima hari ini. Tiada hari tanpa belajar maka kami mohon Roh pengertiaan untuk selalu mendampingi kami.

Ya Allah, Engkau telah menyertai hamba-Mu Abraham, bangsa Israel, dan Tobia sampai pada tujuan perjalanan mereka. Tuntunlah kami juga dalam perjalanan yang akan kami tempuh sepanjang hari ini. Semoga kami selalu berada dalam perlindunganMu dan jauhkan kami dari segala bahaya dalam perjalanan kami.

Ya Bapa, utuslah Santo dan Santa pelidung kami, para malaikat, pelindung, dan Bunda Maria sendiri, agar mereka mendapingi kami sepanjang hari ini. Semua ini kami mohon dengan perantaraan Kristus Tuhan kami. Amin` },

  wasiat: { title: "Doa Wasiat", page: "41–42", sections: [
    ["I. Doa kepada Salib Suci Kristus",
`Terpujilah Tuhan Yesus Kristus, yang wafat di kayu salib, di salib untuk dosa kita. Kristus suci yang disalibkan, mohon selalu beserta kami: Kristus suci yang disalibkan, mohon perlindungan; Kristus suci yang disalibkan, Kau adalah terang abadi bagi keluarga kami; Kristus suci yang disalibkan, lindungilah kami dari senjata tajam, Kristus suci yang disalibkan, datanglah di akhir perjalanan hidup kami; Kristus suci yang disalibkan, lindungilah kami dari godaan dalam menghadapi maut; Kristus suci yang disalibkan, lindungilah kami dari malapetaka.

Salib Suci Kristus kami luhurkan Dikau. Oh Yesus dari Nazareth yang disalib, lindungilah kami dari seteru jahat yang terlihat dan tidak terlihat, sekarang dan selama-lamanya.`],
    ["II. Doa untuk menghormati Yesus Kristus yang mati disalib",
`Untuk mengormati kebajikan-Nya yang ilahi, sehingga dapat membawa kita ke kehidupan abadi yang luhur.
Sesungguhnya, bahwa Yesus lahir pada malam Natal;
Sesungguhnya, bahwa Yesus dikhitankan pada hari Senin;
Sesungguhnya, bahwa Tiga Raja mempersembahkan pujaan-pujaan pada hari ke-13;
Sesungguhnya, bahwa Yesus disalibkan pada hari Jumat Suci;
Sesungguhnya, bahwa Nikodemus dan Yusuf mengambil Yesus dari Salib, dan menguburnya; Sesungguhnya, bahwa Yesus naik ke Surga.
Begitulah Tuhan akan melindungi kami sekarang sampai di akhirat.

O Bapa yang ada di Surga, ke dalam tangan-Mu kami menyerahkan jiwa kami; Yesus, Maria, Anna; Yesus, Maria, Yosef; Yesus, Maria, Yoakim;

O Tuhan Yesus Kristus, karena kesengsaraan yang Kau alami di Kayu Salib; terutama tatkala jiwaMu akan meninggalkan tubuhMu, kasihanilah jiwa kami jika ia akan meninggalkan dunia ini. O Yesus, berilah kami tekad untuk memanggul salib-Ku dengan Dikau, dan ajarilah kami untuk menganggap kesengsaraan sebagai anugerah, agar kekuasaan Bapa menutupi kami, kebijaksanaan Putera memberkati kami, Kesucian Roh Kudus melindungi kami, agar Tritunggal Suci menerima kami dan membawa kami ke kehidupan kekal. Amin.`],
    ["III. Doa kepada Bunda Yesus dari Hati Suci Yesus",
`Ingatlah, O Bunda dari Hati Kudus, yang mempunyai pengaruh tak terhingga atas Putera-Mu Yesus Kristus, dengan penuh harapan kami mohon perlindunganMu.

O… Ibu dari Yesus, sumber abadi suci, yang dapat kau alirkan kepada umat yang berisi kekayaan cinta kasih, kebijaksanaan, terang, dan keluhuran, kami mohon………kami tidak ditolak, karena Kau Ibu kami.

O Ibu yang maha manis dari Hati Suci Yesus kabulkanlah permohonan kami. Amin.`],
  ], after: "Doa Wasiat ini ditemukan pada makam Kristus pada tahun 1515 dan dikirim oleh Santo Bapa kepada Kaisar Karel sewaktu akan berangkat perang, juga kepada St. Michael di Paris, dimana sampai sekarang masih tertulis dengan huruf emas." },

  hatiKudus: { title: "Penyerahan kepada Hati Yesus yang Maha Kudus", page: "54", text:
`Aku ….. (sebutkan nama) menyerahkan dan mempersembahkan diriku, hidupku, karya, usaha, serta penderitaanku kepada Hati Kudus Yesus. Sejak saat ini, dengan segala kekuatan aku akan berusaha menghormati, memuji dan mencintai Hati Kudus Yesus. Dengan seluruh tenagaku aku akan berusaha menjadi milikNya. Aku menolak segala perbuatan yang tidak berkenan dihatiNya.

Aku memilih Hati Kudus Yesus sebagai devosi utama penghormatanku, sebagai pelindung hidupku dan jaminan keselamatanku; sebagai obat untuk menyembuhkan kekurangan serta kegoyahan sikapku, untuk menyilih dosa-dosa dari seluruh hidupku dan untuk memperoleh bantuan pada saat ajalku.

Hati Kudus Yesus penuh kebaikan, jadilah penyilih dosa-dosaku serta perisai terhadap murka Allah Bapa atas diriku.

Hati Kudus Yesus yang penuh cinta, seluruh harapanku kupasrahkan padaMu, lindungilah aku terhadap si jahat, kuatkan kehendakku. Hancurkanlah didalam diriku segala sesuatu yang tidak berkenan di hatiMu dan apa saja yang melawan Dikau.
Semoga cinta ilahiMu, meresap sedalam-dalamnya di dalam hati sanubariku agar aku tidak pernah melupakan Dikau dan berpisah dariMu.

Karena cintaMu yang tak terbatas aku mohon dengan sangat, goreslah namaku di dalam hatiMu. Engkau satu-satunya kerinduanku, kebahagiaanku, serta kebanggaanku. Aku mau hidup dan mati sebagai anakMu. Amin.` },

  p47: { title: "Ya Yesus yang baik, Engkau berkata", page: "47", text:
`\u201cJika Engkau hendak menyenangkan Daku, percayalah kepada-Ku. Jika Engkau hendak lebih menyenangkan Daku, berharaplah padaKu selalu\u201d. Pada-Mu Tuhan, aku berharap, agar aku tidak binasa selamanya. Amin.` },

  penyembuhan: { title: "Doa Penyembuhan", page: "56", text:
`Yesus semoga darah-Mu yang murni dan sehat mengalir di organ-organ tubuhku yang sakit; semoga tubuh-Mu yang murni dan sehat mengubah tubuhku yang lemah ini; dan semoga kehidupan-Mu yang sehat dan perkasa mengalir dalam diriku, bila itu benar-benar kehendak kudus-Mu bagiku.` },

  malaikat: { title: "Mohon Doa Malaikat Pelindung", page: "70", text:
`Malaikat Allah, Engkau diutus oleh Allah untuk melindungi umat-Nya dan mengantar mereka ke tempat yang telah ditentukan oleh-Nya.

Ya malaikat pelindungku, aku bersyukur kepada Allah karena Dia sendiri berkenan mengutus Engkau mendampingi dan melindungi aku.

Sudilah Engkau melindungi aku terhadap semua yang membahayakan diriku, bila bahaya itu sudah dekat, sudilah engkau melawan demi keselamatanku, sedangkan kalau bahaya itu masih jauh, bimbinglah aku menempuh jalan lain yang lebih aman. Semoga Engkau selalu mengingatkan aku akan kebaikan dan jangan merelakan aku melakukan hal-hal yang kurang berkenan pada Allah.

Kalau aku menghadapi godaan mohonkanlah kekuatan dari Allah agar aku tidak goyah dan kalau aku jatuh ke dalam dosa, sudilah Engkau membimbing aku untuk bertobat.

Lindungilah aku dalam ketenangan, dan jagalah aku bila aku tidur, sudilah Engkau memberikan kekuatan bila aku lemah.

Doakanlah aku selalu agar dapat mengamalkan hidup kristen dengan tulus hati. Mohonkanlah aku rahmat Allah agar aku mampu menjadi pewarta kabar gembira seperti Malaikat Gabriel dan penumpas kejahatan seperti Malaikat Michael.

Ya Malaikatku, semoga aku selalu mengikuti bimbingan-Mu dan bersama Engkau perkenankanlah aku selalu melambungkan pujian serta syukur kepada Allah dengan pengantaraan Kristus, Tuhan kita. Amin.` },

  fransiskus: { title: "Doa Santo Fransiskus dari Asisi", page: "", text:
`Tuhan,
jadikanlah aku pembawa damai.
Bila terjadi kebencian, jadikanlah aku pembawa cinta kasih;
bila terjadi penghinaan, jadikanlah aku pembawa pengampunan;
bila terjadi perselisihan, jadikanlah aku pembawa kerukunan;
bila terjadi kebimbangan, jadikanlah aku pembawa kepastian;
bila terjadi kesesatan, jadikanlah aku pembawa kebenaran;
bila terjadi kecemasan, jadikanlah aku pembawa harapan;
bila terjadi kesedihan, jadikanlah aku sumber kegembiraan;
bila terjadi kegelapan, jadikanlah aku pembawa terang.

Tuhan, semoga aku lebih ingin menghibur daripada dihibur;
memahami daripada dipahami;
mencintai daripada dicintai.
Sebab dengan memberi kita menerima;
dengan mengampuni kita diampuni;
dan dengan mati suci kita dilahirkan ke dalam hidup kekal.
Amin.` },

  malam: { title: "Doa Malam", page: "111", text:
`Tuhan, hari ini yang boleh kuterima dari-Mu telah mendekati akhir. Kalau kurenungkan kembali apa yang telah terjadi dan apa yang boleh kuterima dari-Mu, tak ada lain yang kupatut ucapkan melainkan mengakui kebesaran rencanaMu, begitu banyak juga yang Kau biarkan terjadi pada diriku, keluargaku, sahabat dan rekan-rekanku. Ada yang begitu mudah kuterima dengan sukacita, karena menyenangkan. Semua itu merupakan berkat dan karunia dari-Mu. Namun, Tuhan ada juga hal-hal yang menyebabkan aku bertanya, "Mengapa Tuhan?" dan sulit kuterima, termasuk kekurangan dan dosa-dosaku. Ampunilah aku Tuhan untuk apa adanya aku ini. Dengan rendah hati kumohon, buatlah aku menjadi orang yang makin hari makin berterimakasih kepada-Mu. Buatlah aku menjadi orang yang berpasrah kepada kehendakMu dan rencana-Mu. Buatlah hari esok dan diriku sesudah hari ini makin baik. Aku berdoa pula bagi jiwa-jiwa di api penyucian, karena belas kasih dan kerahiman-Mu, semoga mereka memperoleh kebahagian bersama para kudus-Mu. Bantulah aku juga untuk menjadikan seluruh hidupku masa persiapan yang baik untuk hidup abadi di alam baka, sehingga kapan pun kematian tiba, aku siap menyambutnya, siap kembali kepada-Mu. Semoga kalau kemah kediamanku Kau bongkar dengan gembira hati aku beralih ke rumah kediaman abadi yang Kau sediakan sendiri bagiku. Ku akan tidur untuk istirahat. Biarlah malaikat-malaikat-Mu melindungi aku dan keluargaku. Bangunkan aku besok dan sirami aku dengan berkat dan kasih karunia-Mu. Amin` },

  batin: { title: "Doa Penyembuhan Batin dalam Tidur", page: "112", note: "Didoakan sebelum tidur.", text:
`Tuhan Yesus melalui kuasa Roh Kudus
Hadirlah pada masa laluku sementara aku tertidur
Sembuhkanlah segala luka dalam batinku yang pernah kualami
Luka karena kurang kasih dari orang tua dan sesama,
Luka karena pengkhianatan,
Luka karena penolakan,
Luka karena pelecehan,
Luka karena penghinaan,
Biarlah dengan darah-Mu Kau jadikan aku utuh kembali.

Semua hubungan persaudaraan yang rusak dengan keluargaku maupun dengan saudaraku, sembuhkanlah ya Tuhan.
Dari segala ketakutan, kecemasan, kegelisahan, keputusasaan, sembuhkanlah aku.

Hadirlah Engkau ya Tuhan,
Supaya aku bisa mengampuni diriku sendiri mengampuni sesamaku,
mengampuni situasi yang menyakitkan.

Bantulah aku ya Tuhan,
Supaya aku tidak mengambil akar pahit yang ada dalam hidupku dan isilah hatiku dengan kasih-Mu dalam tidurku malam ini.
Terimakasih Tuhan dan berkatilah aku.`, after: "Bapa Kami 1×, Salam Maria 3×" },

  orangSakit: { title: "Doa (untuk) Orang Sakit kepada Yesus", page: "113", text:
`Yesus penebus ilahi,
sewaktu Engkau masih berada di dunia
setiap orang sakit yang dihadapkan kepadaMu Kau sembuhkan

Semoga semua orang di dunia ini
sama percayanya dengan mereka yang ada di surga.
Dengan merendahkan diri kami bersujud di hadapanMu
Dengan menyerahkan diri ke dalam kekuasaan-Mu yang tanpa batas dan belas kasih-Mu yang tak terhingga
kami mohon Rahmat kasihMu
agar Engkau berkenan menyembuhkan
(saudara/i………) kami yang sedang sakit dan menderita ini.

Ya Tuhan Allahku,
mengingat tak terhitung banyaknya mukjizat
yang telah Kau buat selama hidup-Mu di dunia ini
Begitu besar belas kasih-Mu ya Tuhan
sehingga setiap orang sakit yang berseru kepadaMu
Kau dengarkan, kau bebaskan dari segala penderitaan
dan iapun Kau sembuhkan.
Ya Yesus manis,
Penebus yang penuh kuasa
katakanlah sekarang ini juga
**\u201cYA AKU MAU ……… JADILAH SEMBUH\u201d**
Terjadilah kehendakMu
terpujilah Engkau bersama Bapa dan Roh Kudus
kini dan sepanjang segala masa. Amin.`, after: "3× Bapa Kami, 3× Salam Maria, 3× Kemuliaan." },

  mukjizat: { title: "Doa Mukjizat", page: "114", text:
`Tuhan Yesus,
Aku datang menghadap Engkau dalam keadaanku seperti ini. Aku mohon ampun atas segala dosa-dosaku, harap aku diampuni.
Di dalam nama-Mu, aku memaafkan semua orang yang membenciku termasuk semua perbuatannya.
Aku serahkan semua hidupku pada-Mu, Tuhan Yesus, sekarang dan selama-lamanya.
Aku mengundang Engkau untuk masuk dalam hidupku, Yesus. Aku menerima Engkau sebagai Tuhanku, Allahku dan Penyelamatku.
Sembuhkan aku, ubahlah aku, kuatkanlah tubuhku, jiwaku dan rohku.

Datanglah Tuhan Yesus, bungkuslah aku dengan Darah suci-Mu
Dan penuhilah aku dengan Roh kudus-Mu.
Aku cinta padaMu Tuhan Yesus.
Aku bersyukur padaMu Yesus.
Aku mau mengikuti Engkau setiap hari dan selama hidupku.
Bunda Maria, Ibuku, Ratu Damai, St. Peregrinus pelindung para penderita kanker, para malaikat dan Orang Kudus, tolonglah Aku. Amin.`, after: "Bacalah doa ini dengan penuh keyakinan dalam keadaan apapun. Kalau anda mengucapkan dengan penuh keyakinan dengan tulus hati dan mengerti setiap kata, mukjizat akan terjadi pada anda. Anda akan menemukan pengalaman-pengalaman Yesus dan Dia akan merubah seluruh hidup anda dengan cara yang amat istimewa." },

  p46: { title: "Ya Yesus, Engkau berkata", page: "46", text:
`\u201cMintalah maka akan diberikan kepadamu; carilah maka kamu akan mendapat; ketuklah maka pintu akan dibukakan bagimu\u201d. Dengan perantaraan Maria BundaMu tersuci aku memanggil Engkau, aku mencari dan memohon kepada-Mu untuk mendengarkan permohonanku ini.`, after: "Sebutkanlah karunia yang anda butuhkan." },

  novena: { title: "Novena Tiga Salam Maria", page: "", source: "imankatolik.or.id",
    note: "Doakanlah doa ini selama sembilan hari berturut-turut. Dan jika permohonan anda berat, lakukanlah novena ini 3× berturut-turut.",
    sections: [
      ["Kuasa", `Bunda Maria, Perawan yang berkuasa, bagimu tidak ada sesuatu yang tak mungkin, karena kuasa yang dianugerahkan oleh Tuhan Yang Maha Kuasa kepadamu. Dengan sangat aku mohon pertolonganmu dalam kesulitanku ini, janganlah hendaknya engkau meninggalkan aku, sebab aku yakin engkau pasti dapat menolong, meski dalam perkara yang sulit, yang sudah tidak ada harapannya, engkau tetap menjadi pengantara bagi Puteramu.

Baik keluhuran Tuhan dan penghormatanku kepadamu maupun keselamatan jiwaku akan bertambah seandainya engkau sudi mengabulkan segala permohonanku ini. Karenanya, kalau permohonanku ini benar-benar selaras dengan kehendak Puteramu, dengan sangat aku mohon, o Bunda, sudilah meneruskan segala permohonanku ini ke hadirat Puteramu, yang pasti tak akan menolakmu.

Pengharapanku yang besar ini, berdasarkan atas kuasa yang tak terbatas yang dianugerahkan oleh Allah Bapa kepadamu. Dan untuk menghormati besarnya kuasamu itu, aku berdoa bersama dengan St. Mechtildis yang kau beritahukan tentang kebaikan doa \u201cTiga Salam Maria\u201d, yang sangat besar manfaatnya itu.

**Salam Maria … (3×)**

Bunda Maria yang baik hati, jauhkanlah aku dari dosa-dosa berat.`],
      ["Kebijaksanaan", `Perawan Suci yang disebut Tahta Kebijaksanaan, karena Sabda Allah tinggal padamu, engkau dianugerahi pengetahuan Ilahi yang tak terhingga oleh Puteramu, sebagai makhluk yang paling sempurna untuk dapat menerimanya.

Engkau tahu betapa besar kesulitan yang kuhadapi ini, betapa besar pengharapanku akan pertolonganmu. Dengan penuh kepercayaan akan tingginya kebijaksanaanmu, aku menyerahkan diriku seutuhnya kepadamu, supaya engkau dapat mengatur dengan segala kesanggupan dan kebaikan budi, demi keluhuran Tuhan dan keselamatan jiwaku. Sudilah kiranya Bunda dapat menolong dengan segala cara yang paling tepat untuk terkabulnya permohonanku ini.

Bunda Maria, Bunda Kebijaksanaan Ilahi, sudilah kiranya Bunda berkenan mengabulkan permohonanku yang mendesak ini. Aku memohon berdasarkan atas kebijaksanaanmu yang tiada bandingnya, yang dikaruniakan oleh Puteramu melalui Sabda Ilahi kepadamu.

Bersama dengan St. Antonius dari Padua dan St. Leonardus dari Porto Mauritio, yang rajin mewartakan tentang devosi \u201cTiga Salam Maria\u201d aku berdoa untuk menghormati kebijaksanaanmu yang tiada taranya itu.

**Salam Maria … (3×)**

Bunda Maria yang baik hati, jauhkanlah aku dari dosa-dosa berat.`],
      ["Kerahiman", `Bunda yang baik dan lembut hati, Bunda Kerahiman Sejati yang akhir-akhir ini disebut sebagai \u201cBunda yang penuh belas kasih\u201d, aku datang padamu, memohon dengan sangat, sudilah kiranya Bunda memperlihatkan belas kasihmu kepadaku. Makin besar kepapaanku, makin besar pula belas kasihmu kepadaku. Aku tahu, bahwa aku tidak pantas mendapat karunia itu. Sebab seringkali aku menyedihkan hatimu dengan menghina Puteramu yang kudus itu. Betapapun besarnya kesalahanku, namun aku sangat menyesal telah melukai Hati Kudus Yesus dan hati kudusmu.

Engkau memperkenalkan diri sebagai \u201cBunda para pendosa yang bertobat\u201d kepada St. Brigitta, maka ampunilah kiranya segala kurang rasa terima kasihku padamu. Ingatlah akan keluhuran Puteramu saja serta kerahiman dan kebaikan hatimu yang terpancar dengan mengabulkan permohonanku ini melalui perantaraan Puteramu.

Bunda Perawan yang penuh kebaikan serta lembut dan manis, belum pernah ada orang yang datang padamu dan memohon pertolonganmu engkau biarkan begitu saja. Atas kerahiman dan kebaikanmu, aku berharap dengan sangat, agar aku dianugerahi Roh Kudus. Dan demi keluhuranmu, bersama St. Alfonsus Liguori, rasul kerahimanmu serta pengajar devosi \u201cTiga Salam Maria\u201d, aku berdoa untuk menghormati kerahimanmu dan kebaikanmu.

**Salam Maria … (3×)**

Bunda Maria yang baik hati, jauhkanlah aku dari dosa-dosa berat.`],
    ],
    after: "Salam Maria: Salam Maria, penuh rahmat, Tuhan sertamu. Terpujilah engkau di antara wanita, dan terpujilah buah tubuhmu, Yesus. Santa Maria, Bunda Allah, doakanlah kami yang berdosa ini, sekarang dan waktu kami mati. Amin." },
};

// English: `tr` marks Michael's book translated faithfully; the rest use the established English wording.
// Fields not given here (page, kind) come from the Indonesian entry. The novena stays Indonesian on purpose.
export const EN = {
  tuhan108: { title: "Lord", tr: true, text:
`I entrust my finances to You;
may I be a good steward of every talent You have placed in my care,
and help me remember that everything I have truly belongs to You.
I pray that I may give freely to You and to those around me.
I know that if I seek Your kingdom first, everything I need will be given to me as well.
Amen.` },

  setiapSaat: { title: "Prayer for Every Moment", tr: true,
    note: "Pray it over and over, as often as you can, silently or aloud.",
    days: [
      ["Praised be Jesus", "Sunday"],
      ["Thank you, Jesus", "Monday"],
      ["Jesus lives in me", "Tuesday"],
      ["Jesus loves me", "Wednesday"],
      ["Jesus, make me a bearer of Your love", "Thursday"],
      ["Jesus, have mercy on me and forgive me", "Friday"],
      ["Jesus, I surrender myself to You", "Saturday"],
    ] },

  pengampunan: { title: "Prayer for Forgiveness", tr: true, text:
`Most merciful Father, Your Son Jesus Christ forgave and prayed for the enemies who crucified Him. From the cross He prayed, "Father, forgive them, for they do not know what they are doing."

We are sinners who always need Your forgiveness. Forgive the sins and wrongs we have done against You and against others. Soften our hearts, so that we can forgive everyone who has wronged us (name the people you are forgiving….).

We also want to forgive ourselves, for the times we act foolishly and do not do Your will. Father, set our hearts free from hatred, bitterness, anger and revenge. You know, Father, that forgiving is not always easy, so pour Your grace into our hearts, that we may forgive with all our heart. Send Your Holy Spirit to touch our hearts, and grant us the fruit of the Spirit: love, joy, peace, goodness, patience, kindness, faithfulness, gentleness and self-control, as the sign of true forgiveness. Through Jesus Christ, our Lord and mediator. Amen.` },

  pagi: { title: "Morning Prayer", tr: true, note: "When praying alone, \u201cwe\u201d may be changed to \u201cI\u201d.", text:
`O God, merciful Father, my family and I thank You for Your protection through the night. On this beautiful morning, we ask You: guide us and give us Your grace: love, peace, patience, wisdom, wellbeing, simplicity, health and safety all through this day.

Fill us with Your Holy Spirit; grow and strengthen our faith, so that all we think, see, hear, say, feel and do is pleasing to Your heart, in keeping with Your word, and done according to Your will and Your plan. Keep us far from all evil and the powers of darkness, and bless our family and everyone we will meet today.

Loving God, we ask for the guidance and company of the Spirit of Wisdom and the Spirit of Counsel in our work today. All the effort and difficulty we meet today we unite with the sacrifice of Jesus Christ, who lives with You in the unity of the Holy Spirit.

May all our work be a blessing and a grace for others. Lord, enlighten our minds and our spirit to learn and understand the lessons we receive today. Not a day goes by without learning, so we ask for the Spirit of Understanding always to be with us.

O God, You went with Your servant Abraham, the people of Israel, and Tobias, until they reached the end of their journeys. Lead us too on the journey we will travel today. May we always stay in Your protection, and keep us from every danger on our way.

Father, send our patron saints, the angels, our guardians, and Mother Mary herself, to be with us all through this day. We ask all this through Christ our Lord. Amen.` },

  wasiat: { title: "The Testament Prayer", tr: true, sections: [
    ["I. Prayer to the Holy Cross of Christ",
`Praised be the Lord Jesus Christ, who died on the wood of the cross for our sins. Holy crucified Christ, be with us always: holy crucified Christ, protect us; holy crucified Christ, You are the eternal light for our family; holy crucified Christ, protect us from sharp weapons; holy crucified Christ, come to us at the end of our life's journey; holy crucified Christ, protect us from temptation when we face death; holy crucified Christ, protect us from disaster.

Holy Cross of Christ, we honour You. O Jesus of Nazareth, crucified, protect us from every enemy, seen and unseen, now and for ever.`],
    ["II. Prayer in honour of Jesus Christ who died on the cross",
`To honour His divine virtue, which can lead us to glorious eternal life.
Truly, Jesus was born on Christmas night;
Truly, Jesus was circumcised on a Monday;
Truly, the Three Kings offered Him their gifts on the 13th day;
Truly, Jesus was crucified on Good Friday;
Truly, Nicodemus and Joseph took Jesus down from the Cross and buried Him; truly, Jesus ascended into Heaven.
So may the Lord protect us, now and into the life to come.

O Father in Heaven, into Your hands we commend our souls; Jesus, Mary, Anne; Jesus, Mary, Joseph; Jesus, Mary, Joachim;

O Lord Jesus Christ, by the suffering You bore on the Cross, especially when Your soul was about to leave Your body, have mercy on our souls when they leave this world. O Jesus, give us the resolve to carry our cross with You, and teach us to see suffering as a gift, so that the power of the Father may cover us, the wisdom of the Son bless us, the holiness of the Holy Spirit protect us, and the Holy Trinity receive us and bring us to eternal life. Amen.`],
    ["III. Prayer to the Mother of Jesus, of the Sacred Heart of Jesus",
`Remember, O Mother of the Sacred Heart, who has boundless influence with your Son Jesus Christ: full of hope, we ask for your protection.

O… Mother of Jesus, eternal holy source, who can pour out on your people riches of love, wisdom, light and goodness: we ask………; we will not be refused, for you are our Mother.

O most sweet Mother of the Sacred Heart of Jesus, grant our petition. Amen.`],
  ], after: "This Testament Prayer is said to have been found at the tomb of Christ in 1515, and was sent by the Holy Father to Emperor Charles as he set out to war, and also to St. Michael's in Paris, where it is still written in letters of gold." },

  hatiKudus: { title: "Consecration to the Most Sacred Heart of Jesus", text:
`I, ….. (your name), give and consecrate to the Sacred Heart of our Lord Jesus Christ my person and my life, my actions, pains and sufferings, so that I may be unwilling to make use of any part of my being other than to honour, love and glorify the Sacred Heart. This is my unchanging purpose: to be all His, and to do all things for the love of Him, renouncing with all my heart whatever is displeasing to Him.

I therefore take You, O Sacred Heart, to be the only object of my love, the guardian of my life, my assurance of salvation, the remedy of my weakness and inconstancy, the atonement for all the faults of my life, and my sure refuge at the hour of death.

Be then, O Heart of goodness, my justification before God the Father, and turn away from me the strokes of His righteous anger.

O Heart of love, I put all my confidence in You, for I fear everything from my own weakness, but I hope for all things from Your goodness. Remove from me all that can displease You or resist Your holy will.
Let Your pure love imprint You so deeply upon my heart that I shall never be able to forget You or to be separated from You.

May I obtain from Your loving kindness the grace of having my name written in Your Heart, for in You I desire to place all my happiness and glory, living and dying as Your child. Amen.` },

  p47: { title: "Good Jesus, You said", tr: true, text:
`\u201cIf you wish to please Me, trust in Me. If you wish to please Me even more, trust in Me always.\u201d In You, Lord, I put my trust; let me never be lost. Amen.` },

  penyembuhan: { title: "Prayer for Healing", tr: true, text:
`Jesus, may Your pure and healthy Blood flow through the sick organs of my body; may Your pure and healthy Body transform this weak body of mine; and may Your healthy and mighty life flow within me, if that is truly Your holy will for me.` },

  malaikat: { title: "Prayer to my Guardian Angel", tr: true, text:
`Angel of God, you were sent by God to protect His people and lead them to the place He has prepared for them.

My guardian angel, I thank God because He Himself chose to send you to stay beside me and protect me.

Please protect me from everything that could harm me. When danger is near, fight for my safety; and when danger is still far away, guide me onto a safer path. Always remind me of what is good, and never let me do things that do not please God.

When I face temptation, ask God to give me strength so that I do not waver; and if I fall into sin, guide me back to repentance.

Protect me when all is calm, watch over me while I sleep, and give me strength when I am weak.

Pray for me always, that I may live a Christian life with a sincere heart. Ask God's grace for me, that I may bring the good news like the Angel Gabriel and fight evil like the Angel Michael.

My angel, may I always follow your guidance, and together with you may I always give praise and thanks to God, through Christ our Lord. Amen.` },

  fransiskus: { title: "Prayer of Saint Francis", text:
`Lord,
make me an instrument of your peace.
Where there is hatred, let me sow love;
where there is injury, pardon;
where there is discord, union;
where there is doubt, faith;
where there is error, truth;
where there is despair, hope;
where there is sadness, joy;
where there is darkness, light.

O Divine Master, grant that I may not so much seek
to be consoled as to console;
to be understood as to understand;
to be loved as to love.
For it is in giving that we receive;
it is in pardoning that we are pardoned;
and it is in dying that we are born to eternal life.
Amen.` },

  malam: { title: "Evening Prayer", tr: true, text:
`Lord, this day You have given me is coming to an end. When I look back on what has happened and on all I have received from You, there is nothing I can say but to praise the greatness of Your plan. You allowed so much to happen to me, my family, my friends and those I work with. Some things were easy to accept with joy, because they were pleasant. All of these are blessings and gifts from You. But, Lord, there were also things that made me ask, "Why, Lord?", things that are hard to accept, including my own weaknesses and sins. Forgive me, Lord, for who I am. With a humble heart I ask: make me a person who grows more thankful to You each day. Make me a person who surrenders to Your will and Your plan. Make tomorrow, and me after today, better still. I also pray for the souls in purgatory: through Your compassion and mercy, may they find happiness with Your saints. Help me to make my whole life a good preparation for eternal life, so that whenever death comes, I am ready to welcome it, ready to return to You. When You take down the tent I live in, may I move with a glad heart into the eternal home You have prepared for me. I am going to sleep now to rest. Let Your angels protect me and my family. Wake me tomorrow and pour Your blessing and grace on me. Amen` },

  batin: { title: "Prayer for Inner Healing During Sleep", tr: true, note: "Pray before going to sleep.", text:
`Lord Jesus, through the power of the Holy Spirit,
be present in my past while I sleep.
Heal every wound in my heart that I have ever suffered:
wounds from a lack of love from my parents and others,
wounds of betrayal,
wounds of rejection,
wounds of abuse,
wounds of humiliation.
Through Your Blood, make me whole again.

Every broken relationship with my family and my brothers and sisters, heal it, Lord.
From every fear, worry, restlessness and despair, heal me.

Be with me, Lord,
so that I can forgive myself, forgive others,
and forgive the situations that have hurt me.

Help me, Lord,
not to hold on to any root of bitterness in my life, and fill my heart with Your love as I sleep tonight.
Thank You, Lord, and bless me.`, after: "Our Father 1×, Hail Mary 3×" },

  orangSakit: { title: "Prayer for the Sick to Jesus", tr: true, text:
`Divine Redeemer Jesus,
while You were still in the world
You healed every sick person brought to You.

May everyone in this world
believe as those in heaven do.
Humbly we kneel before You.
Surrendering ourselves to Your boundless power and Your infinite mercy,
we ask for the grace of Your love,
that You may be pleased to heal
(name………), who is sick and suffering.

O Lord my God,
remembering the countless miracles
You worked during Your life on earth,
so great is Your mercy, Lord,
that every sick person who called on You
You heard, freed from all suffering,
and healed.
Sweet Jesus,
Redeemer full of power,
say now, at this very moment:
**\u201cI DO WILL IT ……… BE HEALED\u201d**
Your will be done.
Praised be You with the Father and the Holy Spirit,
now and for ever. Amen.`, after: "3× Our Father, 3× Hail Mary, 3× Glory Be." },

  mukjizat: { title: "The Miracle Prayer", text:
`Lord Jesus,
I come before You, just as I am. I am sorry for my sins; please forgive me.
In Your Name, I forgive all others for what they have done against me.
I give You my entire self, Lord Jesus, now and forever.
I invite You into my life, Jesus. I accept You as my Lord, God and Saviour.
Heal me, change me, strengthen me in body, soul and spirit.

Come, Lord Jesus, cover me with Your Precious Blood,
and fill me with Your Holy Spirit.
I love You, Lord Jesus.
I thank You, Jesus.
I shall follow You every day of my life.
Mary my Mother, Queen of Peace, St. Peregrine, patron of those with cancer, all you angels and saints, please help me. Amen.`, after: "Say this prayer with full faith, whatever you are going through. When you say it with faith and a sincere heart, meaning every word, a miracle will happen for you. You will experience Jesus, and He will change your whole life in a very special way." },

  p46: { title: "O Jesus, You said", tr: true, text:
`\u201cAsk and it will be given to you; seek and you will find; knock and the door will be opened to you.\u201d Through Mary, Your most holy Mother, I call on You, I seek, and I ask You to hear this prayer of mine.`, after: "Name the grace you need." },
};

export const ROUTINES = {
  pagi: { name: "Pagi", greet: "Selamat pagi", items: ["tuhan108", "setiapSaat", "pengampunan", "pagi", "wasiat", "hatiKudus", "p47", "penyembuhan", "malaikat", "fransiskus"],
    short: ["setiapSaat", "pagi", "malaikat", "fransiskus"] },
  malam: { name: "Malam", greet: "Selamat malam", items: ["setiapSaat", "pengampunan", "malam", "batin", "orangSakit", "mukjizat", "p46", "penyembuhan"],
    short: ["setiapSaat", "pengampunan", "malam"] },
};
export const PRAYERS = P;
