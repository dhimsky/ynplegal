import type { EventPage } from "./eventType";

// Ganti import gambar di bawah ini sesuai path asset event kamu
import phiImg1 from "../../assets/images/events/e1.jpeg";
import phiImg2 from "../../assets/images/events/e2.jpeg";
import phiImg3 from "../../assets/images/events/e3.jpeg";
import phiImg4 from "../../assets/images/events/e4.jpeg";
import phiImg5 from "../../assets/images/events/e5.jpeg";

export const events: EventPage[] = [
    {
        id: 1,
        images: [
            phiImg1, phiImg2, phiImg3, phiImg4, phiImg5
        ],
        date: "Sabtu & Minggu, 18, 19, 25, 26 Juli & 01 Agustus 2026",
        time: "10.00 WIB – selesai",
        location: "Live via Zoom Meeting",
        priceFrom: "Rp 699.000",
        tags: ["Pelatihan Nasional", "★", "Online"],
        title: "Pelatihan Nasional PHI Edisi IV | Becoming a Professional Legal Officer",
        description:
            "Kuasai 10 sesi intensif skill Legal Officer secara praktis langsung dari praktisi & akademisi berpengalaman.",
        link: "https://www.instagram.com/p/DZzU99ZiWeU",
        link2: "https://bit.ly/LegalOfficer_PHI",
    },
];