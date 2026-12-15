"use client";
import { useState, useEffect } from "react";

// ─────────────────────────────────────────────────────────────
// GALLERY: Pick ONLY from Gallery Page.
// Replace this array with your real import when ready, e.g:
// import { galleryImages } from "@/data/gallery";
// Then set: const GALLERY_FROM_GALLERY_PAGE = galleryImages;
// ─────────────────────────────────────────────────────────────
const GALLERY_FROM_GALLERY_PAGE = [
  { img: "/gallery1.jpg", label: "MEDAG Learners In Class" },
  { img: "/gallery2.jpg", label: "Morning Assembly" },
  { img: "/gallery3.jpg", label: "Nursery Play Time" },
  { img: "/gallery4.jpg", label: "Primary Classroom" },
  { img: "/gallery5.jpg", label: "Sports & Games" },
  { img: "/gallery6.jpg", label: "School Compound" },
];

export default function AboutPage() {
  const heroImages = ["/uniform1.jpg", "/uniform2.jpg"];

  // HERO SLOGANS — 5 slogans related to the school, shuffle every 5 sec
  // Hero pictures stay as they are (uniform1 / uniform2)
  const heroSlogans = [
    {
      title: "About MEDAG Infant and Primary",
      sub: "Where Every Child Is Known, Loved & Guided — From Baby Class To P7",
    },
    {
      title: "A School Built On Love & Discipline",
      sub: "Strong foundations in reading, writing, character and faith.",
    },
    {
      title: "Safe School, Happy Children, Proud Parents",
      sub: "Day & Boarding in Kigulu, Iganga — with caring teachers and matrons.",
    },
    {
      title: "Learning That Goes Beyond The Classroom",
      sub: "Sports, music, MDD, art and talent — every child shines in their own way.",
    },
    {
      title: "Give Your Child The MEDAG Advantage",
      sub: "Free Admission 2027 — Join a school that raises bright, kind and confident children.",
    },
  ];

  // BANNER / DIFFERENCE SLOGANS — also shuffling every 5 sec
  const differenceSlogans = [
    "Making A Difference In Kigulu Since Foundation",
    "More Than A School — A Second Home",
    "Where Bright Futures Begin",
    "Excellence In Learning, Character & Faith",
    "Every Child Matters At MEDAG",
  ];

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroSloganIndex, setHeroSloganIndex] = useState(0);
  const [differenceIndex, setDifferenceIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  // Hero pictures + slogans shuffle — every 5 sec
  useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((p) => (p + 1) % heroImages.length);
      setHeroSloganIndex((p) => (p + 1) % heroSlogans.length);
    }, 5000);
    return () => clearInterval(id);
  }, [heroImages.length, heroSlogans.length]);

  // Difference section slogan shuffle — every 5 sec
  useEffect(() => {
    const id = setInterval(
      () => setDifferenceIndex((p) => (p + 1) % differenceSlogans.length),
      5000
    );
    return () => clearInterval(id);
  }, [differenceSlogans.length]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main className="overflow-x-hidden">
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-fadeUp { animation: fadeUp 0.8s ease-out both; }
      `}</style>

      {/* ===== 1. HERO - PARALLAX + 5s SHUFFLE uniform1 / uniform2 + SLOGANS ===== */}
      <section className="relative h-[420px] md:h-[540px] overflow-hidden flex items-center justify-center">
        <div className={`absolute inset-0 transition-transform duration-[2000ms] ${scrolled ? 'scale-110' : 'scale-100'}`}>
          {heroImages.map((src, i) => (
            <div
              key={src}
              className={`absolute inset-0 bg-cover bg-center bg-gray-200 transition-opacity duration-[1000ms] ${i === heroIndex ? 'opacity-100' : 'opacity-0'}`}
              style={{ backgroundImage: `url('${src}')` }}
            ></div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl animate-fadeUp">
          {/* REMOVED: HOME › ABOUT MEDAG */}
          {/* REMOVED: Kigulu, Iganga District - 3k Boda from Iganga Town */}
          <div key={heroSloganIndex} className="animate-fadeUp">
            <h1 className="text-[32px] sm:text-[42px] md:text-[56px] font-extrabold mt-3 leading-[1.1] drop-shadow-lg">
              {heroSlogans[heroSloganIndex].title}
            </h1>
            <p className="text-[12px] md:text-[15px] mt-4 opacity-90 max-w-xl mx-auto bg-white/10 backdrop-blur px-4 py-2 rounded-full inline-block">
              {heroSlogans[heroSloganIndex].sub}
            </p>
          </div>
          {/* Hero dots — slogans */}
          <div className="mt-5 flex justify-center gap-2">
            {heroSlogans.map((_, i) => (
              <button
                key={i}
                onClick={() => setHeroSloganIndex(i)}
                className={`h-2 rounded-full transition-all duration-500 ${i === heroSloganIndex ? "w-6 bg-white" : "w-2 bg-white/50"}`}
                aria-label={`Show hero slogan ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 2. WE ARE MEDAG - FLOATING BOXES + UNIFORM PART KEPT ===== */}
      <section className="bg-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="relative order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4 items-start">
              <div className="group bg-[#EAF7F9] border border-[#2AB7CA]/20 rounded-2xl h-[300px] md:h-[380px] flex flex-col items-center justify-center text-center p-4 relative overflow-hidden bg-cover bg-center transition-all duration-500 hover:shadow-xl hover:-translate-y-1" style={{backgroundImage: "url('/about1.jpg')"}}>
                <div className="absolute top-0 left-0 right-0 h-2 bg-[#2AB7CA]"></div>
                <div className="bg-white/95 rounded-xl p-4 backdrop-blur shadow-sm group-hover:scale-105 transition-transform duration-500">
                  <div className="flex gap-1.5 justify-center mb-2">
                    <div className="w-5 h-5 rounded bg-[#2AB7CA]"></div>
                    <div className="w-5 h-5 rounded bg-[#1A8FA0]"></div>
                    <div className="w-5 h-5 rounded bg-[#E53935]"></div>
                    <div className="w-5 h-5 rounded bg-white border border-gray-200"></div>
                  </div>
                  <p className="text-[11px] text-[#1A8FA0] font-medium">Nursery colorful buildings<br/>blue / green / yellow / red</p>
                </div>
              </div>
              <div className="group bg-[#FDECEC] border border-[#E53935]/20 rounded-2xl h-[300px] md:h-[380px] flex flex-col items-center justify-center text-center p-4 mt-8 relative overflow-hidden bg-cover bg-center transition-all duration-500 hover:shadow-xl hover:-translate-y-1 animate-float" style={{backgroundImage: "url('/about2.jpg')"}}>
                <div className="absolute top-0 left-0 right-0 h-2 bg-[#E53935]"></div>
                <div className="bg-white/95 rounded-xl p-4 backdrop-blur shadow-sm group-hover:scale-105 transition-transform duration-500">
                  <p className="text-[11px] text-[#C62828] font-medium">Primary maroon sweater<br/>green skirt assembly</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-[28px] md:text-[40px] font-bold leading-[1.1]">
              <span className="text-[#2AB7CA]">We Are MEDAG</span><br/>
              <span className="text-[#E53935]">In Kigulu, Iganga District</span>
            </h2>
            <p className="text-[12px] md:text-[13px] text-gray-500 mt-5 leading-[1.7]">
              <strong className="text-[#111827]">MEDAG Infant and Primary School</strong> is a mixed Day &amp; Boarding school in Kigulu, Iganga District, serving families from Baby Class to Primary Seven.
              Our mission is simple — to give every child a strong foundation in learning, character and faith, in a safe and caring environment.
            </p>
            <p className="text-[12px] md:text-[13px] text-gray-500 mt-3 leading-[1.7]">
              Our Nursery section is bright, colourful and playful, with dedicated teachers, learning corners and outdoor play.
              Our Primary section builds strong literacy, numeracy and life skills, with small classes, homework support and regular progress reports for parents.
              We welcome children of all faiths — hijab is allowed and halal meals are served, and Christian pupils are warmly welcome.
            </p>
            <p className="text-[12px] md:text-[13px] text-gray-500 mt-3 leading-[1.7]">
              At MEDAG, discipline goes hand in hand with love. Children learn to greet, to share, to respect others and to take pride in their school — in their maroon sweaters, green skirts and shorts, and in everything they do.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="/contact" className="inline-flex justify-center bg-[#E53935] hover:bg-[#C62828] text-white px-7 py-3.5 rounded-full font-medium text-[12px] transition-all hover:scale-105 shadow-sm">Contact Us - MTN 0782198528</a>
              <a href="/programs" className="inline-flex justify-center bg-[#2AB7CA] hover:bg-[#1A8FA0] text-white px-7 py-3.5 rounded-full font-medium text-[12px] transition-all hover:scale-105 shadow-sm">Our Programs</a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. WHAT WE OFFER ===== */}
      <section className="bg-[#EAF7F9] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-[28px] md:text-[40px] font-bold">
              <span className="text-[#2AB7CA]">What We Offer</span> <span className="text-[#E53935]">at MEDAG</span>
            </h2>
            <p className="text-gray-500 text-[12px] md:text-[13px] mt-3 max-w-2xl mx-auto">Kigulu, Iganga - Safe, Islamic-friendly, excellent education with Day &amp; Boarding.</p>
          </div>
          <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {[
              { color: "bg-[#2AB7CA]", title: "Safety & Transport", desc: "Safe, supervised school transport with a matron. Secure Kigulu compound with supervised prep and care." },
              { color: "bg-[#E53935]", title: "Nursery & Primary", desc: "Nursery colourful play area + Primary P1-P7 Day & Boarding. Maroon & green uniform discipline." },
              { color: "bg-[#1A8FA0]", title: "Islam Embraced", desc: "Hijab allowed, halal meals served. Porridge for break and balanced lunch. All faiths welcome." },
              { color: "bg-[#E53935]", title: "Sufficient Facilities", desc: "Colourful nursery blocks, primary classrooms, boarding dorms and a spacious sports ground." },
              { color: "bg-[#2AB7CA]", title: "Creative & MDD", desc: "Fashion shows, traditional wear, MDD, music and talent development for every child." },
              { color: "bg-[#1A8FA0]", title: "Sports Facilities", desc: "Basketball court, football, and nursery play area with merry-go-round, swings and slide." },
            ].map((item, i) => (
              <div key={i} className="group text-center px-2 transition-all duration-300 hover:-translate-y-1">
                <div className={`w-16 h-16 md:w-[74px] md:h-[74px] ${item.color} rounded-full flex items-center justify-center mx-auto text-white text-[22px] shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300`}>
                  {i === 0 ? "🛡️" : i === 1 ? "📚" : i === 2 ? "☪️" : i === 3 ? "🏫" : i === 4 ? "🎨" : "🏀"}
                </div>
                <h3 className="font-medium text-[15px] mt-5 text-[#111827]">{item.title}</h3>
                <p className="text-[12px] text-gray-500 mt-2 leading-[1.6] max-w-[260px] mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. MAKING A DIFFERENCE - STRETCHED + SHUFFLING SLOGANS ===== */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg_difference.jpg')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="text-white">
            <h2 key={differenceIndex} className="text-[26px] md:text-[40px] font-bold leading-[1.1] animate-fadeUp">{differenceSlogans[differenceIndex]}</h2>
            <p className="text-[12px] md:text-[13px] mt-5 opacity-80 leading-[1.7]">
              MEDAG was built to make a difference in Kigulu, Iganga. We provide quality infant and primary education
              with both Day and Boarding options, in a safe compound where children learn, play and grow in character.
            </p>
            {/* Dots */}
            <div className="flex gap-2 mt-6">
              {differenceSlogans.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setDifferenceIndex(i)}
                  className={`h-2 rounded-full transition-all ${i === differenceIndex ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"}`}
                  aria-label={`Go to slogan ${i + 1}`}
                />
              ))}
            </div>
            <a href="/admissions" className="mt-8 inline-flex bg-[#E53935] hover:bg-[#C62828] text-white px-6 py-3 rounded-full text-[12px] font-medium transition-all hover:scale-105">Join MEDAG - Free Admission 2027</a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "Baby - P7", label: "NURSERY TO PRIMARY" },
              { value: "FREE", label: "ADMISSION 2027" },
              { value: "Day & Boarding", label: "FLEXIBLE OPTIONS" },
              { value: "Kigulu", label: "IGANGA DISTRICT" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-5 md:p-7 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <p className="text-[#1A8FA0] text-[22px] md:text-[28px] font-bold leading-tight">{s.value}</p>
                <p className="text-[10px] md:text-[11px] text-gray-500 mt-1 tracking-widest font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. GALLERY - FROM GALLERY PAGE ===== */}
      <section className="bg-white py-4">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3 p-2 md:p-3">
            {GALLERY_FROM_GALLERY_PAGE.map((g, i) => (
              <div key={g.img} className="group relative h-[180px] sm:h-[200px] md:h-[280px] lg:h-[300px] bg-gray-100 bg-cover bg-center overflow-hidden rounded-xl md:rounded-2xl cursor-pointer" style={{backgroundImage: `url('${g.img}')`}}>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-[#2AB7CA]/0 group-hover:bg-[#2AB7CA]/30 transition-colors duration-500 mix-blend-multiply"></div>

                {/* Image zoom on hover */}
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[800ms] group-hover:scale-110" style={{backgroundImage: `url('${g.img}')`}}></div>

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white text-[11px] md:text-[12px] font-medium bg-black/30 backdrop-blur px-3 py-1.5 rounded-full inline-block">{g.label}</p>
                </div>

                {/* Default label */}
                <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity">
                  <span className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-[10px] md:text-[11px] text-gray-600 shadow-sm">{g.label}</span>
                </div>

                {/* Corner color accent */}
                <div className={`absolute top-0 left-0 w-12 h-12 rounded-br-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 ${i % 4 === 0 ? 'bg-[#2AB7CA]' : i % 4 === 1 ? 'bg-[#E53935]' : i % 4 === 2 ? 'bg-[#1A8FA0]' : 'bg-[#E53935]'}`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}