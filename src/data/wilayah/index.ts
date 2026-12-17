// Daftar provinsi, kota/kabupaten, dan kecamatan dari paket idn-area-data v4.0.1 (lisensi MIT).
// Ejaan provinsi sama dengan yang dicocokkan backend untuk ongkir (lihat wilayah pengiriman di Back Office).
import provinces from "./provinsi.json";

import c11 from "./11.json";
import c12 from "./12.json";
import c13 from "./13.json";
import c14 from "./14.json";
import c15 from "./15.json";
import c16 from "./16.json";
import c17 from "./17.json";
import c18 from "./18.json";
import c19 from "./19.json";
import c21 from "./21.json";
import c31 from "./31.json";
import c32 from "./32.json";
import c33 from "./33.json";
import c34 from "./34.json";
import c35 from "./35.json";
import c36 from "./36.json";
import c51 from "./51.json";
import c52 from "./52.json";
import c53 from "./53.json";
import c61 from "./61.json";
import c62 from "./62.json";
import c63 from "./63.json";
import c64 from "./64.json";
import c65 from "./65.json";
import c71 from "./71.json";
import c72 from "./72.json";
import c73 from "./73.json";
import c74 from "./74.json";
import c75 from "./75.json";
import c76 from "./76.json";
import c81 from "./81.json";
import c82 from "./82.json";
import c91 from "./91.json";
import c92 from "./92.json";
import c93 from "./93.json";
import c94 from "./94.json";
import c95 from "./95.json";
import c96 from "./96.json";

export type City = { name: string; districts: string[] };

const cities: Record<string, City[]> = { "11": c11, "12": c12, "13": c13, "14": c14, "15": c15, "16": c16, "17": c17, "18": c18, "19": c19, "21": c21, "31": c31, "32": c32, "33": c33, "34": c34, "35": c35, "36": c36, "51": c51, "52": c52, "53": c53, "61": c61, "62": c62, "63": c63, "64": c64, "65": c65, "71": c71, "72": c72, "73": c73, "74": c74, "75": c75, "76": c76, "81": c81, "82": c82, "91": c91, "92": c92, "93": c93, "94": c94, "95": c95, "96": c96 };

export const PROVINCES = provinces.map((p) => p.name);

/** Kota/kabupaten (beserta kecamatannya) di sebuah provinsi; kosong bila nama provinsi tidak dikenal. */
export function citiesOf(province: string): City[] {
  const code = provinces.find((p) => p.name === province)?.code;
  return code ? (cities[code] ?? []) : [];
}
