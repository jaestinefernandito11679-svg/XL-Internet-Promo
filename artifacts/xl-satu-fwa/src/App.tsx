import { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import {
  Zap,
  Check,
  ShieldCheck,
  MessageCircle,
  Signal,
  WifiOff,
  MonitorSmartphone,
  Users,
  BadgeDollarSign,
  ChevronRight,
  ChevronDown,
  Home,
  ExternalLink,
} from "lucide-react";

import xlSatuLogo from "@assets/xl_satu_logo_nobg.png";

const queryClient = new QueryClient();

const WA_BASE = "https://wa.me/6283128613838?text=";

const waLink = (msg: string) => WA_BASE + encodeURIComponent(msg);

/* Pesan berbeda per titik kontak */
const WA_HEADER   = waLink("Halo admin XL Satu, saya mau tanya-tanya dulu soal internet FWA. Boleh dibantu ya kak? 🙏");
const WA_HERO     = waLink("Halo kak, saya baru lihat info XL Satu FWA di website. Bisa diceritain lebih lanjut soal paket dan coveragenya di area saya?");
const WA_SMART    = waLink("Halo admin, saya tertarik sama Paket FWA Smart 50 Mbps nih.\n\nPromo bayar 3 bulan gratis 1 bulan masih berlaku kan? Kalau iya, saya mau langsung daftar sekarang kak. Mohon bantuannya 🙏");
const WA_FAMILY   = waLink("Halo kak XL Satu, saya mau nanya soal Paket FWA Family 100 Mbps.\n\nApakah promonya masih ada? Bisa minta info lengkap dan cara daftarnya? Makasih kak 🙏");
const WA_BANNER   = waLink("Halo admin, saya sudah baca info di website dan siap berlangganan XL Satu FWA nih.\n\nBisa tolong dibantu proses pendaftarannya sekarang? Terima kasih kak!");
const WA_STICKY   = waLink("Halo kak, saya mau tanya info paket internet XL Satu FWA. Boleh dibantu ya? 😊");

/* ── Accordion helper ── */
function PacketCards() {
  const [openSmart, setOpenSmart] = useState(false);
  const [openFamily, setOpenFamily] = useState(false);

  return (
    <div className="grid md:grid-cols-2 gap-6">

      {/* FWA Smart 50 Mbps */}
      <div
        className="relative bg-white rounded-2xl border-2 border-[#0057b8] shadow-xl overflow-hidden"
        data-testid="card-paket-smart"
      >
        <div className="absolute top-4 right-4 bg-[#0057b8] text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest z-10">
          Terpopuler
        </div>

        {/* Always-visible header — click to toggle */}
        <button
          type="button"
          onClick={() => setOpenSmart((p) => !p)}
          className="w-full text-left bg-gradient-to-r from-[#003580] to-[#0057b8] px-6 pt-8 pb-5 text-white focus:outline-none group"
          data-testid="toggle-paket-smart"
          aria-expanded={openSmart}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-1">FWA Smart</p>
          <h3 className="text-4xl font-black">50 <span className="text-2xl font-bold">Mbps</span></h3>
          <p className="text-blue-200 text-sm mt-1">XL Satu FWA Outdoor</p>

          {/* Price summary — selalu kelihatan */}
          <div className="mt-5 flex items-end justify-between">
            <div>
              <p className="text-blue-200 text-xs mb-0.5">Total 4 bulan pertama</p>
              <p className="text-3xl font-black tracking-tight">Rp 721.500</p>
              <p className="text-blue-200 text-xs mt-0.5">≈ Rp 180.375 / bulan</p>
            </div>
            <div className="flex items-center gap-1.5 text-blue-200 text-sm font-semibold pr-1 group-hover:text-white transition-colors">
              <span>{openSmart ? "Tutup" : "Lihat Detail"}</span>
              <ChevronDown
                className="w-4 h-4 transition-transform duration-300"
                style={{ transform: openSmart ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </div>
          </div>
        </button>

        {/* Collapsible body */}
        <div
          className="overflow-hidden transition-all duration-500 ease-in-out"
          style={{ maxHeight: openSmart ? "700px" : "0px" }}
        >
          <div className="px-6 py-6 space-y-5">
            {/* Promo price breakdown */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0057b8] mb-3">
                Rincian Paket 3 Bulan (Dapat 4 Bulan)
              </p>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-blue-100">
                    <td className="py-1.5 text-slate-600">3 Bulan</td>
                    <td className="py-1.5 text-right font-semibold text-[#1a2a3a]">Rp 650.000</td>
                  </tr>
                  <tr className="border-b border-blue-100">
                    <td className="py-1.5 text-slate-600">PPN 11%</td>
                    <td className="py-1.5 text-right font-semibold text-[#1a2a3a]">Rp 71.500</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-bold text-[#1a2a3a]">Total Bayar</td>
                    <td className="py-2 text-right font-black text-[#0057b8] text-xl">Rp 721.500</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Monthly from month 5 */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
                Tagihan Mulai Bulan ke-5
              </p>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-slate-100">
                    <td className="py-1.5 text-slate-600">Bulanan</td>
                    <td className="py-1.5 text-right font-semibold">Rp 200.000</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-1.5 text-slate-600">PPN 11%</td>
                    <td className="py-1.5 text-right font-semibold">Rp 22.000</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 font-bold text-[#1a2a3a]">Total / Bulan</td>
                    <td className="py-1.5 text-right font-black text-[#1a2a3a]">Rp 222.000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Includes */}
            <ul className="space-y-2.5">
              {["Gratis Instalasi", "Gratis 3 Bulan Vidio Lite & Catchplay", "Jaringan 5G Ultra XL Satu"].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[#1a2a3a]">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-green-600" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={WA_SMART}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-paket-smart-cta"
              className="flex items-center justify-center gap-2 w-full bg-[#0057b8] hover:bg-[#003580] text-white font-bold py-4 rounded-xl text-base transition-colors duration-200 shadow-md"
            >
              <MessageCircle className="w-5 h-5" /> Daftar FWA Smart 50 Mbps
            </a>
          </div>
        </div>
      </div>

      {/* FWA Family 100 Mbps */}
      <div
        className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden"
        data-testid="card-paket-family"
      >
        {/* Always-visible header */}
        <button
          type="button"
          onClick={() => setOpenFamily((p) => !p)}
          className="w-full text-left bg-gradient-to-r from-slate-700 to-slate-800 px-6 pt-8 pb-5 text-white focus:outline-none group"
          data-testid="toggle-paket-family"
          aria-expanded={openFamily}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-1">FWA Family</p>
          <h3 className="text-4xl font-black">100 <span className="text-2xl font-bold">Mbps</span></h3>
          <p className="text-slate-300 text-sm mt-1">XL Satu FWA Outdoor</p>

          <div className="mt-5 flex items-end justify-between">
            <div>
              <p className="text-slate-300 text-xs mb-0.5">Total 4 bulan pertama</p>
              <p className="text-3xl font-black tracking-tight">Rp 876.900</p>
              <p className="text-slate-300 text-xs mt-0.5">≈ Rp 219.225 / bulan</p>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300 text-sm font-semibold pr-1 group-hover:text-white transition-colors">
              <span>{openFamily ? "Tutup" : "Lihat Detail"}</span>
              <ChevronDown
                className="w-4 h-4 transition-transform duration-300"
                style={{ transform: openFamily ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </div>
          </div>
        </button>

        {/* Collapsible body */}
        <div
          className="overflow-hidden transition-all duration-500 ease-in-out"
          style={{ maxHeight: openFamily ? "700px" : "0px" }}
        >
          <div className="px-6 py-6 space-y-5">
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
                Rincian Paket 3 Bulan (Dapat 4 Bulan)
              </p>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-slate-100">
                    <td className="py-1.5 text-slate-600">3 Bulan</td>
                    <td className="py-1.5 text-right font-semibold">Rp 790.000</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-1.5 text-slate-600">PPN 11%</td>
                    <td className="py-1.5 text-right font-semibold">Rp 86.900</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-bold text-[#1a2a3a]">Total Bayar</td>
                    <td className="py-2 text-right font-black text-slate-700 text-xl">Rp 876.900</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
                Tagihan Mulai Bulan ke-5
              </p>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-slate-100">
                    <td className="py-1.5 text-slate-600">Bulanan</td>
                    <td className="py-1.5 text-right font-semibold">Rp 210.000</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-1.5 text-slate-600">PPN 11%</td>
                    <td className="py-1.5 text-right font-semibold">Rp 23.100</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 font-bold text-[#1a2a3a]">Total / Bulan</td>
                    <td className="py-1.5 text-right font-black text-[#1a2a3a]">Rp 233.100</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ul className="space-y-2.5">
              {["Gratis Instalasi", "Gratis 3 Bulan Vidio Lite & Catchplay", "Jaringan 5G Ultra XL Satu"].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[#1a2a3a]">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-green-600" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={WA_FAMILY}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-paket-family-cta"
              className="flex items-center justify-center gap-2 w-full bg-slate-700 hover:bg-slate-800 text-white font-bold py-4 rounded-xl text-base transition-colors duration-200 shadow-md"
            >
              <MessageCircle className="w-5 h-5" /> Tanya Paket FWA Family 100 Mbps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Keunggulan Accordion ── */
const KEUNGGULAN = [
  {
    icon: <WifiOff className="w-5 h-5" />,
    title: "Tanpa Instalasi Kabel",
    desc: "Instalasi praktis dan rapi — tidak perlu bobok dinding atau tarik kabel panjang. Perangkat langsung terpasang di luar ruangan dan siap digunakan dalam hitungan jam.",
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Kecepatan hingga 100 Mbps",
    desc: "Nikmati internet cepat hingga 100 Mbps untuk semua aktivitas digital Anda: streaming film HD, download file besar, hingga backup cloud berjalan mulus.",
  },
  {
    icon: <MonitorSmartphone className="w-5 h-5" />,
    title: "Stabil untuk Streaming & WFH",
    desc: "Koneksi stabil untuk streaming 4K, gaming online, dan video conference — meeting Zoom, Google Meet, hingga MS Teams berjalan tanpa putus dan lag.",
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Cocok untuk Semua Kebutuhan",
    desc: "Ideal untuk rumah, kantor, kos-kosan, hingga UMKM dan usaha kecil. Satu perangkat bisa digunakan oleh banyak pengguna sekaligus tanpa gangguan.",
  },
  {
    icon: <BadgeDollarSign className="w-5 h-5" />,
    title: "Harga Hemat & Fleksibel",
    desc: "Paket terjangkau mulai Rp 180.375/bulan dengan opsi perpanjangan 4 bulan sekaligus. Tidak ada biaya instalasi tambahan — gratis pasang untuk pelanggan baru.",
  },
  {
    icon: <Signal className="w-5 h-5" />,
    title: "Jaringan 5G Ultra XL",
    desc: "Didukung jaringan 5G Ultra Cepat XL Satu yang luas dan terus berkembang di seluruh Indonesia. Sinyal kuat, andal, dan dirancang khusus untuk kebutuhan rumah dan bisnis.",
  },
];

function KeunggulanAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const toggle = (i: number) => setOpenIdx((prev) => (prev === i ? null : i));

  return (
    <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      {KEUNGGULAN.map(({ icon, title, desc }, i) => {
        const isOpen = openIdx === i;
        return (
          <div key={title} className="bg-white">
            <button
              type="button"
              onClick={() => toggle(i)}
              className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-slate-50 transition-colors duration-150 focus:outline-none group"
              data-testid={`toggle-keunggulan-${i}`}
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#0057b8] text-white"
                      : "bg-blue-50 text-[#0057b8] group-hover:bg-blue-100"
                  }`}
                >
                  {icon}
                </div>
                <span className={`font-bold text-base transition-colors duration-150 ${isOpen ? "text-[#0057b8]" : "text-[#1a2a3a]"}`}>
                  {title}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#0057b8]" : ""}`}
              />
            </button>

            <div
              className="overflow-hidden transition-all duration-400 ease-in-out"
              style={{ maxHeight: isOpen ? "160px" : "0px" }}
            >
              <p className="px-6 pb-5 pl-20 text-sm text-slate-500 leading-relaxed">
                {desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ── Syarat & Ketentuan Accordion ── */
const SNK_ITEMS = [
  {
    title: "Cakupan Pembayaran Awal",
    body: "Pembayaran awal sebesar <strong>Rp 721.500</strong> mencakup bulan ke-1 hingga bulan ke-4 untuk paket FWA Smart 50 Mbps.",
  },
  {
    title: "Tagihan Mulai Bulan ke-5",
    body: "Mulai bulan ke-5, tagihan kembali ke pembayaran bulanan reguler sebesar <strong>Rp 222.000/bulan</strong> (sudah termasuk PPN 11%) untuk paket 50 Mbps.",
  },
  {
    title: "Opsi Perpanjangan Paket",
    body: "Paket ini dapat diperpanjang dengan metode bayar <strong>4 bulan sekaligus</strong> untuk mendapatkan efisiensi biaya yang lebih baik dan menghindari tagihan bulanan.",
  },
  {
    title: "Ketentuan Pelanggan Baru",
    body: "Promo berlaku untuk <strong>pelanggan baru</strong> XL Satu FWA di area yang tercakup jaringan XL. Hubungi kami untuk cek ketersediaan di lokasi Anda.",
  },
];

function SNKAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const toggle = (i: number) => setOpenIdx((prev) => (prev === i ? null : i));

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="border-b border-slate-100 px-6 py-5 flex items-center gap-3 bg-slate-50">
        <ShieldCheck className="w-5 h-5 text-[#0057b8] shrink-0" />
        <h2 className="font-bold text-[#1a2a3a] text-lg">Syarat &amp; Ketentuan Promo</h2>
        <span className="ml-auto text-xs text-slate-400 font-medium">Klik untuk detail</span>
      </div>

      {/* Accordion items */}
      <div className="divide-y divide-slate-100">
        {SNK_ITEMS.map(({ title, body }, i) => {
          const isOpen = openIdx === i;
          return (
            <div key={title}>
              <button
                type="button"
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-slate-50 transition-colors duration-150 focus:outline-none"
                data-testid={`toggle-snk-${i}`}
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      isOpen
                        ? "bg-[#0057b8] text-white"
                        : "bg-blue-50 border border-blue-200 text-[#0057b8]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`font-semibold text-sm transition-colors duration-150 ${isOpen ? "text-[#0057b8]" : "text-[#1a2a3a]"}`}>
                    {title}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#0057b8]" : ""}`}
                />
              </button>

              <div
                className="overflow-hidden transition-all duration-400 ease-in-out"
                style={{ maxHeight: isOpen ? "120px" : "0px" }}
              >
                <p
                  className="px-6 pb-4 pl-[3.75rem] text-sm text-slate-500 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: body }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen w-full bg-[#f5f6f8] text-[#1a2a3a] font-sans">

      {/* ── Announcement Bar ── */}
      <div className="bg-[#0057b8] text-white text-center text-sm py-2.5 px-4 font-medium tracking-wide">
        🔥 <span className="font-bold">PROMO TERBATAS:</span> Bayar 3 Bulan, Gratis 1 Bulan — Berlaku untuk pelanggan baru
      </div>

      {/* ── Header ── */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={xlSatuLogo} alt="XL Satu" className="h-8 w-auto" data-testid="img-header-logo" />
            <span className="text-xs font-semibold text-slate-400 tracking-widest uppercase border-l border-slate-200 pl-3">FWA Internet</span>
          </div>
          <a
            href={WA_HEADER}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="header-cta-button"
            className="hidden sm:flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors duration-200"
          >
            <MessageCircle className="w-4 h-4" />
            Hubungi Kami
          </a>
        </div>
      </header>

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-[#003580] via-[#0057b8] to-[#0080ff] text-white"
        style={{ minHeight: "420px" }}
      >
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-white/5 pointer-events-none translate-y-1/2 -translate-x-1/4" />

        <div className="relative max-w-6xl mx-auto px-5 py-16 md:py-24 flex flex-col md:flex-row md:items-center gap-10">
          <div className="flex-1 space-y-6">
            <span className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest">
              <Signal className="w-3 h-3" /> 5G Ultra FWA
            </span>
            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">
              Internet Rumah<br />
              <span className="text-[#7dd3fc]">Tanpa Kabel</span>
            </h1>
            <p className="text-white/80 text-lg font-medium leading-relaxed max-w-md">
              Wifi Rumah Terbaru yang Selalu Bisa Diandalkan. Teknologi 5G FWA — tanpa instalasi kabel, langsung nyala.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#paket"
                data-testid="hero-lihat-paket-button"
                className="flex items-center gap-2 bg-white text-[#0057b8] font-bold px-6 py-3 rounded-xl text-base hover:bg-slate-100 transition-colors duration-200 shadow-lg"
              >
                Lihat Paket <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href={WA_HERO}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-whatsapp-button"
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-6 py-3 rounded-xl text-base transition-colors duration-200 shadow-lg"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp
              </a>
            </div>
          </div>

          {/* Stats block */}
          <div className="grid grid-cols-2 gap-4 md:w-72 shrink-0">
            {[
              { value: "50 Mbps", label: "Kecepatan FWA Smart" },
              { value: "100 Mbps", label: "Kecepatan FWA Family" },
              { value: "Rp 180rb", label: "Mulai per bulan" },
              { value: "Ultra 5G", label: "Jaringan XL Satu" },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="bg-white/10 border border-white/20 rounded-2xl p-4 text-center backdrop-blur-sm"
              >
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="text-xs text-white/70 mt-1 font-medium leading-tight">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quick Features Bar ── */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <WifiOff className="w-5 h-5" />, label: "Tanpa Kabel", sub: "Instalasi praktis & rapi" },
            { icon: <Zap className="w-5 h-5" />, label: "Kecepatan Stabil", sub: "Jaringan 5G Ultra Cepat" },
            { icon: <Home className="w-5 h-5" />, label: "Cocok untuk Rumah", sub: "& Rumah, Kos, Usaha" },
            { icon: <MonitorSmartphone className="w-5 h-5" />, label: "Instalasi Mudah", sub: "Cepat & tanpa ribet" },
          ].map(({ icon, label, sub }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0057b8] flex items-center justify-center shrink-0">
                {icon}
              </div>
              <div>
                <p className="font-bold text-sm text-[#1a2a3a]">{label}</p>
                <p className="text-xs text-slate-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Paket Section ── */}
      <section id="paket" className="max-w-6xl mx-auto px-5 py-16 space-y-10">
        <div className="text-center space-y-3">
          <span className="inline-block bg-blue-100 text-[#0057b8] text-xs font-bold uppercase tracking-widest rounded-full px-3 py-1">
            Paket Promo
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#1a2a3a]">Pilih Paket XL Satu FWA</h2>
          <p className="text-slate-500 text-base max-w-lg mx-auto">
            Paket bundling spesial — <strong className="text-[#0057b8]">Bayar 3 Bulan, Dapat 4 Bulan.</strong> Gratis 1 bulan internet untuk Anda.
          </p>
        </div>

        <PacketCards />
      </section>

      {/* ── Keunggulan ── */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-5 space-y-8">
          <div className="text-center space-y-3">
            <span className="inline-block bg-blue-100 text-[#0057b8] text-xs font-bold uppercase tracking-widest rounded-full px-3 py-1">
              Keunggulan
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#1a2a3a]">Keuntungan XL Satu FWA 5G</h2>
            <p className="text-slate-500 max-w-lg mx-auto text-base">
              Klik setiap poin untuk melihat penjelasan lengkapnya.
            </p>
          </div>
          <KeunggulanAccordion />
        </div>
      </section>

      {/* ── Syarat & Ketentuan ── */}
      <section className="max-w-6xl mx-auto px-5 py-14">
        <SNKAccordion />
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-gradient-to-r from-[#003580] via-[#0057b8] to-[#0080ff] py-14 px-5">
        <div className="max-w-2xl mx-auto text-center space-y-6 text-white">
          <h2 className="text-3xl md:text-4xl font-black leading-tight">
            Siap Berlangganan<br /> XL Satu FWA?
          </h2>
          <p className="text-white/80 text-base">
            Hubungi Account Executive resmi kami sekarang dan dapatkan konsultasi gratis serta proses pendaftaran yang cepat.
          </p>
          <a
            href={WA_BANNER}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-cta-banner"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-black px-8 py-4 rounded-2xl text-lg shadow-xl shadow-black/20 transition-all duration-200 hover:-translate-y-0.5"
          >
            <MessageCircle className="w-6 h-6" />
            Saya Siap Berlangganan Sekarang
          </a>
          <p className="text-white/60 text-xs">
            Chat langsung ke nomor: <span className="font-mono font-bold text-white/80">083128613838</span>
          </p>
        </div>
      </section>

      {/* ── Trust & Footer ── */}
      <footer className="bg-[#1a2a3a] text-white">
        <div className="max-w-6xl mx-auto px-5 py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src={xlSatuLogo} alt="XL Satu" className="h-7 w-auto brightness-0 invert" data-testid="img-footer-logo" />
              <span className="text-xs font-semibold text-slate-400 tracking-widest uppercase border-l border-white/20 pl-3">FWA Internet</span>
            </div>

            <div className="flex items-center gap-2 bg-white/10 border border-white/10 rounded-xl px-4 py-3">
              <ShieldCheck className="w-5 h-5 text-blue-300 shrink-0" />
              <p className="text-sm text-slate-300">
                Website ini dikelola oleh <strong className="text-white">Account Executive resmi XL Satu</strong>
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-slate-500">© 2025 XL Satu FWA. Hak Cipta Dilindungi.</p>
              <p className="text-xs text-slate-500">Produk resmi PT XL Axiata Tbk</p>
            </div>
            <div className="flex items-center justify-center">
              <a
                href="https://www.xlsmart.co.id/id"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-xlsmart-website"
                className="inline-flex items-center gap-2 text-blue-300 hover:text-white text-sm font-medium transition-colors duration-200 border-b border-blue-300/30 hover:border-white/50 pb-0.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Informasi lebih lanjut tentang XL: www.xlsmart.co.id
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Sticky WhatsApp Button (Mobile) ── */}
      <div className="fixed bottom-0 left-0 right-0 sm:hidden z-50 p-4 bg-white/95 backdrop-blur border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <a
          href={WA_STICKY}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="button-sticky-whatsapp"
          className="flex items-center justify-center gap-2.5 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-black py-4 rounded-xl text-base shadow-lg transition-colors duration-200"
        >
          <MessageCircle className="w-5 h-5" />
          Chat Admin XL Satu
        </a>
      </div>

      {/* Spacer for mobile sticky bar */}
      <div className="h-20 sm:hidden" />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
