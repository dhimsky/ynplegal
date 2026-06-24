export interface EventPage {
    id: number;
    images: string[]; // multiple images -> dipakai untuk carousel di dalam card
    date: string;
    time?: string;
    location?: string; // contoh: "Live via Zoom Meeting" atau nama venue
    priceFrom?: string; // contoh: "Rp 699.000" -> ditampilkan sebagai "Mulai dari Rp 699.000"
    tags: string[];
    title: string;
    description: string;
    link: string; // link tombol Daftar (bisa link pendaftaran eksternal atau halaman detail internal)
    link2: string;
}