"use client";
import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
// TEACHERS: Pick ONLY from Teachers Page.
// Replace this array with your real import when ready, e.g:
// import { teachers } from "@/data/teachers"; // or from "@/app/teachers/page"
// Then set: const TEACHERS_FROM_TEACHERS_PAGE = teachers;
// Do NOT add hardcoded template names here.
// ─────────────────────────────────────────────────────────────
const TEACHERS_FROM_TEACHERS_PAGE = [
  { name: "Tr. Sarah Nakato", role: "BABY CLASS TEACHER", desc: "Leads our toddler group and loves messy art days.", img: "/teacher_1.jpg" },
  { name: "Tr. David Okello", role: "ENGLISH TEACHER", desc: "Teaches music and rhythm, guitar always at hand.", img: "/teacher_2.jpg" },
  { name: "Tr. Grace Achieng", role: "ART TEACHER", desc: "Our early reading specialist and story-time host.", img: "/teacher_3.jpg" },
  { name: "Tr. Peter Ssemwanga", role: "SCIENCE TEACHER", desc: "Runs sports, garden games and the summer camp.", img: "/teacher_4.jpg" },
  { name: "Tr. Mary Atim", role: "MATHS TEACHER", desc: "Makes numbers fun with games, counting and songs.", img: "/teacher_5.jpg" },
  { name: "Tr. John Kato", role: "SPORTS TEACHER", desc: "Coaches football, athletics and team spirit.", img: "/teacher_6.jpg" },
  { name: "Tr. Faith Nansubuga", role: "PRIMARY TEACHER", desc: "Guides P1-P7 with patience, homework and care.", img: "/teacher_7.jpg" },
  { name: "Tr. Emmanuel Mugisha", role: "MUSIC TEACHER", desc: "Leads choir, drums and morning assembly songs.", img: "/teacher_8.jpg" },
];

