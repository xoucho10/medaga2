"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function ProgramsPage() {
  const programs = [
    {
      badge: "Baby 3y",
      title: "Baby Class",
      age: "3 Years - Toilet Training Help",
      category: "Nursery",
      day: "270k",
      boarding: "540k",
      dayFull: "270,000",
      boardingFull: "540,000",
      color: "border-t-[#ffb400]",
      accent: "bg-[#ffb400]",
      accentText: "text-[#ffb400]",
      img: "/programs/baby.jpg",
      points: ["Play-based phonics & numbers", "Toilet training - we help patiently", "Social skills, sharing, manners", "Colorful building, kid-size toilets", "Play Area: merry-go-round, swings, sand pit", "Hand washing, supervised always"],
    },
    {
      badge: "Middle 4y",
      title: "Middle Class",
      age: "4 Years",
      category: "Nursery",
      day: "270k",
      boarding: "540k",
      dayFull: "270,000",
      boardingFull: "540,000",
      color: "border-t-[#f55a3c]",
      accent: "bg-[#f55a3c]",
      accentText: "text-[#f55a3c]",
      img: "/programs/middle.jpg",
      points: ["Early reading & writing", "Counting, art, music, dance", "Moral stories, God-fearing", "Social skills & confidence", "Nursery Section separate gate", "Merry-go-round & slide play"],
    },
    {
      badge: "Top 5y",
      title: "Top Class",
      age: "5 Years - Graduation",
      category: "Nursery",
      day: "270k",
      boarding: "540k",
      dayFull: "270,000",
      boardingFull: "540,000",
      color: "border-t-[#8cc63f]",
      accent: "bg-[#8cc63f]",
      accentText: "text-[#8cc63f]",
      img: "/programs/top.jpg",
      points: ["Reading fluency & writing", "P1 preparation program", "Graduation Day celebration", "Numbers & early science", "MDD - Music Dance Drama", "Fashion Show confidence building"],
    },
    {
      badge: "P1-P3",
      title: "Lower Primary",
      age: "6-8 Years - Foundation",
      category: "Primary",
      day: "290k",
      boarding: "560k",
      dayFull: "290,000",
      boardingFull: "560,000",
      color: "border-t-[#5d50c6]",
      accent: "bg-[#5d50c6]",
      accentText: "text-[#5d50c6]",
      img: "/programs/p1-p3.jpg",
      points: ["UNEB competence-based curriculum", "English, Math, Science, SST, RE", "Reading, writing & number fluency", "Smart Pupils maroon sweater green skirt", "Computer & Agriculture lessons", "Basketball court brick paving inter-house"],
    },
    {
      badge: "P4-P6",
      title: "Upper Primary",
      age: "9-11 Years - UNEB",
      category: "Primary",
      day: "310k",
      boarding: "580k",
      dayFull: "310,000",
      boardingFull: "580,000",
      color: "border-t-[#00a8cc]",
      accent: "bg-[#00a8cc]",
      accentText: "text-[#00a8cc]",
      img: "/programs/p4-p6.jpg",
      points: ["UNEB competence-based curriculum", "English, Math, Science, SST, RE", "Computer & Agriculture lessons", "Smart Pupils maroon sweater green skirt", "Basketball court brick paving inter-house", "We embrace Islam as well - hijab allowed, halal meals"],
    },
    {
      badge: "P7",
      title: "P7 - PLE Class",
      age: "12-13 Years - PLE",
      category: "Primary",
      day: "350k",
      boarding: "630k",
      dayFull: "350,000",
      boardingFull: "630,000",
      color: "border-t-[#e91e63]",
      accent: "bg-[#e91e63]",
      accentText: "text-[#e91e63]",
      highlight: true,
      img: "/programs/primary.jpg",
      points: ["PLE special preparation - NEXT YEAR", "UNEB competence-based curriculum", "English, Math, Science, SST, RE", "Computer & Agriculture lessons", "Smart Pupils maroon sweater green skirt", "Basketball court brick paving inter-house", "We embrace Islam as well - hijab allowed, halal meals"],
    },
  ];

  const [scrollY, setScrollY] = useState(0);
  const [filter, setFilter] = useState("All");
  const [feeView, setFeeView] = useState<"both" | "day" | "boarding">("both");
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = programs.filter((p) => filter === "All" || p.category === filter);

  return (
    <main className="bg-[#fcfcfc] overflow-x-hidden">
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulseGlow { 0%,100%{box-shadow:0 0 0 0 rgba(255,180,0,.35)} 50%{box-shadow:0 0 0 8px rgba(255,180,0,0)} }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-fadeUp { animation: fadeUp 0.7s ease-out both; }
        .animate-glow { animation: pulseGlow 2.5s infinite; }
      `}</style>

      {/* HERO */}
      <section className="relative h-[360px] md:h-[470px] bg-gray-100 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg_2.jpg')] bg-cover bg-center transition-transform duration-[2000ms]" style={{ transform: `scale(${1 + scrollY * 0.0002})` }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#5d50c6]/20 to-black/70"></div>
        <div className="relative text-center text-white px-4 z-10 animate-fadeUp">
          <p className="text-[10px] md:text-[11px] font-medium tracking-[0.2em] bg-white/20 backdrop-blur inline-block px-4 py-2 rounded-full">HOME › PROGRAMS</p>
          <h1 className="text-[36px] md:text-[52px] font-extrabold mt-4 leading-[0.9]">Baby Class to P7</h1>
          <p className="text-[11px] md:text-[13px] mt-3 opacity-90 max-w-xl mx-auto bg-black/20 backdrop-blur px-4 py-2 rounded-full">Nursery colorful buildings blue/green/yellow/red + Primary maroon sweater green skirt • Kigulu Iganga • Day & Boarding</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <div className="bg-white text-black rounded-2xl px-5 py-3 text-left shadow-xl">
              <p className="text-[9px] font-bold tracking-widest text-gray-500">DAY SCHOLAR / TERM</p>
              <p className="text-[20px] md:text-[22px] font-extrabold leading-none mt-1">UGX 270,000 <span className="text-[12px] font-medium text-gray-500">— 350,000</span></p>
            </div>
            <div className="bg-[#ffb400] text-black rounded-2xl px-5 py-3 text-left shadow-xl animate-glow">
              <p className="text-[9px] font-bold tracking-widest">BOARDING / TERM</p>
              <p className="text-[20px] md:text-[22px] font-extrabold leading-none mt-1">UGX 540,000 <span className="text-[12px] font-medium">— 630,000</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* STICKY CONTROLS */}
      <section className="bg-white border-b sticky top-0 z-30 backdrop-blur bg-white/95">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
            <div className="flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
              <span className="bg-[#f9fafb] border px-4 py-2 rounded-full">📍 Kigulu, Iganga - 3k Boda Town</span>
              <span className="bg-[#f9fafb] border px-4 py-2 rounded-full">🚌 Van 100k-130k with Matron</span>
              <span className="bg-[#f9fafb] border px-4 py-2 rounded-full">👕 Uniform Nursery 130k • Primary 150k</span>
              <span className="bg-[#5d50c6] text-white px-4 py-2 rounded-full">🎓 Admission FREE 2026</span>
              <span className="bg-[#ffb400] text-black px-4 py-2 rounded-full">☪️ Islam Embraced - Halal Meals</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex bg-gray-100 rounded-full p-1 text-[11px] font-bold">
                {["All", "Nursery", "Primary"].map((f) => (
                  <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full transition-all ${filter === f ? "bg-[#111827] text-white shadow" : "text-gray-600 hover:text-black"}`}>{f}</button>
                ))}
              </div>
              <div className="flex bg-[#fff7e0] border border-[#ffb400]/40 rounded-full p-1 text-[11px] font-bold">
                {[
                  { id: "both", label: "Show Both" },
                  { id: "day", label: "Day Only" },
                  { id: "boarding", label: "Boarding Only" },
                ].map((v: any) => (
                  <button key={v.id} onClick={() => setFeeView(v.id)} className={`px-4 py-2 rounded-full transition-all ${feeView === v.id ? "bg-[#ffb400] text-black shadow" : "text-gray-600"}`}>{v.label}</button>
                ))}
              </div>
            </div>
          </div>

          {/* DESKTOP PRICE TABLE */}
          <div className="mt-4 overflow-x-auto rounded-2xl border bg-white hidden md:block">
            <table className="w-full text-[12px]">
              <thead className="bg-[#111827] text-white"><tr><th className="p-4 text-left font-bold">Program</th><th className="p-4 text-center font-bold">Day Scholar / Term</th><th className="p-4 text-center font-bold">Boarding / Term</th><th className="p-4 text-left font-bold">Uniform</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                {programs.map((p: any) => (
                  <tr key={p.title} className="hover:bg-[#fffbeb] cursor-pointer transition-colors" onClick={() => setFilter(p.category)}>
                    <td className="p-4 font-bold flex items-center gap-2"><span className={`w-3 h-3 rounded-full ${p.accent}`}></span>{p.title} - {p.age}</td>
                    <td className={`p-4 text-center font-extrabold text-[14px] ${feeView === "boarding" ? "opacity-30" : "text-[#5d50c6]"}`}>UGX {p.dayFull}</td>
                    <td className={`p-4 text-center font-extrabold text-[14px] ${feeView === "day" ? "opacity-30" : ""}`}>UGX {p.boardingFull}</td>
                    <td className="p-4 font-medium">{p.category === "Nursery" ? "UGX 130,000" : "UGX 150,000"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="bg-[#fcfcfc] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-[30px] md:text-[40px] font-bold">
              <span className="text-[#5d50c6]">Our</span> <span className="text-[#b88a2b]">Programs</span>
            </h2>
            <p className="text-gray-500 text-[12px] md:text-[13px] mt-2">Baby to P7 - Play to UNEB excellence in Kigulu • Tap a card to expand • {filtered.length} programs showing</p>
          </div>

          <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filtered.map((p: any, i: number) => {
              const isOpen = expanded === p.title;
              const visiblePoints = isOpen ? p.points : p.points.slice(0, 3);
              return (
              <div key={p.title} onClick={() => setExpanded(isOpen ? null : p.title)} className={`cursor-pointer group bg-white rounded-[24px] shadow-sm border border-gray-100 border-t-4 ${p.color} overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fadeUp ${p.highlight ? "ring-2 ring-[#ffb400]/50" : ""}`} style={{animationDelay:`${i*0.1}s`}}>
                <div className="relative h-[180px] md:h-[190px] bg-[#f9fafb] border-b overflow-hidden">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[800ms] group-hover:scale-110" style={{backgroundImage:`url('${p.img}')`}}></div>
                  <div className="absolute inset-0 flex items-center justify-center bg-[#f9fafb] group-hover:opacity-0 transition-opacity duration-500">
                    <span className="text-[11px] font-medium text-gray-400">{p.title}</span>
                  </div>
                  <div className={`absolute top-0 left-0 right-0 h-1 ${p.accent}`}></div>
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-white/95 backdrop-blur text-[10px] font-bold text-[#5d50c6] px-3 py-1.5 rounded-full shadow">{p.badge}</span>
                  </div>
                  {p.highlight && <span className="absolute top-3 right-3 bg-[#ffb400] text-black text-[10px] font-extrabold px-3 py-1.5 rounded-full animate-glow">★ POPULAR - PLE</span>}
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="font-bold text-[19px] md:text-[21px] text-[#111827] group-hover:text-[#5d50c6] transition-colors">{p.title}</h3>
                  <p className="text-[11px] font-medium text-gray-500 mt-1">{p.age} • {p.category}</p>

                  <ul className="mt-4 space-y-2 min-h-[66px]">
                    {visiblePoints.map((pt: string) => (
                      <li key={pt} className="flex gap-2 text-[12px] text-gray-600 leading-[1.5]"><span className="text-[#b88a2b] font-bold">•</span>{pt}</li>
                    ))}
                  </ul>
                  <button className="mt-1 text-[11px] font-bold text-[#5d50c6]">{isOpen ? "Show less ▲" : `+ Show all ${p.points.length} points ▼`}</button>

                  {/* BIG PRICE BOXES */}
                  <div className={`mt-4 grid gap-3 ${feeView === "both" ? "grid-cols-2" : "grid-cols-1"}`}>
                    {(feeView === "both" || feeView === "day") && (
                      <div className={`rounded-2xl p-4 border-2 transition-all ${feeView === "day" ? "border-[#5d50c6] bg-[#f0f0ff] scale-[1.02] shadow-lg" : "border-gray-100 bg-[#fcfcfc] group-hover:border-[#5d50c6]/30"}`}>
                        <p className="text-[10px] font-extrabold tracking-widest text-[#5d50c6]">☀️ DAY SCHOLAR</p>
                        <p className="text-[20px] md:text-[22px] font-extrabold text-[#111827] leading-none mt-2">UGX {p.dayFull}</p>
                        <p className="text-[11px] text-gray-500 font-medium mt-1.5">per term</p>
                      </div>
                    )}
                    {(feeView === "both" || feeView === "boarding") && (
                      <div className={`rounded-2xl p-4 border-2 transition-all ${feeView === "boarding" ? "border-[#ffb400] bg-[#fffbeb] scale-[1.02] shadow-lg" : "border-gray-100 bg-[#111827] text-white group-hover:border-[#ffb400]"}`}>
                        <p className="text-[10px] font-extrabold tracking-widest text-[#ffb400]">🏠 BOARDING</p>
                        <p className="text-[20px] md:text-[22px] font-extrabold leading-none mt-2">UGX {p.boardingFull}</p>
                        <p className="text-[11px] opacity-70 font-medium mt-1.5">per term</p>
                      </div>
                    )}
                  </div>

                  {/* BIG FEE BANNER + CTA */}
                  <div className="mt-4 flex flex-col gap-3">
                    <div className="bg-[#111827] text-white rounded-2xl px-5 py-4 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold tracking-widest text-[#ffb400]">FEES / TERM</p>
                        <p className="text-[13px] md:text-[14px] font-extrabold mt-1">Day UGX {p.dayFull} • Boarding UGX {p.boardingFull}</p>
                      </div>
                      <span className="text-[20px]">→</span>
                    </div>
                    <Link href="/apply" onClick={(e) => e.stopPropagation()} className="bg-[#ffb400] hover:bg-[#ffaa00] hover:scale-[1.03] active:scale-95 text-black text-[14px] font-extrabold px-5 py-3.5 rounded-2xl text-center transition-all shadow-lg">Apply FREE 2026 →</Link>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MID BANNER */}
      <section className="relative w-full h-[280px] md:h-[400px] overflow-hidden group">
        <div className="absolute inset-0 bg-[url('/bg_programs_mid.jpg')] bg-cover bg-center transition-transform duration-[1500ms] group-hover:scale-105"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-[#5d50c6]/30 to-black/50"></div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="text-white max-w-xl">
            <p className="text-[11px] tracking-[0.2em] text-[#ffb400] font-bold">PLAY TO PLE EXCELLENCE</p>
            <h2 className="text-[24px] md:text-[36px] font-bold leading-[1.1] mt-3">From Merry-Go-Round<br/>to PLE Success</h2>
            <p className="text-[12px] md:text-[13px] mt-3 opacity-80 leading-[1.6]">Baby 3y toilet training help → Middle 4y early reading → Top 5y graduation → P1-P3 • P4-P6 • P7 UNEB competence with computer & agriculture, basketball brick court, fashion show grey vests red bow ties.</p>
          </div>
          <div className="shrink-0 flex flex-col gap-3 w-full md:w-auto">
            <div className="bg-white/95 backdrop-blur rounded-2xl px-5 py-4 text-left">
              <p className="text-[10px] font-bold text-[#5d50c6]">NURSERY • DAY SCHOLAR / BOARDING</p>
              <p className="text-[14px] text-[#111827] font-extrabold mt-1">UGX 270,000 / UGX 540,000</p>
              <p className="text-[11px] text-gray-500">Colorful blocks • Play area • Kid toilets</p>
            </div>
            <div className="bg-[#ffb400] rounded-2xl px-5 py-4 text-left">
              <p className="text-[10px] font-bold text-black">PRIMARY • P7 SPECIAL</p>
              <p className="text-[14px] text-black font-extrabold mt-1">Day UGX 350,000 • Boarding UGX 630,000</p>
              <p className="text-[11px] text-black/70">UNEB • Islam embraced</p>
            </div>
          </div>
        </div>
      </section>

      {/* P1-P7 DETAIL */}
      <section className="bg-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="group bg-white p-2 rounded-[20px] shadow-lg border border-gray-100 md:rotate-1 hover:rotate-0 transition-transform duration-500 order-2 md:order-1">
            <div className="relative bg-gray-100 h-[300px] md:h-[380px] rounded-[14px] overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[800ms] group-hover:scale-105" style={{backgroundImage:"url('/primary-life.jpg')"}}></div>
              <div className="absolute inset-0 flex items-center justify-center bg-[#f9fafb] group-hover:opacity-0 transition-opacity">
                <span className="text-[11px] text-gray-400 text-center px-6">Primary maroon sweater, basketball brick court, fashion show grey vests red bow ties</span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex gap-2">
                <span className="bg-[#5d50c6] text-white text-[10px] font-bold px-3 py-1.5 rounded-full">MAROON SWEATER</span>
                <span className="bg-[#ffb400] text-black text-[10px] font-bold px-3 py-1.5 rounded-full">GREEN SKIRT</span>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-[26px] md:text-[36px] font-bold leading-[0.95]">
              <span className="text-[#5d50c6]">P1-P7 UNEB</span><br/><span className="text-[#b88a2b]">Day & Boarding</span>
            </h2>
            <p className="text-[12px] md:text-[13px] text-gray-600 mt-4 leading-[1.7]">
              UNEB competence-based curriculum - English, Math, Science, SST, RE, Computer & Agriculture.
              Smart pupils in maroon sweater, green skirts/shorts. Basketball court brick paving for inter-house sports.
            </p>
            {/* 3 BIG PRICE BOXES */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl border-2 border-gray-100 p-4 hover:border-[#5d50c6] hover:scale-[1.03] transition-all"><p className="text-[10px] font-extrabold text-[#5d50c6]">P1-P3</p><p className="text-[15px] font-extrabold mt-1">Day 290,000</p><p className="text-[15px] font-extrabold">Boarding 560,000</p></div>
              <div className="rounded-2xl border-2 border-gray-100 p-4 hover:border-[#5d50c6] hover:scale-[1.03] transition-all"><p className="text-[10px] font-extrabold text-[#5d50c6]">P4-P6</p><p className="text-[15px] font-extrabold mt-1">Day 310,000</p><p className="text-[15px] font-extrabold">Boarding 580,000</p></div>
              <div className="rounded-2xl border-2 border-[#ffb400] bg-[#fffbeb] p-4 hover:scale-[1.03] transition-all"><p className="text-[10px] font-extrabold text-[#b88a2b]">P7 • PLE ★</p><p className="text-[15px] font-extrabold mt-1">Day 350,000</p><p className="text-[15px] font-extrabold">Boarding 630,000</p></div>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
              <div className="group bg-[#fcfcfc] border border-gray-100 rounded-xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
                <p className="font-bold text-[#111827]">☪️ Islam Embraced</p><p className="text-gray-500 mt-1 leading-[1.5]">Hijab white top green skirt allowed, halal meals on request</p>
              </div>
              <div className="group bg-[#fcfcfc] border border-gray-100 rounded-xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
                <p className="font-bold text-[#111827]">🍲 Boarding Meals</p><p className="text-gray-500 mt-1 leading-[1.5]">Porridge break, posho beans veg meat twice, matron care</p>
              </div>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/fees" className="inline-flex justify-center bg-[#111827] hover:bg-black text-white px-6 py-3.5 rounded-full font-bold text-[12px] transition-all hover:scale-105">View Full Fees</Link>
              <Link href="/apply" className="inline-flex justify-center bg-[#5d50c6] hover:bg-[#4a3fb8] text-white px-6 py-3.5 rounded-full font-bold text-[12px] transition-all hover:scale-105">Apply FREE 2026</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg_manners.jpg')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-[#111827]/85"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-14 grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          <div>
            <p className="font-bold text-[11px] tracking-widest text-[#ffb400]">INCLUSIVE EDUCATION</p>
            <p className="text-[12px] mt-3 opacity-80 leading-6">We embrace Islam as well - hijab allowed, halal meals for boarders on request, Muslim teachers, Ramadan respect. Christian & Muslim together in Kigulu, Iganga.</p>
          </div>
          <div>
            <p className="font-bold text-[11px] tracking-widest text-[#ffb400]">BOARDING LIFE</p>
            <p className="text-[12px] mt-3 opacity-80 leading-6">Casual wear evening, prep supervised, balanced diet posho beans veg meat twice, porridge break, hand washing, matron care. Safe Kigulu compound.</p>
          </div>
          <div>
            <p className="font-bold text-[11px] tracking-widest text-[#ffb400]">NEXT STEP</p>
            <p className="text-[12px] mt-3 opacity-80 leading-[1.6]">Uniform: Nursery UGX 130,000 • Primary UGX 150,000<br/>3 sets + sweater + pair of stockings. Day & Boarding with casual wear.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/fees" className="bg-white text-black px-5 py-2.5 rounded-full text-[11px] font-bold hover:scale-105 transition-transform">View Fees</Link>
              <Link href="/apply" className="bg-[#5d50c6] text-white px-5 py-2.5 rounded-full text-[11px] font-bold hover:scale-105 transition-transform">Apply FREE</Link>
            </div>
            <p className="text-[10px] mt-3 opacity-50">📞 MTN 0782198528 • 3k Boda Iganga Town • Van 100k-130k</p>
          </div>
        </div>
      </section>
    </main>
  );
}