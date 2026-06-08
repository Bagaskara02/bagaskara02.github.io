import HeroImage from "/assets/hero-img.webp";
import QuoteImage from "/assets/quote-img.webp";

const Image = {
  HeroImage,
  QuoteImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools6 from "/assets/tools/js.png";
import Tools8 from "/assets/tools/github.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "400",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "500",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Canva",
    ket: "Design App",
    dad: "600",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "700",
  },
  {
    id: 12,
    gambar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
    nama: "Flutter",
    ket: "Mobile Framework",
    dad: "800",
  },
  {
    id: 13,
    gambar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg",
    nama: "Dart",
    ket: "Language",
    dad: "900",
  },
];

import Proyek1 from "/assets/proyek/proyek1.webp";
import Proyek2 from "/assets/proyek/proyek2.webp";
import Proyek3 from "/assets/proyek/proyek3.webp";

export const listProject = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "UI/UX Design E-Commerce Sepatu",
    desk: "Membuat desain UI/UX untuk aplikasi ecommerce sepatu menggunakan Figma. Aplikasi ini memiliki fitur user-friendly dan desain yang menarik untuk meningkatkan pengalaman pengguna.",
    tools: ["Figma", "Canva"],
    link: "https://www.figma.com/proto/cHFwBXk23OswSo0SywluUh/Tap-Shoes-App-Toko-Sepatu?node-id=1-6363&p=f&t=HEUV4STeFnMRNnab-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=366%3A2289",
    linkLabel: "Lihat Design",
    type: "design",
    dad: "100",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "CineGlobal",
    desk: "Aplikasi mobile informasi film yang menampilkan data dari TMDB API. Fitur mencakup pencarian film, kategori genre, detail film lengkap dengan rating, sinopsis, dan rekomendasi film serupa.",
    tools: ["Flutter", "Dart", "TMDB API"],
    link: "https://github.com/Bagaskara02/CineGlobal",
    linkLabel: "Lihat GitHub",
    type: "mobile",
    dad: "200",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "PrintPoint LBS",
    desk: "Aplikasi Location-Based Service (LBS) untuk menemukan tempat percetakan terdekat. Menggunakan Leaflet.js untuk peta interaktif dan formula Haversine untuk kalkulasi jarak.",
    tools: ["HTML", "CSS", "JavaScript", "Leaflet.js"],
    link: "https://github.com/Bagaskara02/PrintPoint-LBS",
    linkLabel: "Lihat GitHub",
    type: "web",
    dad: "300",
  },
];