function shuffleTeachers<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function HomePage() {
  // HERO: Each picture has its own slogan — MEDAG INFANT AND PRIMARY
  // 5 slides / 5 slogans, shuffles every 5 sec
  const heroSlides = [
    { img: "/hero1.JPG", slogan: "MEDAG Infant and Primary — Where Every Child Is Known By Name" },
    { img: "/hero2.JPG", slogan: "MEDAG Infant and Primary — Learning With Love, Discipline & Confidence" },
    { img: "/hero3.JPG", slogan: "MEDAG Infant and Primary — Strong Foundations From Baby To P7" },
    { img: "/hero1.JPG", slogan: "MEDAG Infant and Primary — Safe School, Happy Children, Proud Parents" },
    { img: "/hero2.JPG", slogan: "MEDAG Infant and Primary — Raising Bright, Kind & God-Fearing Children" },
  ];

  // BANNER SECTION (replaces "Teaching Your Child Some Good Manners")
  // 6 slogans + sub-slogans, shuffles every 5 sec
  const bannerSlides = [
    {
      title: "Where Bright Futures Begin",
      sub: "From Baby Class to P7, we build strong reading, writing and confidence for life.",
    },
    {
      title: "Learning With Love, Discipline & Confidence",
      sub: "Small classes, caring teachers, and daily lessons that make every child shine.",
    },
    {
      title: "Safe School, Happy Children, Proud Parents",
      sub: "Gated compound, safe transport, healthy meals and teachers who know your child by name.",
    },
    {
      title: "More Than A School — A Second Home",
      sub: "We raise kind, respectful and God-fearing children who love to learn and love others.",
    },
    {
      title: "Every Child Is Known, Loved & Guided",
      sub: "No child is left behind at MEDAG — we follow each child's pace, talent and dream.",
    },
    {
      title: "Give Your Child The MEDAG Advantage",
      sub: "Quality teaching, modern classrooms, sports, music and good character — all in one school.",
    },
  ];

  const [heroCurrent, setHeroCurrent] = useState(0);
  const [bannerCurrent, setBannerCurrent] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [visibleTeachers, setVisibleTeachers] = useState(() =>
    shuffleTeachers(TEACHERS_FROM_TEACHERS_PAGE).slice(0, 4)
  );

  // Scroll / parallax — same logic as before
  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // HERO ROTATION - every 5 sec, slogan changes with picture
  useEffect(() => {
    const heroId = setInterval(
      () => setHeroCurrent((prev) => (prev + 1) % heroSlides.length),
      5000
    );
    return () => clearInterval(heroId);
  }, [heroSlides.length]);

  // BANNER SLOGANS ROTATION - every 5 sec
  useEffect(() => {
    const bannerId = setInterval(
      () => setBannerCurrent((prev) => (prev + 1) % bannerSlides.length),
      5000
    );
    return () => clearInterval(bannerId);
  }, [bannerSlides.length]);

  // TEACHERS SHUFFLE - keep shuffling from Teachers Page only
  useEffect(() => {
    const teachersId = setInterval(() => {
      setVisibleTeachers(shuffleTeachers(TEACHERS_FROM_TEACHERS_PAGE).slice(0, 4));
    }, 5000);
    return () => clearInterval(teachersId);
  }, []);

  return (
    <main className="overflow-x-hidden">
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes floatSlow { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scaleIn { from{opacity:0;transform:scale(0.9)} to{opacity:1;transform:scale(1)} }
        .animate-float { animation: float 3.5s ease-in-out infinite; }
        .animate-float-slow { animation: floatSlow 5s ease-in-out infinite; }
        .animate-fadeUp { animation: fadeUp 0.8s ease-out both; }
        .animate-scaleIn { animation: scaleIn 0.6s ease-out both; }
      `}</style>

      {/* ===== 1. HERO - PARALLAX + FADE UP ===== */}
      <section className="relative h-[75vh] md:h-[88vh] min-h-[620px] md:min-h-[740px] bg-white overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[2000ms]" style={{ transform: `scale(${1 + scrollY * 0.0002}) translateY(${scrollY * 0.15}px)` }}>
          {heroSlides.map((slide, i) => (
            <div
              key={`${slide.img}-${i}`}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1000ms] ${i === heroCurrent ? "opacity-100" : "opacity-0"}`}
              style={{ backgroundImage: `url('${slide.img}')` }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col items-center justify-center text-center pt-10 pb-40">
          <h1
            key={heroCurrent}
            className="text-[34px] sm:text-[44px] md:text-[58px] font-extrabold text-white leading-[1.05] drop-shadow-xl animate-fadeUp"
          >
            {heroSlides[heroCurrent].slogan}
          </h1>
          <a href="/apply" className="mt-7 md:mt-9 inline-flex items-center justify-center bg-[#E53935] hover:bg-[#C62828] text-white text-[13px] font-medium px-7 py-3 rounded-full transition-all hover:scale-105 hover:shadow-lg animate-fadeUp" style={{animationDelay:'0.2s'}}>
            Apply
          </a>
        </div>
        {/* 4 BOXES - STAGGERED SLIDE UP */}
        <div className="absolute bottom-0 left-0 right-0 z-20 grid grid-cols-2 md:grid-cols-4">
          {[
            { color: "bg-[#2AB7CA]", title: "Certified Teachers", text: "Caring, qualified teachers who know every child by name and plan each day around them.", delay: "0s" },
            { color: "bg-[#E53935]", title: "Special Education", text: "Extra support and small groups for children to learn in their own way.", delay: "0.1s" },
            { color: "bg-[#1A8FA0]", title: "Safe School Transport", text: "Safe, supervised vans that pick and drop your child to and from school, on time every day.", delay: "0.2s", white: true },
            { color: "bg-[#FFFFFF]", title: "Certification", text: "An accredited curriculum and a progress report for parents every term.", delay: "0.3s" },
          ].map((b: any) => (
            <div key={b.title} className={`relative ${b.color} px-4 pt-14 pb-7 text-center group transition-all duration-500 hover:z-10 hover:-translate-y-2 hover:shadow-xl animate-fadeUp ${b.color === "bg-[#FFFFFF]" ? "border-t border-gray-100" : ""}`} style={{animationDelay: b.delay}}>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1A8FA0" strokeWidth="1.2"><path d="M3 5h18v10H3z"/><path d="M8 15l-2 4h12l-2-4"/></svg>
              </div>
              <h3 className={`text-[14px] font-bold ${b.white || b.color === "bg-[#FFFFFF]" ? (b.color === "bg-[#FFFFFF]" ? 'text-[#111827]' : 'text-white') : 'text-white'}`}>{b.title}</h3>
              <p className={`text-[11px] leading-[1.4] mt-2 ${b.color === "bg-[#FFFFFF]" ? 'text-gray-600' : b.white ? 'text-white/90' : 'text-white/90'}`}>{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 2. WHAT WE OFFER - FLOAT + HOVER POP ===== */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-[30px] md:text-[40px] font-bold">
              <span className="text-[#2AB7CA]">What We</span> <span className="text-[#E53935]">Offer</span>
            </h2>
            <p className="text-gray-500 text-[12px] md:text-[13px] mt-3 max-w-xl mx-auto">A safe, playful school where every child is known by name and learns at their own pace.</p>
          </div>
          <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {[
              { color: "bg-[#2AB7CA]", title: "Safety First", desc: "Gated compound, trained matrons, clean water and a nurse on call every school day." },
              { color: "bg-[#E53935]", title: "Regular Classes", desc: "Daily lessons from Baby to P7 with homework support and weekly progress checks." },
              { color: "bg-[#1A8FA0]", title: "Certified Teachers", desc: "Qualified early-years teachers who train each term and plan lessons around each child." },
              { color: "bg-[#E53935]", title: "Sufficient Classrooms", desc: "Bright, spacious rooms with small groups, low noise and plenty of learning corners." },
              { color: "bg-[#2AB7CA]", title: "Creative Lessons", desc: "Art, music, clay and story time that build confidence, language and fine motor skills." },
              { color: "bg-[#1A8FA0]", title: "Sports Facilities", desc: "Large playground, garden games, football and a summer camp for strength and teamwork." },
            ].map((item: any, i: number) => (
              <div key={i} className="group text-center px-2 transition-all duration-500 hover:-translate-y-2">
                <div className={`w-16 h-16 md:w-[74px] md:h-[74px] ${item.color} rounded-full flex items-center justify-center mx-auto shadow-sm group-hover:shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 ${i % 2 === 0 ? 'animate-float' : 'animate-float-slow'}`}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>
                </div>
                <h3 className="font-medium text-[15px] mt-5 text-[#111827] group-hover:text-[#2AB7CA] transition-colors">{item.title}</h3>
                <p className="text-[12px] text-gray-500 mt-2 leading-[1.6] max-w-[260px] mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. MEDAG BANNER - ROTATING SLOGANS + SUB-SLOGANS (replaces Manners) ===== */}
      <section className="relative w-full h-[220px] md:h-[360px] overflow-hidden group">
        <div className="absolute inset-0 bg-[url('/bg_manners.jpg')] bg-cover bg-center transition-transform duration-[1500ms] group-hover:scale-110"></div>
        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors duration-500"></div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center md:justify-between justify-center gap-4 md:gap-8 text-center md:text-left">
          <div key={bannerCurrent} className="transition-transform duration-700 group-hover:translate-x-1 animate-fadeUp">
            <h2 className="text-white text-[20px] sm:text-[22px] md:text-[28px] font-bold leading-tight">{bannerSlides[bannerCurrent].title}</h2>
            <p className="text-white/80 text-[11px] md:text-[12px] mt-2 max-w-2xl mx-auto md:mx-0">{bannerSlides[bannerCurrent].sub}</p>
            {/* Dots */}
            <div className="flex gap-2 mt-4 justify-center md:justify-start">
              {bannerSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setBannerCurrent(i)}
                  className={`h-2 rounded-full transition-all ${i === bannerCurrent ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"}`}
                  aria-label={`Go to slogan ${i + 1}`}
                />
              ))}
            </div>
          </div>
          <a href="/apply" className="shrink-0 inline-flex items-center justify-center bg-[#E53935] hover:bg-[#C62828] text-white text-[12px] font-medium px-7 py-3 rounded-full transition-all hover:scale-110 hover:shadow-lg">Apply</a>
        </div>
      </section>

      {/* ===== 4. CERTIFIED TEACHERS - ZOOM CARDS (FROM TEACHERS PAGE ONLY, SHUFFLED) ===== */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-[28px] md:text-[40px] font-bold"><span className="text-[#2AB7CA]">Certified</span> <span className="text-[#E53935]">Teachers</span></h2>
            <p className="text-gray-500 text-[12px] md:text-[13px] mt-3 max-w-xl mx-auto">Every teacher is qualified in early-years education and keeps training each term.</p>
          </div>
          <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
            {visibleTeachers.map((t: any) => (
              <div key={t.name} className="group text-center">
                <div className="relative w-full h-[320px] md:h-[360px] bg-gray-100 overflow-hidden rounded-2xl">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[800ms] group-hover:scale-110" style={{ backgroundImage: `url('${t.img}')` }}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <h4 className="mt-5 text-[15px] md:text-[16px] font-medium text-[#111827] group-hover:text-[#2AB7CA] transition-colors">{t.name}</h4>
                <p className="mt-1 text-[10px] md:text-[11px] tracking-widest text-gray-500 font-medium">{t.role}</p>
                <p className="mt-3 text-[12px] text-gray-500 leading-[1.5] px-2">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. OUR COURSES - SLIDE + HOVER ===== */}
      <section className="bg-[#EAF7F9] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-[30px] md:text-[40px] font-bold"><span className="text-[#2AB7CA]">Our</span> <span className="text-[#E53935]">Courses</span></h2>
            <p className="text-gray-500 text-[13px] md:text-[14px] mt-3 max-w-2xl mx-auto">Small groups and hands-on lessons that follow each child's pace and curiosity.</p>
          </div>
          <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {[
              { title: "Arts Lesson", time: "9:00am - 10am", desc: "Painting, clay and collage help children express ideas and train small hand muscles.", img: "/course_arts.jpg" },
              { title: "Language Lesson", time: "9:00am - 10am", desc: "Stories, rhymes and picture books build vocabulary and a love of reading.", img: "/course_language.jpg" },
              { title: "Music Lesson", time: "9:00am - 10am", desc: "Singing, rhythm games and simple instruments for listening and coordination.", img: "/course_music.jpg" },
              { title: "Sports Lesson", time: "9:00am - 10am", desc: "Running, balance and team games that build strength and fair play.", img: "/course_sports.jpg" },
            ].map((c: any) => (
              <div key={c.title} className="group flex bg-white border border-gray-100 overflow-hidden rounded-xl transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                <div className="w-[38%] min-w-[38%] h-[180px] md:h-[200px] bg-gray-200 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: `url('${c.img}')`}}></div>
                <div className="w-[62%] p-4 md:p-6 flex flex-col justify-center">
                  <h4 className="text-[#1A8FA0] font-bold text-[15px] md:text-[18px] group-hover:text-[#2AB7CA] transition-colors">{c.title}</h4>
                  <p className="mt-2 text-[12px] md:text-[13px]"><span className="text-[#E53935] font-medium">Class time:</span> <span className="text-gray-800 font-semibold">{c.time}</span></p>
                  <p className="mt-3 text-[12px] md:text-[13px] text-gray-500 leading-[1.6]">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. PRICING - LIFT + SHADOW ===== */}
      <section className="bg-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center"><h2 className="text-[28px] md:text-[36px] font-bold"><span className="text-[#2AB7CA]">Our</span> <span className="text-[#E53935]">Pricing</span></h2></div>
          <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {[
              { name: "Baby Class", day: "UGX 250,000", board: "UGX 540,000 Boarding", img: "/pricing_baby.jpg", btn: "bg-[#2AB7CA] hover:bg-[#1A8FA0]", desc: "Half-day mornings for toddlers, with play, songs and a healthy snack." },
              { name: "Middle / Top", day: "UGX 250,000", board: "UGX 540,000 Boarding", img: "/pricing_middle.jpg", btn: "bg-[#E53935] hover:bg-[#C62828]", desc: "Full school days with lessons, outdoor play, lunch and a rest time." },
              { name: "Primary P1-P5", day: "UGX 280k-320k", board: "UGX 560k-600k Boarding", img: "/pricing_p1p5.jpg", btn: "bg-[#2AB7CA] hover:bg-[#1A8FA0]", desc: "Full school days plus after-school club, homework support and a monthly progress report." },
              { name: "Primary P6-P7", day: "UGX 350,000", board: "UGX 630,000 Boarding", img: "/pricing_p6p7.jpg", btn: "bg-[#E53935] hover:bg-[#C62828]", desc: "Our complete programme with extended hours, exam prep, and holiday camps." },
            ].map((p: any) => (
              <div key={p.name} className="group bg-[#EAF7F9] text-center pb-6 flex flex-col rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                <div className="pt-6 pb-4 px-4">
                  <h4 className="text-[#111827] text-[16px] font-medium group-hover:text-[#2AB7CA] transition-colors">{p.name}</h4>
                  <p className="mt-3"><span className="text-[#1A8FA0] text-[20px] font-extrabold">{p.day}</span><span className="text-gray-500 text-[11px]"> / term - Day</span></p>
                  <p className="text-[#111827] text-[12px] font-bold mt-1">{p.board}</p>
                </div>
                <div className="w-full h-[160px] bg-gray-200 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: `url('${p.img}')`}}></div>
                <div className="px-4 pt-4 flex-1 flex flex-col">
                  <p className="text-gray-500 text-[12px] leading-[1.5]">{p.desc}</p>
                  <div className="mt-auto pt-6"><a href="/apply" className={`inline-flex items-center justify-center ${p.btn} text-white text-[12px] font-medium px-6 py-3 rounded-full transition-all hover:scale-105`}>Apply</a></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 7. BLOG - ZOOM + DATE POP ===== */}
      <section className="bg-[#EAF7F9] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-[30px] md:text-[38px] font-bold"><span className="text-[#2AB7CA]">Recent</span> <span className="text-[#E53935]">Blog</span></h2>
            <p className="text-gray-500 text-[12px] md:text-[13px] mt-3 max-w-xl mx-auto">Tips, news and ideas for parents from our teachers and classrooms.</p>
          </div>
          <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Skills To Develop Your Child's Memory", desc: "Simple games and daily routines that help young children remember more, from songs to picture cards.", img: "/blog_memory.jpg", date: "27", month: "January" },
              { title: "Why Play Is Serious Learning", desc: "Why short, playful lessons work better for four-year-olds than long sessions at a desk.", img: "/blog_play.jpg", date: "27", month: "January" },
              { title: "Rainy Day Activities At Home", desc: "Ideas for rainy days: quiet crafts and counting games you can set up at home in five minutes.", img: "/blog_rainy.jpg", date: "27", month: "January" },
            ].map((b: any) => (
              <div key={b.title} className="group bg-white overflow-hidden flex flex-col rounded-2xl transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                <div className="relative w-full h-[240px] bg-gray-200 bg-cover bg-center overflow-hidden">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[800ms] group-hover:scale-110" style={{backgroundImage: `url('${b.img}')`}}></div>
                  <div className="absolute bottom-0 left-0 bg-[#E53935] text-white px-3 py-2 text-center min-w-[50px] transition-transform duration-300 group-hover:scale-110">
                    <p className="text-[14px] font-bold leading-none">{b.date}</p>
                    <p className="text-[10px] mt-1">{b.month}</p>
                  </div>
                </div>
                <div className="p-5 md:p-6 flex-1 flex flex-col">
                  <h4 className="text-[#111827] font-medium text-[14px] md:text-[15px] leading-[1.4] group-hover:text-[#2AB7CA] transition-colors">{b.title}</h4>
                  <p className="text-gray-500 text-[12px] mt-3 leading-[1.6]">{b.desc}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <a href="/blog" className="inline-flex items-center justify-center bg-[#E53935] hover:bg-[#C62828] text-white text-[11px] font-medium px-4 py-2 rounded-full transition-all hover:scale-105">Read More →</a>
                    <div className="flex items-center gap-3 text-[11px]"><span className="text-[#1A8FA0]">Admin</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}