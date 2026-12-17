# Linear Transformation Visualization for 2D Matrix

Aplikasi web interaktif untuk memvisualisasikan Transformasi Linear 2D serta Nilai Eigen dan Vektor Eigen dari matriks 2 x 2. Proyek ini dibuat untuk memenuhi tugas akhir mata kuliah Aljabar Linear dengan mengimplementasikan seluruh rumus matematika dari nol tanpa library aljabar instan.

---

## Latar Belakang
Konsep transformasi ruang, determinan, dan nilai/vektor eigen sering kali terasa abstrak dan sulit untuk dibayangkan ketika hanya dipelajari melalui perhitungan manual di atas kertas. Website ini bertujuan untuk menjembatani perhitungan abstrak tersebut ke dalam simulasi visual yang interaktif, sehingga perubahan bentuk, skala luas, dan arah vektor dapat diamati dan terbayangkan.

---

## Fitur Utama
- **Input Matriks 2x2 Interaktif:** Pengguna dapat memasukkan nilai elemen a,b,c,d untuk melihat perubahan transformasi linear secara langsung.
- **Animasi Transisi Halus:** Menggunakan interpolasi linear antar matriks agar pergerakan ruang dari kondisi awal ke hasil transformasi terlihat jelas dan smooth.
- **Visualisasi Grid dan Vektor Basis:** Menampilkan perbandingan grid statis latar belakang dengan grid hasil transformasi beserta posisi baru vektor basis.
- **Overlay Garis dan Panah Eigenvector:** Menampilkan garis span dan vektor eigen yang arahnya tetap segaris setelah transformasi (dapat diaktifkan/dinonaktifkan lewat checkbox).
- **Panel Informasi Matematis:** Menampilkan nilai Determinan, Trace status matriks, klasifikasi eigen (`distinct`, `repeated`, atau `complex`), serta pasangan nilai dan vektor eigen.
- **Preset Kasus Uji:** Tombol cepat untuk menguji Identity, Scaling, Shear, Rotasi 90°, dan Singular.

---

## Struktur Folder
Linear-Transformation-Visualization/
├── index.html          # Struktur UI kontrol, preset, dan kanvas
├── style.css           # Tata letak dan styling Website
├── js/
│   ├── math_engine.js  # Logika perhitungan matriks, determinan, trace, dan eigen
│   ├── renderer.js     # Penggambaran grid, sumbu, basis vektor, dan vector eigen di Canvas
│   └── main.js         # Penghubung event UI, preset, dan loop animasi
└── README.md           

## Link Github
Link : https://github.com/rasyaakbar77/Linear-Transformation-Visualization