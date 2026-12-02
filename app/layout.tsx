"use client";
import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  
  const nav = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/facilities", label: "Facilities" },
    { href: "/classes", label: "Classes" },
    { href: "/teachers", label: "Teachers" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <header className="sticky top-0 z-[100] bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 flex items-center justify-between h-[88px] md:h-[104px]">
        <Link href="/" className="flex items-center gap-4 shrink-0">
          <img 
            src="/logo.png" 
            alt="MEDAG Infant and Primary" 
            className="w-[58px] h-[58px] md:w-[76px] md:h-[76px] object-contain"
          />
          <div className="leading-[1.1]">
            <p className="font-black text-[14px] md:text-[18px] tracking-tight text-[#E53935] leading-none">MEDAG INFANT AND PRIMARY</p>
            <p className="font-bold text-[9px] md:text-[11px] tracking-[0.15em] text-gray-500 mt-1">MAKING A DIFFERENCE • KIGULU-IGANGA</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-[15px] font-bold tracking-tight transition-all pb-1 border-b-2 ${
                isActive(n.href)
                  ? "text-[#E53935] border-[#E53935]"
                  : "text-[#141A33] border-transparent hover:text-[#E53935] hover:border-[#E53935]/30"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link href="/apply" className="bg-[#E53935] hover:bg-[#C62828] text-white px-8 py-3.5 rounded-full font-black text-[14px] shadow-md hover:scale-105 transition-all">
            Apply Now
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden w-11 h-11 rounded-full bg-[#FDECEC] border flex items-center justify-center text-[20px]">☰</button>
      </div>

      {open && (
        <div className="lg:hidden border-t bg-white px-4 py-6 space-y-1 shadow-xl">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block py-3 px-4 rounded-full text-[15px] font-bold ${isActive(n.href) ? "bg-[#E53935] text-white" : "bg-[#FDECEC] text-[#141A33]"}`}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/apply" onClick={() => setOpen(false)} className="block mt-4 bg-[#E53935] text-white text-center py-4 rounded-full font-black text-[15px]">Apply Now</Link>
        </div>
      )}
    </header>
  );
}

function MapSection() {
  return (
    <div className="bg-white border-t">
      <div className="bg-[#FDECEC] py-3 text-center border-b px-4">
        <p className="text-[9px] md:text-[10px] font-black tracking-[0.2em] text-gray-500 leading-4">FIND US - KIGULU, IGANGA DISTRICT - 3K BODA FROM IGANGA TOWN - VAN 130K-150K WITH MATRON</p>
      </div>
      <iframe 
        src="https://www.google.com/maps?q=Kigulu%20Iganga%20Uganda&z=14&output=embed" 
        width="100%" 
        height="320" 
        style={{border:0}} 
        loading="lazy"
        className="h-[280px] md:h-[320px]"
      ></iframe>
    </div>
  );
}

function Footer() {
  // EXACTLY SAME AS HEADER + Apply - NO Programs, NO Fees, NO class details
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/facilities", label: "Facilities" },
    { href: "/classes", label: "Classes" },
    { href: "/teachers", label: "Teachers" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
    { href: "/apply", label: "Apply" },
  ];

  return (
    <footer className="bg-[#2AB7CA] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        {/* 1 - LOGO + CONTACT (merged - no duplicate Contact column) */}
        <div>
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="MEDAG Infant and Primary - Kigulu Iganga"
              className="w-14 h-14 rounded-full bg-white object-contain p-1 shadow-md shrink-0"
            />
            <div className="leading-tight text-[#E53935]">
              <p className="font-black text-[15px] leading-[1.1]">MEDAG</p>
              <p className="text-[11px] font-bold leading-[1.2]">INFANT AND PRIMARY<br />Kigulu, Iganga</p>
            </div>
          </Link>
          <p className="text-[12px] text-white/90 mt-4 leading-6">
            Making a Difference • Kigulu-Iganga<br />
            Baby to P7 - Day & Boarding<br />
            Kigulu, Iganga - 3k Boda from Town<br />
            Van with Matron<br />
            MTN 0782198528
          </p>
          <p className="mt-4 text-[11px] font-bold bg-white/15 inline-block px-3 py-1.5 rounded-full">
            🎓 Admission FREE 2026
          </p>
        </div>

        {/* 2 - QUICK LINKS - 2 COLUMNS, NO ARROWS */}
        <div>
          <h4 className="font-black text-[11px] tracking-widest">QUICK LINKS</h4>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[13px] text-white/90">
            {quickLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hover:text-white hover:font-bold transition-all w-fit"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* 3 - SUBSCRIBE / APPLY */}
        <div>
          <h4 className="font-black text-[11px] tracking-widest">STAY UPDATED</h4>
          <p className="text-[12px] text-white/85 mt-4 leading-6">
            Fashion Show, MDD, Sports Day, PLE results.
          </p>
          <div className="mt-4 flex">
            <input placeholder="Enter email" className="bg-white/15 placeholder:text-white/60 px-4 py-2.5 rounded-l-full text-[12px] flex-1 outline-none border border-white/20" />
            <button className="bg-[#E53935] hover:bg-[#C62828] px-4 py-2.5 rounded-r-full font-bold text-[12px] transition-colors">Subscribe</button>
          </div>
          <Link href="/apply" className="inline-block mt-4 bg-[#E53935] hover:bg-[#C62828] px-5 py-2.5 rounded-full font-black text-[11px] transition-all hover:scale-105">Apply FREE</Link>
          <div className="mt-4 flex gap-2">
            <a href="https://wa.me/256782198528" className="w-9 h-9 bg-white/15 hover:bg-white hover:text-[#2AB7CA] rounded-full flex items-center justify-center transition-all">💬</a>
            <a href="tel:+256782198528" className="w-9 h-9 bg-white/15 hover:bg-white hover:text-[#2AB7CA] rounded-full flex items-center justify-center transition-all">📞</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-[10px] text-white/80 px-4">
        © 2026 MEDAG Infant and Primary - Kigulu Iganga • MTN 0782198528 • Admission FREE 2026 • Baby to P7 • Day & Boarding
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white">
        <Header />
        {children}
        <MapSection />
        <Footer />
      </body>
    </html>
  );
}