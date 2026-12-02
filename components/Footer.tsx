import Link from "next/link";

export default function Footer() {
  // EXACTLY as Header - no Programs
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Classes & Fees", href: "/classes" },
    { label: "Facilities", href: "/facilities" },
    { label: "Teachers", href: "/teachers" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
    { label: "Apply", href: "/apply" },
  ];

  return (
    <footer className="bg-[#2AB7CA] text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* 1 - LOGO + ABOUT */}
        <div>
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="MEDAG Infant and Primary School - Kigulu Iganga"
              className="w-14 h-14 rounded-full bg-white object-contain p-1 shadow-md shrink-0"
            />
            <div className="leading-tight">
              <p className="font-black text-[15px] leading-[1.1]">MEDAG</p>
              <p className="text-[11px] font-bold opacity-90 leading-[1.2]">INFANT AND PRIMARY<br />Kigulu, Iganga</p>
            </div>
          </Link>
          <p className="mt-5 text-[12px] text-white/90 leading-6">
            Making A Difference — Baby to P7, Day & Boarding.
            Safe, colorful, God-fearing school in Kigulu.
          </p>
          <p className="mt-4 text-[12px] font-bold bg-white/15 inline-block px-3 py-1.5 rounded-full">
            🎓 Admission FREE 2026
          </p>
        </div>

        {/* 2 - QUICK LINKS - EXACTLY AS HEADER */}
        <div>
          <h4 className="font-bold text-[14px] tracking-wide">Quick Links</h4>
          <div className="mt-5 flex flex-col gap-2.5 text-[12px]">
            {quickLinks.map((l) => (
              <Link
                key={l.href + l.label}
                href={l.href}
                className="text-white/85 hover:text-white hover:translate-x-1 transition-all w-fit"
              >
                → {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* 3 - CONTACT - NO CLASS DETAILS / NO PRICES */}
        <div>
          <h4 className="font-bold text-[14px] tracking-wide">Contact Us</h4>
          <div className="mt-5 space-y-3 text-[12px] text-white/90 leading-5">
            <p>📍 Kigulu, Iganga District<br /><span className="text-white/70">3k Boda from Iganga Town</span></p>
            <p>📞 <a href="tel:+256782198528" className="font-bold hover:underline">MTN 0782198528</a></p>
            <p>🚌 Van with Matron<br /><span className="text-white/70">Safe daily routes</span></p>
            <p>☪️ Islam Embraced<br /><span className="text-white/70">Hijab allowed • Halal meals</span></p>
          </div>
          <Link
            href="/apply"
            className="inline-block mt-5 bg-[#E53935] hover:bg-[#C62828] text-white font-bold text-[12px] px-5 py-2.5 rounded-full transition-all hover:scale-105"
          >
            Apply FREE 2026 →
          </Link>
        </div>

        {/* 4 - SUBSCRIBE */}
        <div>
          <h4 className="font-bold text-[14px] tracking-wide">Subscribe</h4>
          <p className="text-[12px] text-white/85 mt-5 leading-5">
            Get updates — Fashion Show, MDD, Sports Day, PLE results.
          </p>
          <form className="mt-4 flex" onSubmit={(e) => e.preventDefault()}>
            <input
              placeholder="Enter email"
              type="email"
              className="bg-white/15 placeholder:text-white/60 px-4 py-3 rounded-l-full text-[12px] flex-1 outline-none border border-white/20"
            />
            <button className="bg-[#E53935] hover:bg-[#C62828] px-5 py-3 rounded-r-full font-bold text-[12px] transition-colors">
              Subscribe
            </button>
          </form>
          <div className="mt-6 flex gap-2">
            <a href="https://wa.me/256782198528" target="_blank" aria-label="WhatsApp" className="w-9 h-9 bg-white/15 hover:bg-white hover:text-[#2AB7CA] rounded-full flex items-center justify-center transition-all">💬</a>
            <a href="tel:+256782198528" aria-label="Call" className="w-9 h-9 bg-white/15 hover:bg-white hover:text-[#2AB7CA] rounded-full flex items-center justify-center transition-all">📞</a>
            <a href="/contact" aria-label="Contact" className="w-9 h-9 bg-white/15 hover:bg-white hover:text-[#2AB7CA] rounded-full flex items-center justify-center transition-all">📘</a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 mt-12 pt-6">
        <div className="max-w-7xl mx-auto px-6 text-center text-[11px] text-white/80">
          <p>© 2026 MEDAG Infant and Primary School - Kigulu, Iganga - MTN 0782198528 - FREE Admission 2026 - Day & Boarding - Baby to P7</p>
        </div>
      </div>
    </footer>
  );
}