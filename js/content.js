/* Isi slide. Bahasa Indonesia. Dipakai bareng deck.js, steps.json, feats.json. */
const REF = 'MUHAMMADDANDY-VCF26';
const CONTENT = [

/* ---------- 1. pembuka ---------- */
{ cls: 'hero', html: `<div class="wrap split">
  <div>
  <div class="kick">Workshop Vecura Campus Friends 2026</div>
  <h1>Docking Molekuler <span>Tanpa Ngoding</span></h1>
  <p class="lead" style="max-width:660px">Gimana caranya nyari kandidat obat lebih cepat, dan bisa nggak kita coba sendiri hari ini?</p>
  <p class="small" style="margin-top:1.2em"><i>Dibawakan Muhammad Dandy Nugraha, Vecura Campus Friend 2026 · Bioinformatika, IPB University</i></p>
  </div>
  <div class="art"><img src="assets/image4.png" class="deco"><img src="assets/image6.png"></div>
</div>` },

/* ---------- 2. analogi, dianimasikan ---------- */
{ cls: 'anim', stages: true, html: `<div class="wrap">
  <h2 class="t">SEBELUM MULAI, <span class="g">BAYANGIN INI DULU</span></h2>
  <div class="split lkwrap" style="align-items:center">
    <div>
      <p class="lead f">Kamu punya <b>satu gembok</b> dan <b>sekeranjang anak kunci</b>.</p>
      <p class="lead f" style="margin-top:.7em">Kamu nggak tahu yang mana yang pas, jadi dicoba satu-satu.</p>
      <p class="lead f" style="margin-top:.7em">Ada satu yang masuk dan <b class="g">klik</b>. Itu yang kamu cari.</p>
      <div class="card f" style="margin-top:1.1em;background:var(--mint2);border-color:var(--bright)">
        <p>Gemboknya itu <b class="tl">protein</b>. Anak kuncinya <b class="g">molekul obat</b>.<br>
        Nyobain kunci satu-satu di komputer, itu namanya <b>docking molekuler</b>.</p>
      </div>
    </div>
    <div class="stagebox">
      <div class="lockart">
        <div class="lockbody"><div class="hole"></div></div>
        <div class="mol m1"></div><div class="mol m2"></div><div class="mol m3"></div>
        <div class="mol m4 good"></div><div class="mol m5"></div>
        <div class="klik">klik!</div>
      </div>
      <p class="small center" style="margin-top:.8em">Bedanya, komputer sanggup nyoba jutaan kunci.</p>
    </div>
  </div>
</div>` },

/* ---------- 3. pertanyaan pembuka ---------- */
{ html: `<div class="wrap">
  <h2 class="t">SEBELUM MASUK MATERI, <span class="g">3 PERTANYAAN</span></h2>
  <div class="grid">
    ${[['Siapa yang pernah dengar kata <b>docking molekuler</b>?','Angkat tangan. Tahan terus kalau kamu pernah benar-benar menjalankannya.'],
       ['Siapa yang pernah install software penelitian, terus mentok di tengah jalan?','Error dependency, salah versi Python, atau harus pakai Linux.'],
       ['Menurut kamu, bikin satu obat baru butuh waktu berapa lama?','Tebak aja dulu, nggak usah takut salah.']]
      .map(([q,s],k)=>`<div class="card f"><div class="row"><div class="num">${k+1}</div><div><p class="lead">${q}</p><p class="small" style="color:var(--ink);margin-top:.35em">${s}</p></div></div></div>`).join('')}
  </div>
  <p class="small center f" style="margin-top:1.2em">Nggak ada jawaban yang salah. Ini cuma buat tahu kita mulai dari mana.</p>
</div>` },

/* ---------- 4. agenda ---------- */
{ html: `<div class="wrap">
  <h2 class="t">AGENDA</h2>
  <div class="grid g3">
    ${['Kenapa bikin obat itu lama','Apa itu docking molekuler','Berapa lama docking yang sebenarnya','Kenal Vecura dan kenapa lebih enak','Daftar akun bareng-bareng','Keliling fitur dan coba sendiri']
      .map((t,k)=>`<div class="card f pop"><div class="row"><div class="num">${k+1}</div><p><b>${t}</b></p></div></div>`).join('')}
  </div>
  <p class="small center" style="margin-top:1.6em">Sekitar 90 menit, dan kamu pulang sudah punya akun Vecura yang jalan.</p>
</div>` },

/* ---------- 5. pertanyaan vaksin ---------- */
{ html: `<div class="wrap qs">
  <div class="qpanel">
    <div class="lbl">PERTANYAAN CEPAT</div>
    <h1>Vaksin COVID-19 itu dibuat dalam berapa lama?</h1>
    <p style="margin-top:.6em"><b>Tebak dulu. Sebut aja yang kepikiran.</b></p>
  </div>
  <div class="center">
    <img src="assets/image16.png" style="width:min(30vw,250px);display:block;margin:0 auto">
    <div class="f pop"><div style="font-size:clamp(26px,4.4vw,52px);font-weight:700;color:var(--teal)">Sekitar 11 bulan</div></div>
    <p class="small f" style="margin-top:.6em">Genom virusnya dibagikan Januari 2020, izin darurat pertama keluar Desember 2020</p>
  </div>
</div>` },

/* ---------- 6. itu normal? ---------- */
{ html: `<div class="wrap">
  <h2 class="t">ITU <span class="g">NORMAL?</span></h2>
  <div class="grid g3">
    ${[['10-15','tahun','untuk obat baru pada umumnya, dari ide sampai apotek','PhRMA'],
       ['~2,6','miliar USD','perkiraan biaya per obat yang lolos, termasuk yang gagal','DiMasi dkk., 2016'],
       ['9 dari 10','gagal','kandidat obat yang masuk uji klinis tidak sampai disetujui','Sun dkk., 2022']]
      .map(([a,b,c,d])=>`<div class="card stat f"><div class="big">${a}</div><div class="unit">${b}</div><p>${c}</p><p class="small" style="margin-top:.8em">${d}</p></div>`).join('')}
  </div>
  <p class="lead center tl f" style="margin-top:1.4em">Jadi vaksin tadi itu <b>pengecualian</b>: ada riset bertahun-tahun sebelumnya, tahapannya dijalankan paralel, dan dananya luar biasa besar.</p>
</div>` },

/* ---------- 7. kenapa lama ---------- */
{ html: `<div class="wrap">
  <h2 class="t">KENAPA BISA <span class="g">SELAMA ITU?</span></h2>
  <div class="pipe">
    ${[['Cari target','Protein mana yang jadi biang masalah?',0],
       ['Cari kandidat','Molekul mana yang bisa menghambatnya? Jutaan yang harus dicek',1],
       ['Uji lab dan hewan','Aman nggak? Beneran bekerja nggak?',0],
       ['Uji pada manusia','Fase 1, 2, 3 dengan pasien sungguhan',0],
       ['Persetujuan','Regulator memeriksa seluruh datanya',0]]
      .map(([h,p,hot])=>`<div class="st ${hot?'hot':''} f"><h3>${h}</h3><p>${p}</p></div>`).join('')}
  </div>
  <div class="grid g3 f" style="margin-top:1em">
    <p class="small center">Penemuan + praklinis: <b>3-6 tahun</b></p>
    <p class="small center">Uji klinis: <b>6-7 tahun</b></p>
    <p class="small center">Peninjauan: <b>1-2 tahun</b></p>
  </div>
  <div class="card f pop" style="margin-top:1.2em;background:var(--mint2);border-color:var(--bright)">
    <p class="center">Kotak gelap itu bagian yang paling terbantu komputer: <b>menyaring jutaan molekul jadi beberapa yang layak dibawa ke lab.</b></p>
  </div>
</div>` },

/* ---------- 8. pernah dengar docking ---------- */
{ html: `<div class="wrap split">
  <div>
    <h1 class="tl">Pernah dengar istilah <span class="g">molecular docking?</span></h1>
    <p class="lead f" style="margin-top:1.2em">Angkat tangan kalau pernah.<br>Tahan terus kalau kamu pernah <span class="b">benar-benar menjalankannya</span>.</p>
  </div>
  <div class="art"><img src="assets/image17.png" class="deco" style="max-width:190px"><img src="assets/image8.png"></div>
</div>` },

/* ---------- 9. gembok dan kunci versi protein ---------- */
{ cls: 'lockkey', html: `<div class="wrap">
  <h2 class="t">DOCKING = UJI <span class="g">GEMBOK DAN KUNCI</span></h2>
  <div class="split lkwrap">
    <div>
      <p class="small" style="letter-spacing:.14em;color:var(--green);font-weight:600">INTINYA</p>
      <p class="lead" style="margin-top:.4em">Komputer mencoba kuncinya di banyak posisi, lalu <span class="b">memberi nilai</span> untuk tiap percobaan.</p>
      <div class="card f" style="margin-top:1.1em">
        <p><b class="tl">Posisi terbaik</b></p>
        <p style="font-size:clamp(22px,3.4vw,40px);font-weight:700;color:var(--green);line-height:1.15">-8,4 kcal/mol</p>
        <p class="small">makin negatif, makin kuat ikatan yang diprediksi</p>
      </div>
    </div>
    <div>
      <div class="lk"><div class="prot"></div><div class="pocket"></div><div class="key"></div><div class="dash f"></div></div>
      <div class="grid g2" style="margin-top:.8em">
        <p class="center small"><b class="g" style="font-size:1.15em">MOLEKUL</b><br>kuncinya: obat atau senyawa dari tanaman</p>
        <p class="center small"><b class="tl" style="font-size:1.15em">PROTEIN</b><br>gemboknya: enzim bakteri, virus, atau tumbuhan</p>
      </div>
    </div>
  </div>
</div>`, dock: true },

/* ---------- 10. hasil docking ---------- */
{ html: `<div class="wrap">
  <h2 class="t">DOCKING ITU <span class="g">NGASIH TAU APA</span></h2>
  <div class="step" style="align-items:center">
    <div class="grid">
      ${[['Pose','Posisi molekulnya di dalam kantung protein'],['Skor','Seberapa kuat perkiraan ikatannya, dalam kcal/mol'],['Kontak','Asam amino mana saja yang menahan molekulnya']]
        .map(([h,p],k)=>`<div class="card f"><div class="row"><div class="num">${k+1}</div><div><p><b class="tl">${h}</b></p><p class="small" style="color:var(--ink)">${p}</p></div></div></div>`).join('')}
      <div class="card f pop" style="background:var(--mint2);border-color:var(--bright)">
        <p><b class="tl">Ini prediksi, bukan bukti.</b> Gunanya menunjukkan mana yang layak diuji di lab.</p></div>
    </div>
    <div><img src="assets/image12.png" style="width:100%;border-radius:14px;box-shadow:0 18px 40px rgba(7,63,76,.2)">
      <p class="small center" style="margin-top:.6em">Contoh hasil: protease HIV-1 dengan indinavir, dijalankan pakai AutoDock Vina di Vecura</p></div>
  </div>
</div>` },

/* ---------- 11. bukan cuma farmasi ---------- */
{ html: `<div class="wrap">
  <h2 class="t">BUKAN CUMA BUAT <span class="g">ANAK FARMASI</span></h2>
  <div class="grid g3">
    ${[['Teknologi Pangan','Senyawa apa di pangan lokal yang bisa memperlambat kerja alfa-glukosidase, enzim yang berkaitan dengan gula darah?'],
       ['Kehutanan','Senyawa apa dalam ekstrak kayu atau daun yang berpotensi menghambat enzim bakteri?'],
       ['Perikanan','Senyawa alami apa yang bisa mengganggu protein penting patogen ikan seperti Aeromonas?'],
       ['Nutrisi Ternak','Bagaimana aditif pakan berinteraksi dengan enzim pencernaan?'],
       ['Kedokteran Hewan','Mungkin nggak obat yang sudah ada ternyata juga menempel di protein virus hewan?'],
       ['Pertanian','Molekul apa yang bisa mengenai enzim kunci hama, tapi tidak mengganggu lebah?']]
      .map(([h,p])=>`<div class="card f"><p><b class="tl">${h}</b></p><p class="small" style="color:var(--ink);margin-top:.4em">${p}</p></div>`).join('')}
  </div>
  <p class="small center" style="margin-top:1.2em">Contoh pertanyaan yang bisa kamu <span class="b">telusuri</span> pakai docking.</p>
</div>` },

/* ---------- 12. berapa lama ---------- */
{ html: `<div class="wrap">
  <h2 class="t">DOCKING ITU SEBENARNYA <span class="g">BERAPA LAMA?</span></h2>
  <div class="grid g3">
    ${[['A','Hitungan detik sampai menit'],['B','Beberapa jam'],['C','Berminggu-minggu']]
      .map(([a,b])=>`<div class="card w center f pop"><div style="font-size:clamp(28px,4.6vw,54px);font-weight:700;color:var(--green)">${a}</div><p>${b}</p></div>`).join('')}
  </div>
  <div class="card dark f pop" style="margin-top:1.4em">
    <p class="lead center"><b>Jawaban jujurnya: <span class="b">A dan C.</span></b></p>
    <p class="center" style="margin-top:.6em">Satu kali run docking biasanya cuma hitungan detik sampai menit di laptop biasa.<br>
    Yang makan waktu itu persiapannya, dan buat pemula bisa <span class="b">berminggu-minggu</span>.</p>
  </div>
</div>` },

/* ---------- 13. cara tradisional ---------- */
{ html: `<div class="wrap">
  <h2 class="t">CARA <span class="g">TRADISIONALNYA</span></h2>
  <div class="grid g2">
    ${['Install tool-nya (Vina, Open Babel, PyMOL), sering harus di Linux','Cari dan unduh struktur proteinnya dari PDB',
       'Bersihkan protein: buang molekul air, tambahkan hidrogen','Siapkan molekulnya: bentuk 3D, muatan',
       'Gambar kotak pencarian di sekitar kantung','Jalankan docking lewat baris perintah','Baca dan visualisasikan hasilnya']
      .map((t,k)=>`<div class="card w f"><div class="row"><div class="num">${k+1}</div><p>${t}</p></div></div>`).join('')}
  </div>
  <div class="card dark f pop" style="margin-top:1.2em"><p class="center">Buat kebanyakan mahasiswa: ikut <span class="b">kursus berbayar</span>, atau nunggu sampai <span class="b">S2</span>.</p></div>
</div>` },

/* ---------- 14. apa itu tool docking ---------- */
{ html: `<div class="wrap">
  <h2 class="t">SEBENARNYA, <span class="g">TOOL DOCKING</span> ITU APA?</h2>
  <div class="card f" style="max-width:1100px;margin:0 auto 1.1em">
    <p class="lead center">Tool docking itu program yang menaruh molekul kamu di kantung protein, mencobanya di ribuan posisi dan sudut, lalu memberi nilai untuk setiap posisi. Yang nilainya paling bagus dia laporkan sebagai jawaban.</p>
  </div>
  <div class="grid g2">
    ${[['AutoDock Vina','Mesin docking yang paling umum dipakai. Gratis, cepat, dan hasilnya jadi acuan banyak paper.'],
       ['AutoDock 4','Pendahulunya Vina. Lebih tua dan lebih lambat, tapi masih dipakai untuk kasus tertentu.'],
       ['GNINA','Vina yang dinilai ulang pakai jaringan saraf, jadi lebih jago membedakan pose yang masuk akal.'],
       ['DiffDock','Pendekatan baru. Modelnya langsung menebak posisi molekul tanpa perlu menggambar kotak pencarian.']]
      .map(([h,p])=>`<div class="card w f"><p><b class="g">${h}</b></p><p style="margin-top:.4em">${p}</p></div>`).join('')}
  </div>
  <p class="small center f" style="margin-top:1.1em">Semuanya gratis dan terbuka. Masalahnya bukan harganya, tapi memasang dan menjalankannya.</p>
</div>` },

/* ---------- 15. what if ---------- */
{ html: `<div class="wrap split rev">
  <div class="art"><img src="assets/image9.png" class="deco" style="max-width:120px"><img src="assets/image23.png"></div>
  <div><h1 class="tl">Gimana kalau kamu tinggal <span class="g">bilang</span> apa yang kamu mau, pakai bahasa sehari-hari?</h1></div>
</div>` },

/* ---------- 16. video meet vecura ---------- */
{ html: `<div class="wrap">
  <h2 class="t">KENALAN DULU SAMA VECURA</h2>
  <a class="video f" href="https://www.youtube.com/watch?v=7XcgUGhKd-4" target="_blank" rel="noopener">
    <img src="assets/yt1.jpg" alt="Video Meet Vecura"><div class="pl"></div></a>
  <p class="small center" style="margin-top:.8em">Klik untuk menonton: Meet Vecura (YouTube)</p>
</div>` },

/* ---------- 17. kenapa lebih enak ---------- */
{ html: `<div class="wrap">
  <h2 class="t">KENAPA INI <span class="g">LEBIH ENAK</span></h2>
  <div class="grid g3">
    ${[['Jalan di server, bukan di laptop kamu','Semua perhitungan dikerjakan komputer Vecura. Laptop RAM 4 GB pun cukup, karena dia cuma nampilin hasilnya.'],
       ['GPU kelas berat','Tool modern seperti prediksi struktur butuh GPU mahal. Di sini sudah disediakan, kamu tinggal pakai.'],
       ['Nggak ada instalasi','Nggak perlu Linux, nggak perlu pasang dependency, nggak ada error "versi Python kamu salah".'],
       ['Versi tool-nya seragam','Semua orang menjalankan versi yang sama, jadi hasil kamu lebih gampang diulang orang lain.'],
       ['Hasilnya tersimpan rapi','Tiap run tercatat lengkap dengan file dan waktunya. Berguna banget waktu nulis skripsi.'],
       ['Ada yang nemenin','Agen AI-nya menjelaskan tiap langkah, jadi kamu belajar metodenya sambil jalan.']]
      .map(([h,p])=>`<div class="card f"><p><b class="tl">${h}</b></p><p class="small" style="color:var(--ink);margin-top:.4em">${p}</p></div>`).join('')}
  </div>
  <div class="card f pop" style="margin-top:1.2em;border-color:var(--bright)">
    <p class="center tl">Kuncinya di kalimat pertama: <span class="b">komputasinya nggak numpang di laptop kamu.</span> Itu yang bikin semua hambatan tadi hilang.</p>
  </div>
</div>` },

/* ---------- 18. dua cara ---------- */
{ html: `<div class="wrap">
  <h2 class="t">TUGAS YANG SAMA, <span class="g">DUA CARA</span></h2>
  <div class="cmp">
    <div></div><div class="h a">Cara tradisional</div><div class="h b">Pakai Vecura</div>
    ${[['Persiapan','Install 4-5 tool, sering harus di Linux','Cukup browser'],
       ['Cara minta','Baris perintah dan skrip','Bahasa sehari-hari'],
       ['Komputernya','Laptop sendiri','GPU di cloud'],
       ['Mulainya','Kursus, tutorial, coba-coba','Gratis: 50.000 token tiap 30 hari']]
      .map(([k,a,b])=>`<div class="k f">${k}</div><div class="v f">${a}</div><div class="v b f">${b}</div>`).join('')}
  </div>
  <p class="lead center tl f" style="margin-top:1.2em">Tetap <span class="b">kamu</span> yang pegang kendali: kamu yang memilih pertanyaannya, dan kamu juga yang menilai hasilnya.</p>
  <p class="small center" style="margin-top:.6em">Akademisi terverifikasi bisa dapat 6.000.000 token gratis selama 3 bulan lewat program akademik di vecura.com.</p>
</div>` },

/* ---------- 19. contoh hasil ---------- */
{ html: `<div class="wrap">
  <h2 class="t">COBA PAKAI <span class="g">PERTANYAAN RISETMU</span></h2>
  <div class="card w f" style="max-width:860px;margin:0 auto 1em">
    <p class="small"><i>Contoh perintah</i></p>
    <p class="lead">Dock HIV-1 1HSG with Indinavir using Autodock Vina</p>
  </div>
  <div class="grid g2">
    <div class="card f"><p><b class="g">Yang dikerjakan agennya, 8 langkah</b></p>
      <ul style="margin:.6em 0 0;padding-left:1.1em;line-height:1.75">
        <li>Mengambil struktur 1HSG dari PDB</li>
        <li>Membersihkannya: buang air, tambah hidrogen</li>
        <li>Menaruh kotak pencarian di sisi aktif yang benar</li>
        <li>Menjalankan AutoDock Vina lalu mengurutkan pose</li>
      </ul>
      <p class="small" style="margin-top:.7em"><i>Tiap keputusan dijelaskan dengan bahasa biasa.</i></p>
    </div>
    <div><img class="f" src="assets/image12.png" style="width:100%;border-radius:12px;box-shadow:0 14px 34px rgba(7,63,76,.18)">
      <p class="small center" style="margin-top:.5em">Hasilnya: penampil 3D dan daftar pose yang sudah diurutkan</p></div>
  </div>
</div>` },

/* ---------- 20. video tour ---------- */
{ html: `<div class="wrap">
  <h2 class="t">KELILING <span class="g">SINGKAT</span> PLATFORMNYA</h2>
  <a class="video f" href="https://www.youtube.com/watch?v=-JW132Plryk" target="_blank" rel="noopener">
    <img src="assets/yt2.jpg" alt="Video tur platform"><div class="pl"></div></a>
  <p class="small center" style="margin-top:.8em">Klik untuk menonton: tur platform (YouTube)</p>
</div>` },

/* ---------- 21. ayo mulai ---------- */
{ html: `<div class="wrap">
  <h2 class="t">YUK, <span class="g">MULAI</span></h2>
  <div class="card w f" style="max-width:900px;margin:0 auto">
    <ul class="lead" style="margin:0;padding-left:1.1em;line-height:1.8">
      <li>Daftar Vecura pakai <span class="b">email kampus</span> (@apps.ipb.ac.id)</li>
      <li>Ngobrol sama agen AI-nya pakai contoh perintah yang nanti aku kasih</li>
      <li>Keliling tool dan fitur lainnya, dipandu agennya</li>
    </ul>
    <div style="margin-top:1.1em;padding:.9em 1.1em;border-radius:14px;background:var(--mint2);border:2px solid var(--bright)">
      <p class="small" style="letter-spacing:.1em;color:var(--green);font-weight:700">KODE REFERRAL AKU</p>
      <p style="font-family:ui-monospace,Menlo,monospace;color:var(--teal);font-weight:700;font-size:clamp(17px,2.6vw,30px);margin-top:.2em">${REF}</p>
      <p class="small" style="margin-top:.2em">Bonus 50.000 token tambahan di bulan pertama</p>
    </div>
  </div>
  <p class="small center f" style="margin-top:1em">Sepuluh langkah berikutnya pelan-pelan aja. Kita jalan bareng.</p>
</div>` },

{ type: 'steps' },

/* ---------- setelah login: fitur ---------- */
{ html: `<div class="wrap center">
  <h1 class="tl">Akunmu sudah jadi.<br><span class="g">Sekarang isinya apa aja?</span></h1>
  <p class="lead f" style="margin-top:1em;max-width:900px;margin-left:auto;margin-right:auto">Kita keliling sepuluh bagian yang paling sering kepakai. Nggak usah dihafal, nanti juga kebiasa sendiri.</p>
  <img src="assets/image15.png" style="width:min(26vw,260px);margin-top:clamp(10px,2vw,28px)">
</div>` },

{ type: 'feats' },

/* ---------- 22. prompt pertama ---------- */
{ html: `<div class="wrap">
  <h2 class="t">PERINTAH <span class="g">PERTAMA KAMU</span></h2>
  <div class="grid g3">
    ${[['Pangan dan gizi','Dock quercetin into human pancreatic alpha-amylase. Explain the result as if I am new to docking.'],
       ['Perikanan dan vet','Find a good protein target in Aeromonas hydrophila and dock allicin from garlic into it. Explain each step.'],
       ['Bidang apa pun','Predict the 3D structure of this protein sequence and show me where a small molecule could bind: [tempel sekuens]']]
      .map(([h,p])=>`<div class="card w f"><p><b class="g">${h}</b></p><p style="margin-top:.5em"><i>“${p}”</i></p></div>`).join('')}
  </div>
  <div class="card f pop" style="margin-top:1.2em;border-color:var(--bright)">
    <p class="center tl">Tips: tiap selesai satu langkah, tanya balik <span class="b">“kenapa begitu?”</span>. Dari situ kamu benar-benar belajar metodenya.</p></div>
  <p class="small center" style="margin-top:.7em">Perintahnya boleh bahasa Indonesia juga, tapi istilah teknisnya biarkan bahasa Inggris biar nggak meleset.</p>
</div>` },

/* ---------- 23. baca hasil ---------- */
{ html: `<div class="wrap">
  <h2 class="t">CARA <span class="g">MEMBACA</span> HASILNYA</h2>
  <div class="grid g2">
    ${[['Lihat skornya','Makin negatif makin kuat perkiraan ikatannya. -9 lebih kuat daripada -6 kcal/mol.'],
       ['Bandingkan dengan pembanding','Coba dock obat yang sudah diketahui untuk protein yang sama. Senyawamu mendekati nggak?'],
       ['Periksa posenya','Molekulnya benar-benar masuk ke kantung dan menyentuh asam amino kuncinya?'],
       ['Jangan kelewat pede','Ini tetap prediksi. Langkah berikutnya uji di lab, bukan langsung ditarik kesimpulan.']]
      .map(([h,p],k)=>`<div class="card f"><div class="row"><div class="num">${k+1}</div><div><p><b class="tl">${h}</b></p><p class="small" style="color:var(--ink);margin-top:.3em">${p}</p></div></div></div>`).join('')}
  </div>
</div>` },

/* ---------- 24. lanjut ---------- */
{ html: `<div class="wrap">
  <h2 class="t">BIAR <span class="g">NGGAK BERHENTI DI SINI</span></h2>
  <p class="center"><span class="pill f">Semuanya gratis dari Vecura</span></p>
  <div class="grid g3" style="margin-top:1.2em">
    <a class="card center f" href="https://vecura.com/en/webinars" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">
      <p><b class="tl">Webinar</b></p><p class="small">vecura.com/en/webinars</p></a>
    <a class="card center f" href="https://ai4life.net/?utm_source=discord&utm_medium=social&utm_campaign=campusfriend" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">
      <p><b class="tl">AI4Life Bootcamp</b></p><p class="small">ai4life.net</p></a>
    <div class="card center f"><p><b class="tl">CADD Challenges</b></p><p class="small">kanal #challenges di Discord Vecura</p></div>
  </div>
  <p class="small center" style="margin-top:1.2em">Contoh kasus dan demo: <span class="b">vecura.com/en/use-cases</span></p>
</div>` },

/* ---------- 25. tiga hal ---------- */
{ html: `<div class="wrap">
  <h2 class="t">TIGA HAL YANG <span class="g">DIBAWA PULANG</span></h2>
  <div class="grid">
    ${['Obat itu lama bukan karena rumusnya susah, tapi karena mencari kandidat yang bagus itu susah.',
       'Docking menyaring jutaan molekul jadi beberapa yang layak dibawa ke lab.',
       'Dengan tool yang ada sekarang kamu bisa mulai hari ini juga: tanpa ngoding, tanpa install.']
      .map((t,k)=>`<div class="row f" style="align-items:center"><div class="num" style="font-size:clamp(17px,2.6vw,26px)">${k+1}</div><p class="lead">${t}</p></div>`).join('')}
  </div>
</div>` },

/* ---------- 26. tanya ---------- */
{ html: `<div class="wrap center">
  <h1 style="font-size:clamp(36px,8vw,86px)">ADA YANG MAU DITANYA?</h1>
  <p class="lead f" style="margin-top:.6em">Tanya apa aja. Nggak ada pertanyaan yang terlalu dasar.</p>
  <img src="assets/image6.png" style="width:min(24vw,240px);margin-top:clamp(10px,2vw,28px)">
</div>` },

/* ---------- 27. terima kasih ---------- */
{ html: `<div class="wrap split">
  <div>
  <h1 class="g" style="font-size:clamp(40px,8vw,100px)">Terima kasih</h1>
  <p class="lead" style="margin-top:.4em"><i>Muhammad Dandy Nugraha · Vecura Campus Friend 2026</i></p>
  <p style="margin-top:.8em;font-family:ui-monospace,Menlo,monospace;color:var(--bright);font-weight:600">Kode referral: ${REF}</p>
  <p class="small" style="margin-top:.6em">@Vecura · #VecuraCampusFriends · #VecuraAmbassador</p>
  </div>
  <div class="art"><img src="assets/image4.png" class="deco"><img src="assets/image6.png"></div>
</div>` },
];
