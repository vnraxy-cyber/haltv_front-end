import { Partner } from "@/types";

export const partners: Partner[] = [
  { id: "p-1", name: "Pertamina EP", logo_url: "/img/partners/pertamina-ep.png", sort_order: 1, is_active: true },
  { id: "p-2", name: "PLN", logo_url: "/img/partners/pln.png", sort_order: 2, is_active: true },
  { id: "p-3", name: "IOCI", logo_url: "/img/partners/ioc.png", sort_order: 3, is_active: true },
  { id: "p-4", name: "Nutech", logo_url: "/img/partners/nutech.png", sort_order: 4, is_active: true },
  { id: "p-5", name: "WIDE", logo_url: "/img/partners/wide.png", sort_order: 5, is_active: true },
  { id: "p-6", name: "Toyota Indonesia", logo_url: "/img/partners/toyota.png", sort_order: 6, is_active: true },
  { id: "p-7", name: "Lion Wings", logo_url: "/img/partners/lion-wings.png", sort_order: 7, is_active: true },
  { id: "p-8", name: "Diskominfostandi Kota Bekasi", logo_url: "/img/partners/diskominfostandi-bekasi.png", sort_order: 8, is_active: true },
  { id: "p-9", name: "Massindo Group", logo_url: "/img/partners/massindo-group.png", sort_order: 9, is_active: true },
  { id: "p-10", name: "Inovasi Daya Solusi", logo_url: "/img/partners/inovasi-daya-solusi.png", sort_order: 10, is_active: true },
  { id: "p-11", name: "Kementerian Komunikasi dan Informatika", logo_url: "/img/partners/kementerian-kominfo.png", sort_order: 11, is_active: true },
  { id: "p-12", name: "Peruri", logo_url: "/img/partners/peruri.png", sort_order: 12, is_active: true },
  { id: "p-13", name: "Pelindo", logo_url: "/img/partners/pelindo.png", sort_order: 13, is_active: true },
  { id: "p-14", name: "Siemens", logo_url: "/img/partners/siemens.png", sort_order: 14, is_active: true },
  { id: "p-15", name: "Asuransi Sinar Mas", logo_url: "/img/partners/asuransi-sinarmas.png", sort_order: 15, is_active: true },
  { id: "p-16", name: "Yamaha", logo_url: "/img/partners/yamaha.png", sort_order: 16, is_active: true },
  { id: "p-17", name: "Kalbe Nutritionals", logo_url: "/img/partners/kalbe-nutritionals.png", sort_order: 17, is_active: true },
  { id: "p-18", name: "Bank BRI", logo_url: "/img/partners/bri.png", sort_order: 18, is_active: true },
  { id: "p-19", name: "ToffeeDev", logo_url: "/img/partners/toffeedev.png", sort_order: 19, is_active: true },
  { id: "p-20", name: "ACSA", logo_url: "/img/partners/acsa.png", sort_order: 20, is_active: true },
  { id: "p-21", name: "Rekinovasi", logo_url: "/img/partners/rekinovasi.png", sort_order: 21, is_active: true },
  { id: "p-22", name: "Petromindo", logo_url: "/img/partners/petromindo.png", sort_order: 22, is_active: true },
  { id: "p-23", name: "Prima Inti", logo_url: "/img/partners/prima-inti.png", sort_order: 23, is_active: true },
  { id: "p-24", name: "Daihatsu", logo_url: "/img/partners/daihatsu.png", sort_order: 24, is_active: true },
  { id: "p-25", name: "SafaBooking", logo_url: "/img/partners/safabooking.png", sort_order: 25, is_active: true },
  { id: "p-26", name: "Telexindo", logo_url: "/img/partners/telexindo.png", sort_order: 26, is_active: true },
  { id: "p-27", name: "RNI", logo_url: "/img/partners/rni.png", sort_order: 27, is_active: true },
  { id: "p-28", name: "Trakindo CAT", logo_url: "/img/partners/trakindo-cat.png", sort_order: 28, is_active: true },
  { id: "p-29", name: "Mandiri Tunas Finance", logo_url: "/img/partners/mandiri-tunas-finance.png", sort_order: 29, is_active: true },
  { id: "p-30", name: "BNI", logo_url: "/img/partners/bni.png", sort_order: 30, is_active: true },
];

export function getActivePartners(): Partner[] {
  return partners
    .filter((p) => p.is_active)
    .sort((a, b) => a.sort_order - b.sort_order);
}
