"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function ClassesPage() {
  const classes = [
    {
      badge: "BABY 3Y",
      title: "Baby Class",
      age: "3 Years",
      time: "8:00am - 12:30pm",
      category: "Nursery",
      day: "270k",
      boarding: "540k",
      dayFull: "270,000",
      boardingFull: "540,000",
      color: "border-t-[#E53935]",
      accent: "bg-[#E53935]",
      accentText: "text-[#E53935]",
      emoji: "🧸",
      focus: "Play-based phonics & numbers, toilet training - we help patiently, social skills sharing manners, God-fearing stories",
      curriculum: ["Phonics A-Z", "Numbers 1-20", "Colors & Shapes", "Sharing & Manners", "Hand washing", "Drawing"],
      uniform: "Nursery full set 170,000/= once (Cash) - 3 sets + sweater + pair of stockings",
      facility: "Colorful building blue/green/yellow/red, kid-size toilets, merry-go-round swings slide sand pit, separate gate",
      care: "Hand washing supervised always, matron care, porridge break, safe Kigulu compound",
    },
    {
      badge: "MIDDLE 4Y",
      title: "Middle Class",
      age: "4 Years",
      time: "8:00am - 3:00pm",
      category: "Nursery",
      day: "270k",
      boarding: "540k",
      dayFull: "270,000",
      boardingFull: "540,000",
      color: "border-t-[#E53935]",
      accent: "bg-[#E53935]",
      accentText: "text-[#E53935]",
      emoji: "📚",
      focus: "Early reading & writing, counting art music dance, moral stories God-fearing, confidence",
      curriculum: ["Reading 3-letter words", "Writing patterns", "Counting 1-50", "Art & Music", "Moral stories", "MDD intro"],
      uniform: "Nursery full set 170,000/= once (Cash) - 3 sets + sweater + pair of stockings - smart, clean, daily check",
      facility: "Nursery Section separate gate, merry-go-round & slide play, reading corner, charts",
      care: "Social skills & confidence building, supervised play, matron",
    },
    {
      badge: "TOP 5Y",
      title: "Top Class",
      age: "5 Years",
      time: "8:00am - 3:30pm",
      category: "Nursery",
      day: "270k",
      boarding: "540k",
      dayFull: "270,000",
      boardingFull: "540,000",
      color: "border-t-[#2AB7CA]",
      accent: "bg-[#2AB7CA]",
      accentText: "text-[#2AB7CA]",
      emoji: "🎓",
      focus: "Reading fluency & writing, P1 preparation program, numbers early science, confidence building",
      curriculum: ["Fluent reading", "Sentence writing", "Numbers 1-100", "Addition/Subtraction", "Early Science", "Graduation"],
      uniform: "Nursery full set 170,000/= once (Cash) - 3 sets + sweater + pair of stockings + graduation gown - grey vests red bow ties for fashion show",
      facility: "Graduation Day celebration stage, MDD Music Dance Drama, fashion show confidence, primary readiness",
      care: "P1 readiness assessment, parent meeting, interview prep",
    },
    {
      badge: "P1-P3",
      title: "Primary P1-P3",
      age: "6-8 Years",
      time: "7:30am - 4:00pm",
      category: "Primary",
      day: "290k",
      boarding: "560k",
      dayFull: "290,000",
      boardingFull: "560,000",
      color: "border-t-[#1A8FA0]",
      accent: "bg-[#1A8FA0]",
      accentText: "text-[#1A8FA0]",
      emoji: "✏️",
      focus: "UNEB competence curriculum - English Math Science SST RE, computer & agriculture intro, smart pupils",
      curriculum: ["English Grammar", "Math (UNEB)", "Science", "SST", "RE (CRE/IRE)", "Computer", "Agriculture", "MDD"],
      uniform: "Primary full set 180,000/= once (Cash) - 3 sets + sweater + pair of stockings - maroon sweater green skirt/shorts",
      facility: "Primary classrooms, library, basketball brick paving court, hand washing, safe compound",
      care: "Supervised prep, porridge break posho beans, Islam embraced hijab allowed white top green skirt, halal meals",
    },
    {
      badge: "P4-P6",
      title: "Primary P4-P6",
      age: "9-11 Years",
      time: "7:30am - 5:00pm",
      category: "Primary",
      day: "320k",
      boarding: "580k",
      dayFull: "320,000",
      boardingFull: "580,000",
      color: "border-t-[#2AB7CA]",
      accent: "bg-[#2AB7CA]",
      accentText: "text-[#2AB7CA]",
      emoji: "📖",
      focus: "UNEB deeper - Math Science SST English, agriculture practical, computer lessons, career awareness",
      curriculum: ["English Comprehension", "Math", "Integrated Science", "SST with Agriculture", "Computer Practical", "Farming plot"],
      uniform: "Primary full set 180,000/= once (Cash) - 3 sets + sweater + pair of stockings - smart pupils, casual wear evening for boarders",
      facility: "Library, basketball court brick paving, MDD stage traditional wear, agriculture plot",
      care: "Boarding - casual wear evening, prep supervised, balanced diet posho beans veg meat twice, matron care",
    },
    {
      badge: "P7 PLE",
      title: "Primary P7",
      age: "12-13 Years",
      time: "6:30am - 9:00pm",
      category: "Primary",
      day: "350k",
      boarding: "630k",
      dayFull: "350,000",
      boardingFull: "630,000",
      color: "border-t-[#E53935]",
      accent: "bg-[#E53935]",
      accentText: "text-[#E53935]",
      emoji: "🏆",
      highlight: true,
      focus: "PLE intensive - past papers UNEB competence, special coaching, career guidance, discipline",
      curriculum: ["PLE Past Papers", "UNEB Mock Exams", "Special Coaching", "Career Guidance", "Interview Skills", "Fashion Show & MDD"],
      uniform: "Primary full set 180,000/= once (Cash) - 3 sets + sweater + pair of stockings + P7 badge - maroon sweater special candidate",
      facility: "PLE special classes, basketball court break, MDD traditional wear, fashion show ministers, safe prep late",
      care: "We embrace Islam as well - hijab allowed halal meals, special meals for candidates, matron care, Islam teachers",
    },
  ];

  const heroImages = ["/class1.JPG", "/class2.JPG", "/class3.JPG", "/class4.JPG"];

  const [scrollY, setScrollY] = useState(0);
  const [heroCurrent, setHeroCurrent] = useState(0);
  const [filter, setFilter] = useState("All");
  const [feeView, setFeeView] = useState<"both" | "day" | "boarding">("both");
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // PRELOAD HERO IMAGES - fixes blank first paint
  useEffect(() => {
    heroImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // HERO ROTATION - every 4 sec
  useEffect(() => {
    const heroId = setInterval(() => setHeroCurrent((prev) => (prev + 1) % heroImages.length), 4000);
    return () => clearInterval(heroId);
  }, [heroImages.length]);

  const filtered = classes.filter((c) => filter === "All" || c.category === filter);

  return (
    <main className="bg-white overflow-x-hidden">
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulseGlow { 0%,100%{box-shadow:0 0 0 0 rgba(229,57,53,.35)} 50%{box-shadow:0 0 0 8px rgba(229,57,53,0)} }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-fadeUp { animation: fadeUp 0.7s ease-out both; }
        .animate-glow { animation: pulseGlow 2.5s infinite; }
      `}</style>

      {/* HERO */}
      <section className="relative h-[360px] md:h-[460px] flex items-center justify-center overflow-hidden">
        {/* BASE LAYER - class1.JPG always visible instantly, prevents blank */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('/class1.JPG')`, transform: `scale(${1 + scrollY * 0.0002})` }}></div>
        <div className="absolute inset-0 transition-transform duration-[2000ms]" style={{ transform: `scale(${1 + scrollY * 0.0002})` }}>
          {heroImages.map((src, i) => (
            <div
              key={src}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1000ms] ${i === heroCurrent ? "opacity-100" : "opacity-0"}`}
              style={{ backgroundImage: `url('${src}')` }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#2AB7CA]/20 to-black/70"></div>
        <div className="relative text-center text-white px-4 z-10 animate-fadeUp">
          <p className="text-[10px] md:text-[11px] font-medium tracking-[0.2em] bg-white/20 backdrop-blur inline-block px-4 py-2 rounded-full">CLASSES & FEES - BABY TO P7</p>
          <h1 className="text-[34px] md:text-[56px] font-extrabold mt-4 leading-[0.9]">Baby Class to P7</h1>
          <p className="text-[11px] md:text-[13px] mt-3 opacity-90 max-w-2xl mx-auto bg-black/20 backdrop-blur px-4 py-2 rounded-full">Day & Boarding - Fees included - Kigulu Iganga - FREE Admission 2027 - Van 130k-150k</p>
          {/* BIG PRICE STRIP */}
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <div className="bg-white text-black rounded-2xl px-5 py-3 text-left shadow-xl">
              <p className="text-[9px] font-bold tracking-widest text-gray-500">DAY SCHOLAR / TERM</p>
              <p className="text-[20px] md:text-[22px] font-extrabold leading-none mt-1">UGX 270,000 <span className="text-[12px] font-medium text-gray-500">— 350,000</span></p>
            </div>
            <div className="bg-[#E53935] text-white rounded-2xl px-5 py-3 text-left shadow-xl animate-glow">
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
              <span className="bg-[#2AB7CA] text-white px-4 py-2 rounded-full">🎓 Admission FREE 2027</span>
              <span className="bg-[#EAF7F9] border border-[#2AB7CA]/20 px-4 py-2 rounded-full">👕 Uniform Nursery 170k • Primary 180k</span>
              <span className="bg-[#EAF7F9] border border-[#2AB7CA]/20 px-4 py-2 rounded-full">🚌 Van 130k-150k with Matron</span>
              <span className="bg-[#E53935] text-white px-4 py-2 rounded-full">📍 3k Boda Iganga Town</span>
            </div>

            {/* FILTER + FEE TOGGLE */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex bg-gray-100 rounded-full p-1 text-[11px] font-bold">
                {["All", "Nursery", "Primary"].map((f) => (
                  <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full transition-all ${filter === f ? "bg-[#111827] text-white shadow" : "text-gray-600 hover:text-black"}`}>{f}</button>
                ))}
              </div>
              <div className="flex bg-[#FDECEC] border border-[#E53935]/40 rounded-full p-1 text-[11px] font-bold">
                {[
                  { id: "both", label: "Show Both" },
                  { id: "day", label: "Day Only" },
                  { id: "boarding", label: "Boarding Only" },
                ].map((v: any) => (
                  <button key={v.id} onClick={() => setFeeView(v.id)} className={`px-4 py-2 rounded-full transition-all ${feeView === v.id ? "bg-[#E53935] text-white shadow" : "text-gray-600"}`}>{v.label}</button>
                ))}
              </div>
            </div>
          </div>

          {/* DESKTOP TABLE */}
          <div className="mt-4 overflow-x-auto rounded-2xl border bg-white hidden md:block">
            <table className="w-full text-[12px]">
              <thead className="bg-[#111827] text-white"><tr><th className="p-4 text-left font-bold">Class</th><th className="p-4 text-center font-bold">Day Scholar / Term</th><th className="p-4 text-center font-bold">Boarding / Term</th><th className="p-4 text-left font-bold">Uniform - Full Set (Once)</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                {classes.map((c: any) => (
                  <tr key={c.title} className={`transition-colors hover:bg-[#EAF7F9] cursor-pointer ${c.highlight ? "bg-[#EAF7F9] font-bold" : ""}`} onClick={() => setFilter(c.category)}>
                    <td className="p-4 font-bold flex items-center gap-2"><span className={`w-3 h-3 rounded-full ${c.accent}`}></span>{c.title} - {c.age}</td>
                    <td className={`p-4 text-center font-extrabold text-[14px] ${feeView === "boarding" ? "opacity-30" : "text-[#2AB7CA]"}`}>UGX {c.dayFull}</td>
                    <td className={`p-4 text-center font-extrabold text-[14px] ${feeView === "day" ? "opacity-30" : ""}`}>UGX {c.boardingFull}</td>
                    <td className="p-4 font-medium">{c.title.includes('Baby') || c.title.includes('Middle') || c.title.includes('Top') ? 'UGX 170,000' : 'UGX 180,000'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* MID BANNER */}
      <section className="relative w-full h-[240px] md:h-[320px] overflow-hidden group">
        <div className="absolute inset-0 bg-[url('/bg_classes_mid.jpg')] bg-cover bg-center transition-transform duration-[1500ms] group-hover:scale-105"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/80 via-[#2AB7CA]/30 to-black/60"></div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="text-white">
            <p className="text-[11px] tracking-[0.2em] text-[#E53935] font-bold">FROM PLAY TO PLE</p>
            <h2 className="text-[22px] md:text-[32px] font-bold leading-tight mt-2">Every Class Has a Purpose<br/>Baby 3y → P7 PLE</h2>
            <p className="text-white/70 text-[11px] md:text-[12px] mt-2 max-w-xl">Toilet training help → Early reading → Graduation → UNEB competence → PLE intensive past papers</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white rounded-2xl px-5 py-3 text-left"><p className="text-[9px] font-bold tracking-widest text-gray-500">DAY SCHOLAR</p><p className="text-[16px] font-extrabold">270k - 350k</p></div>
            <div className="bg-[#E53935] text-white rounded-2xl px-5 py-3 text-left"><p className="text-[9px] font-bold tracking-widest">BOARDING</p><p className="text-[16px] font-extrabold">540k - 630k</p></div>
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-[28px] md:text-[40px] font-bold">
              <span className="text-[#2AB7CA]">Full Class Details</span> <span className="text-[#E53935]">+ Fees</span>
            </h2>
            <p className="text-gray-500 text-[11px] md:text-[13px] mt-2 max-w-2xl mx-auto">Tap a card to expand • Use Day / Boarding toggle above to compare prices • {filtered.length} classes showing</p>
          </div>

          <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {filtered.map((c: any, i: number) => {
              const isOpen = expanded === c.title;
              return (
              <div key={c.title} onClick={() => setExpanded(isOpen ? null : c.title)} className={`cursor-pointer group bg-white rounded-[24px] border border-gray-100 shadow-sm border-t-4 ${c.color} overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 animate-fadeUp ${c.highlight ? "lg:col-span-2 ring-2 ring-[#E53935]/40" : ""}`} style={{animationDelay:`${i*0.08}s`}}>
                <div className="p-6 md:p-7">
                  <div className="flex justify-between gap-3 items-start">
                    <div className="flex items-center gap-3">
                      <div className={`w-[56px] h-[56px] ${c.accent} rounded-2xl flex items-center justify-center text-white text-[24px] shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-float`} style={{animationDelay:`${i*0.2}s`}}>{c.emoji}</div>
                      <div>
                        <span className="text-[10px] font-bold bg-[#EAF7F9] border border-[#2AB7CA]/20 text-[#2AB7CA] px-3 py-1 rounded-full">{c.badge} • {c.category.toUpperCase()}</span>
                        <h3 className="font-bold text-[19px] md:text-[21px] leading-tight mt-1.5 text-[#111827] group-hover:text-[#2AB7CA] transition-colors">{c.title}</h3>
                        <p className="text-[11px] font-medium text-gray-500">⏰ {c.time} • {c.age}</p>
                      </div>
                    </div>
                    {c.highlight && <span className="bg-[#E53935] text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full animate-glow whitespace-nowrap">★ PLE SPECIAL</span>}
                  </div>

                  <p className="text-[12px] md:text-[13px] font-bold text-[#E53935] mt-4 leading-[1.5]">{c.age} - {c.focus}</p>

                  {/* BIG PRICE BOXES - THE MAIN FIX */}
                  <div className={`mt-5 grid gap-3 ${feeView === "both" ? "grid-cols-2" : "grid-cols-1"}`}>
                    {(feeView === "both" || feeView === "day") && (
                      <div className={`rounded-2xl p-4 border-2 transition-all ${feeView === "day" ? "border-[#2AB7CA] bg-[#EAF7F9] scale-[1.02] shadow-lg" : "border-gray-100 bg-[#EAF7F9] group-hover:border-[#2AB7CA]/30"}`}>
                        <p className="text-[10px] font-extrabold tracking-widest text-[#2AB7CA]">☀️ DAY SCHOLAR</p>
                        <p className="text-[22px] md:text-[26px] font-extrabold text-[#111827] leading-none mt-2">UGX {c.dayFull}</p>
                        <p className="text-[11px] text-gray-500 font-medium mt-1.5">per term • Banked • Day {c.day}</p>
                      </div>
                    )}
                    {(feeView === "both" || feeView === "boarding") && (
                      <div className={`rounded-2xl p-4 border-2 transition-all ${feeView === "boarding" ? "border-[#E53935] bg-[#FDECEC] scale-[1.02] shadow-lg" : "border-gray-100 bg-[#111827] text-white group-hover:border-[#E53935]"}`}>
                        <p className="text-[10px] font-extrabold tracking-widest text-[#E53935]">🏠 BOARDING</p>
                        <p className="text-[22px] md:text-[26px] font-extrabold leading-none mt-2">UGX {c.boardingFull}</p>
                        <p className="text-[11px] opacity-70 font-medium mt-1.5">per term • Banked • Boarding {c.boarding}</p>
                      </div>
                    )}
                  </div>

                  {/* EXPANDABLE DETAILS */}
                  <button className="mt-4 w-full flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-full px-4 py-2.5 text-[12px] font-bold transition-colors">
                    <span>{isOpen ? "Hide details ▲" : "View curriculum, uniform & care ▼"}</span>
                    <span className={c.accentText}>Tap</span>
                  </button>

                  {isOpen && (
                    <div className="mt-5 grid md:grid-cols-2 gap-4 animate-fadeUp">
                      <div className="space-y-4">
                        <div>
                          <p className="text-[10px] font-bold tracking-widest text-gray-400">CURRICULUM</p>
                          <div className="flex flex-wrap gap-1.5 mt-2">{c.curriculum.map((item: string) => <span key={item} className="text-[11px] bg-[#EAF7F9] border border-gray-100 px-3 py-1.5 rounded-full font-medium">{item}</span>)}</div>
                        </div>
                        <div className="bg-[#FDECEC] rounded-xl p-3">
                          <p className="text-[10px] font-bold tracking-widest text-gray-400">UNIFORM</p>
                          <p className="text-[12px] text-gray-700 mt-1 leading-[1.5] font-medium">{c.uniform}</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <p className="text-[10px] font-bold tracking-widest text-gray-400">FACILITY</p>
                          <p className="text-[12px] text-gray-600 mt-1.5 leading-[1.6]">{c.facility}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold tracking-widest text-gray-400">CARE & MEALS</p>
                          <p className="text-[12px] text-gray-600 mt-1.5 leading-[1.6]">{c.care}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* BIG FEE BANNER + CTA */}
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 bg-[#111827] text-white rounded-2xl px-5 py-4 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold tracking-widest text-[#E53935]">FEES / TERM (BANKED)</p>
                        <p className="text-[14px] md:text-[15px] font-extrabold mt-1">Day UGX {c.dayFull} • Boarding UGX {c.boardingFull}</p>
                      </div>
                      <span className="text-[20px]">→</span>
                    </div>
                    <Link href="/apply" onClick={(e) => e.stopPropagation()} className="bg-[#E53935] hover:bg-[#C62828] hover:scale-[1.03] active:scale-95 text-white text-[14px] font-extrabold px-7 py-4 rounded-2xl text-center transition-all shadow-lg flex items-center justify-center">Apply FREE →</Link>
                  </div>
                </div>
                <div className={`h-1.5 w-full ${c.accent}`}></div>
              </div>
              );
            })}
          </div>

          {/* FULL OFFICIAL FEES BREAKDOWN */}
          <div className="mt-12 bg-white border border-gray-100 rounded-[20px] p-6 md:p-8 shadow-sm">
            <h3 className="font-bold text-[16px] text-[#111827]">Full Fees Structure — As Per School</h3>
            <p className="text-[11px] text-gray-500 mt-1">Call Madam Agnes: MTN 0782198528 • Admission FREE</p>
            <div className="mt-5 grid md:grid-cols-3 gap-4 text-[12px]">
              {[
                "Admission: FREE for ALL classes",
                "Development fee: UGX 20,000/= once a year (Cash)",
                "Medical: UGX 10,000/= per term (Cash)",
                "Requirements: UGX 30,000/= per term (Cash)",
                "Uniform Nursery: UGX 170,000/= full set once (Cash)",
                "Uniform Primary: UGX 180,000/= full set once (Cash)",
                "Boarding uniform: UGX 70,000/= full set once (Banked)",
                "Hair cutting: UGX 5,000/= per term (Banked)",
                "Transport / Van: UGX 130,000 - 150,000/= per term (Cash) with Matron",
                "Tuition: UNEB competence English Math Science SST RE Computer Agriculture",
                "Meals: Porridge break + posho beans greens meat twice - halal on request",
                "Boarding: Dorms matron care casual wear evening supervised prep safe compound",
              ].map((txt: string, idx: number) => (
                <div key={idx} className="flex gap-2 bg-[#EAF7F9] rounded-xl p-4 border border-gray-50 hover:bg-[#FDECEC] hover:scale-[1.02] transition-all cursor-default">
                  <span className="text-[#2AB7CA] font-bold text-[16px]">•</span>
                  <p className="text-gray-600 leading-[1.6]">{txt}</p>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-gray-500 mt-5">Day fees (Banked): Baby-Top 270k • P1-P3 290k • P4-P6 320k • P7 350k — Boarding fees (Banked): Nursery 540k • P1-P3 560k • P4-P6 580k • P7 630k</p>
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg_manners.jpg')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-[#111827]/85"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-12 text-center">
          <h3 className="font-bold text-[22px] md:text-[28px] text-white">Ready for Baby to P7?</h3>
          <p className="text-[12px] text-white/60 mt-2">Kigulu Iganga - MTN 0782198528 - 3k Boda Town - Van 130k-150k - Admission FREE 2027</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/apply" className="bg-[#E53935] text-white px-8 py-3.5 rounded-full text-[13px] font-extrabold hover:scale-105 transition-transform shadow-xl">Apply Now FREE</Link>
            <Link href="/contact" className="bg-white/10 backdrop-blur border border-white/20 text-white px-8 py-3.5 rounded-full text-[13px] font-medium hover:bg-white hover:text-black transition-colors">Contact</Link>
          </div>
        </div>
      </section>
    </main>
  );
}