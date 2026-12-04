"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function FacilitiesPage() {
  const facilities = [
    { title: "Nursery Colorful Buildings", tag: "Nursery", color: "bg-[#2AB7CA]", imgs: ["/nursery.JPG"] },
    { title: "Play Area - Merry-Go-Round", tag: "Play", color: "bg-[#E53935]", imgs: ["/play1.JPG", "/play2.JPG"] },
    { title: "Primary Classrooms", tag: "Primary", color: "bg-[#1A8FA0]", imgs: ["/primary.JPG"] },
    { title: "Basketball Court - Brick Paving", tag: "Sports", color: "bg-[#2AB7CA]" },
    { title: "Boarding Dormitories", tag: "Boarding", color: "bg-[#1A8FA0]" },
    { title: "Dining & Halal Meals", tag: "Meals", color: "bg-[#E53935]" },
    { title: "Transport Van with Matron", tag: "Transport", color: "bg-[#2AB7CA]" },
    { title: "Kid-Size Toilets & Hand Washing", tag: "Hygiene", color: "bg-[#E53935]" },
    { title: "Fashion Show & MDD Stage", tag: "Creative", color: "bg-[#2AB7CA]", imgs: ["/mdd1.JPG", "/mdd2.JPG"] },
    { title: "Library & Reading Corner", tag: "Academic", color: "bg-[#1A8FA0]" },
    { title: "Safe Water & Compound", tag: "Safety", color: "bg-[#2AB7CA]" },
    { title: "Prayer & Islam Friendly", tag: "Inclusive", color: "bg-[#E53935]" },
  ];

  const heroImages = ["/facility1.JPG", "/facility2.JPG"];
  const playImages = ["/play1.JPG", "/play2.JPG"];
  const mddImages = ["/mdd1.JPG", "/mdd2.JPG"];

  const [scrollY, setScrollY] = useState(0);
  const [heroCurrent, setHeroCurrent] = useState(0);
  const [playCurrent, setPlayCurrent] = useState(0);
  const [mddCurrent, setMddCurrent] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // HERO ROTATION - every 4 sec
  useEffect(() => {
    const heroId = setInterval(() => setHeroCurrent((prev) => (prev + 1) % heroImages.length), 4000);
    return () => clearInterval(heroId);
  }, [heroImages.length]);

  // PLAY AREA SHUFFLE - every 5 sec
  useEffect(() => {
    const playId = setInterval(() => setPlayCurrent((prev) => (prev + 1) % playImages.length), 5000);
    return () => clearInterval(playId);
  }, [playImages.length]);

  // MDD / FASHION SHOW SHUFFLE - every 5 sec
  useEffect(() => {
    const mddId = setInterval(() => setMddCurrent((prev) => (prev + 1) % mddImages.length), 5000);
    return () => clearInterval(mddId);
  }, [mddImages.length]);

  return (
    <main className="bg-white overflow-x-hidden">
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-fadeUp { animation: fadeUp 0.7s ease-out both; }
      `}</style>

      {/* BANNER - PARALLAX */}
      <section className="relative h-[340px] md:h-[440px] flex items-center justify-center overflow-hidden">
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
          <p className="text-[10px] md:text-[11px] font-medium tracking-[0.2em] bg-white/20 backdrop-blur inline-block px-4 py-2 rounded-full">HOME › FACILITIES</p>
          <h1 className="text-[36px] md:text-[52px] font-extrabold mt-4 leading-[0.95]">Our Facilities</h1>
          <p className="text-[11px] md:text-[13px] mt-3 opacity-80 max-w-2xl mx-auto bg-black/20 backdrop-blur px-4 py-2 rounded-full">Kigulu, Iganga - Colorful nursery to boarding, brick basketball court to merry-go-round</p>
        </div>
      </section>

      {/* PILLS */}
      <section className="bg-white border-b sticky top-0 z-30 backdrop-blur bg-white/90">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-wrap gap-2 text-[10px] md:text-[11px] font-medium">
          <span className="bg-[#EAF7F9] border border-[#2AB7CA]/20 px-4 py-2 rounded-full">📍 Kigulu - 3k Boda Iganga Town</span>
          <span className="bg-[#EAF7F9] border border-[#2AB7CA]/20 px-4 py-2 rounded-full">🚌 Van 100k-130k with Matron</span>
          <span className="bg-[#2AB7CA] text-white px-4 py-2 rounded-full">12 Facilities</span>
          <span className="bg-[#E53935] text-white px-4 py-2 rounded-full">☪️ Halal Meals & Hijab Allowed</span>
        </div>
      </section>

      {/* FACILITIES GRID - TITLES ONLY */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-[30px] md:text-[40px] font-bold">
              <span className="text-[#2AB7CA]">MEDAG</span> <span className="text-[#E53935]">Facilities</span>
            </h2>
            <p className="text-gray-500 text-[12px] md:text-[13px] mt-2 max-w-xl mx-auto">Safe, colorful and Islamic-friendly environment from nursery to P7 boarding</p>
          </div>

          <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {facilities.map((f: any, i: number) => {
              const isPlay = f.title === "Play Area - Merry-Go-Round";
              const isMdd = f.title === "Fashion Show & MDD Stage";
              const shuffleCurrent = isPlay ? playCurrent : isMdd ? mddCurrent : 0;
              const isShuffle = isPlay || isMdd;
              return (
              <div key={f.title} className="group bg-white rounded-[20px] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 overflow-hidden animate-fadeUp" style={{animationDelay:`${i*0.05}s`}}>
                {f.imgs && (
                  <div className="relative w-full h-[170px] overflow-hidden">
                    {isShuffle ? (
                      f.imgs.map((src: string, idx: number) => (
                        <div key={src} className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1000ms] ${idx === shuffleCurrent ? "opacity-100" : "opacity-0"}`} style={{ backgroundImage: `url('${src}')` }}></div>
                      ))
                    ) : (
                      f.imgs.map((src: string) => (
                        <div key={src} className="absolute inset-0 bg-cover bg-center transition-transform duration-[800ms] group-hover:scale-105" style={{ backgroundImage: `url('${src}')` }}></div>
                      ))
                    )}
                  </div>
                )}
                <div className="p-6 md:p-7 text-center">
                  <h3 className="font-bold text-[13px] md:text-[14px] leading-tight text-[#111827] group-hover:text-[#2AB7CA] transition-colors">{f.title}</h3>
                </div>
                <div className={`h-1 w-full ${f.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEE OUR COMPOUND - LIMITED + VIEW MORE */}
      <section className="bg-white border-y py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-[28px] md:text-[36px] font-bold">
                <span className="text-[#2AB7CA]">See Our</span> <span className="text-[#E53935]">Compound</span>
              </h2>
              <p className="text-gray-500 text-[12px] mt-2">Real school photos coming soon — preview of what to expect</p>
            </div>
            <Link href="/gallery" className="inline-flex items-center justify-center bg-[#E53935] hover:bg-[#C62828] text-white px-6 py-3 rounded-full text-[12px] font-medium transition-all hover:scale-105 shadow-sm">
              View More → Gallery
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[
              { name: "Nursery Colorful Buildings", color: "bg-[#2AB7CA]" },
              { name: "Merry-Go-Round Play Area", color: "bg-[#E53935]" },
              { name: "Primary Maroon Uniform", color: "bg-[#1A8FA0]" },
              { name: "Basketball Brick Court", color: "bg-[#E53935]" },
            ].map((item, i) => (
              <div key={item.name} className="group relative rounded-[18px] h-[160px] md:h-[220px] overflow-hidden bg-[#EAF7F9] border border-gray-100">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[800ms] group-hover:scale-110" style={{backgroundImage:`url('/facilities/${i+1}.jpg')`}}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                <div className={`absolute top-0 left-0 w-12 h-1.5 ${item.color}`}></div>
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                  <p className="text-white text-[11px] md:text-[12px] font-medium leading-tight">{item.name}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-medium">View</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - LIKE MANNERS BANNER */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg_manners.jpg')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-[#111827]/80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-14 grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          <div>
            <h4 className="font-bold text-[12px] tracking-widest text-[#E53935]">LOCATION</h4>
            <p className="text-[12px] mt-3 leading-6 opacity-80">Kigulu, Iganga District. 3k boda from Iganga Town. Van 100k-130k with matron. Safe fenced compound.</p>
          </div>
          <div>
            <h4 className="font-bold text-[12px] tracking-widest text-[#E53935]">BOARDING LIFE</h4>
            <p className="text-[12px] mt-3 leading-6 opacity-80">Casual wear evening, matron care, porridge break, posho beans meat twice, halal meals, hand washing.</p>
          </div>
          <div>
            <h4 className="font-bold text-[12px] tracking-widest text-[#E53935]">VISIT US</h4>
            <p className="text-[11px] mt-3 opacity-70">See nursery colorful buildings, merry-go-round, basketball brick court.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/apply" className="bg-[#E53935] text-white px-5 py-2.5 rounded-full text-[11px] font-medium hover:scale-105 transition-transform">Apply FREE 2026</Link>
              <Link href="/contact" className="bg-white/20 backdrop-blur text-white border border-white/20 px-5 py-2.5 rounded-full text-[11px] font-medium hover:bg-white hover:text-black transition-colors">Contact</Link>
            </div>
            <p className="text-[10px] mt-3 opacity-60">📞 MTN 0782198528</p>
          </div>
        </div>
      </section>
    </main>
  );
}