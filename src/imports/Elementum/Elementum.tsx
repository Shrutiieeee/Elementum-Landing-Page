import { useState, useEffect, useRef, ReactNode } from "react";
import svgPaths from "./svg-cijn584fe8";
import imgEllipse255 from "./5c4934d651abfb2be4e3e1e0e4f702b126987e68.png";
import imgEllipse256 from "./78ceffc0445048d6d762cc52227f09a679ca9c3a.png";
import imgEllipse262 from "./5819dc06b8e2e4ce906ae5fca16119d26228f7fa.png";
import imgEllipse257 from "./74176cd57a6895a7b1348a427f24889081dcbc18.png";
import imgEllipse258 from "./f7b9e9fa583ae42ee0da50a9a399802c5f00d78f.png";
import imgEllipse259 from "./d25b5ff8487f0d7b47711d08c52c0411d3ba31cb.png";
import imgEllipse260 from "./6523f9baeec6ecddc3fd29e6430cf6398a3830b6.png";
import imgEllipse261 from "./86b7dc518784f79274b4856e8a01947c9704673c.png";
import imgRectangle661 from "./31418271b7c65c567c9557ff3ba45f6a65e976c8.png";
import imgInvertedComma1 from "./6795500ea9ab598489dcac542ef18c505d3ed7b3.png";
import imgInvertedComma3 from "./6795500ea9ab598489dcac542ef18c505d3ed7b3.png";
import imgEllipse263 from "./6adbf69511da836173e1e49425cd5b01b991e0f1.png";
import imgEllipse267 from "./8ff031797fb724d0d279eefdfb40d9bc0613289d.png";
import imgEllipse268 from "./c7e27c25d7272694505b31decd7729d1e1effcf8.png";
import imgEllipse266 from "./55f52949b0287cc028e4583e9bbc25082b588b4b.png";
import imgEllipse270 from "./229de78a119e183e44bb358da09b1dd705b511e0.png";
import imgEllipse269 from "./bbd0eba127242b260eae31abba5e304056f62159.png";
import imgEllipse264 from "./4afceb198d28809ec09eaedc7163a613fccaab84.png";
import imgEllipse265 from "./2f50f4479ba894f7c5020c2da72cd50d65b40293.png";
import imgImage348 from "./da7717ef2f3a21b6e13dc4d9c4b346bc9b5a7682.png";
import imgImage349 from "./3ddf828267cb844171aaad94b1f6da3e7949acbd.png";

interface ServiceRowProps {
  subtitleLine1: string;
  subtitleLine2?: string;
  title: ReactNode;
}

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

function PagesName({ onItemClick }: { onItemClick?: () => void }) {
  const handleClick = (id: string) => {
    scrollToSection(id);
    if (onItemClick) {
      onItemClick();
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 font-['Satoshi:Medium',sans-serif] text-[16px] text-black whitespace-nowrap" data-name="pages name">
      <p onClick={() => handleClick("home")} className="cursor-pointer hover:opacity-75 transition-opacity text-center">Home</p>
      <p onClick={() => handleClick("studio")} className="cursor-pointer hover:opacity-75 transition-opacity">Studio</p>
      <p onClick={() => handleClick("services")} className="cursor-pointer hover:opacity-75 transition-opacity">Services</p>
      <p onClick={() => handleClick("contact")} className="cursor-pointer hover:opacity-75 transition-opacity">Contact</p>
      <p onClick={() => handleClick("testimonials")} className="cursor-pointer hover:opacity-75 transition-opacity">FAQ`s</p>
    </div>
  );
}

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white relative z-50 border-b border-gray-100" data-name="navbar">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-[100px] flex items-center justify-between">
        {/* Logo */}
        <p onClick={() => scrollToSection("home")} className="font-['Gerbil',sans-serif] text-[24px] leading-[38px] text-black cursor-pointer hover:opacity-85 transition-opacity">
          Elementum
        </p>

        {/* Desktop Links */}
        <div className="hidden md:block">
          <PagesName />
        </div>

        {/* Hamburger Menu Icon */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex flex-col justify-between w-[45px] h-[10.5px] cursor-pointer focus:outline-none"
          aria-label="Toggle Menu"
          data-name="Component 126"
        >
          <span className={`w-full h-[2px] bg-black transition-transform duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-[4px]" : ""}`} />
          <span className={`w-full h-[2px] bg-black transition-transform duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-[4.5px]" : ""}`} />
        </button>
      </div>

      {/* Mobile Links Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white w-full border-t border-gray-100 py-6 px-6 shadow-lg absolute left-0 top-[100px] z-50">
          <PagesName onItemClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </nav>
  );
}

function Image() {
  return (
    <div className="w-full mt-12 md:mt-24 relative" data-name="image">
      {/* Mobile grid/flex cluster */}
      <div className="flex flex-wrap justify-center gap-4 px-6 md:hidden">
        <div className="size-20 sm:size-24 rounded-full overflow-hidden border-2 border-white shadow-md">
          <img alt="" className="size-full object-cover" src={imgEllipse262} />
        </div>
        <div className="size-20 sm:size-24 rounded-full overflow-hidden border-2 border-white shadow-md">
          <img alt="" className="size-full object-cover" src={imgEllipse261} />
        </div>
        <div className="size-20 sm:size-24 rounded-full overflow-hidden border-2 border-white shadow-md">
          <img alt="" className="size-full object-cover" src={imgEllipse255} />
        </div>
        <div className="size-20 sm:size-24 rounded-full overflow-hidden border-2 border-white shadow-md">
          <img alt="" className="size-full object-cover" src={imgEllipse256} />
        </div>
        <div className="size-20 sm:size-24 rounded-full overflow-hidden border-2 border-white shadow-md">
          <img alt="" className="size-full object-cover" src={imgEllipse257} />
        </div>
        <div className="size-20 sm:size-24 rounded-full overflow-hidden border-2 border-white shadow-md">
          <img alt="" className="size-full object-cover" src={imgEllipse258} />
        </div>
        <div className="size-20 sm:size-24 rounded-full overflow-hidden border-2 border-white shadow-md">
          <img alt="" className="size-full object-cover" src={imgEllipse259} />
        </div>
        <div className="size-20 sm:size-24 rounded-full overflow-hidden border-2 border-white shadow-md">
          <img alt="" className="size-full object-cover" src={imgEllipse260} />
        </div>
      </div>

      {/* Desktop wave layout utilizing aspect ratio scaling and percentages */}
      <div className="hidden md:block w-full max-w-[1920px] aspect-[1920/450] relative mx-auto">
        <div className="absolute left-[0%] top-[43%] w-[11.7%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg hover:scale-105 transition-transform duration-300">
          <img alt="" className="size-full object-cover" src={imgEllipse262} />
        </div>
        <div className="absolute left-[8.4%] top-[31%] w-[11.7%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg hover:scale-105 transition-transform duration-300">
          <img alt="" className="size-full object-cover" src={imgEllipse261} />
        </div>
        <div className="absolute left-[26.8%] top-[0%] w-[11.7%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg hover:scale-105 transition-transform duration-300">
          <img alt="" className="size-full object-cover" src={imgEllipse255} />
        </div>
        <div className="absolute left-[33.3%] top-[50%] w-[11.7%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg hover:scale-105 transition-transform duration-300">
          <img alt="" className="size-full object-cover" src={imgEllipse256} />
        </div>
        <div className="absolute left-[48.9%] top-[12%] w-[11.7%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg hover:scale-105 transition-transform duration-300">
          <img alt="" className="size-full object-cover" src={imgEllipse257} />
        </div>
        <div className="absolute left-[57.6%] top-[31%] w-[11.7%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg hover:scale-105 transition-transform duration-300">
          <img alt="" className="size-full object-cover" src={imgEllipse258} />
        </div>
        <div className="absolute left-[71.7%] top-[0%] w-[11.7%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg hover:scale-105 transition-transform duration-300">
          <img alt="" className="size-full object-cover" src={imgEllipse259} />
        </div>
        <div className="absolute left-[84.3%] top-[35%] w-[11.7%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg hover:scale-105 transition-transform duration-300">
          <img alt="" className="size-full object-cover" src={imgEllipse260} />
        </div>
      </div>
    </div>
  );
}

function Head() {
  const headRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (headRef.current) observer.observe(headRef.current);
    return () => observer.disconnect();
  }, []);

  // Inject CSS keyframes once
  useEffect(() => {
    const id = "hero-anim-styles";
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = `
      @keyframes wordRise {
        from { opacity: 0; transform: translateY(32px) skewY(2deg); }
        to   { opacity: 1; transform: translateY(0)    skewY(0deg); }
      }
      @keyframes pillPop {
        0%   { opacity: 0; transform: translateY(24px) scale(0.85); }
        60%  { transform: translateY(-5px) scale(1.07); }
        100% { opacity: 1; transform: translateY(0)    scale(1); }
      }
      @keyframes subtitleFade {
        from { opacity: 0; transform: translateY(18px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .hw { display: inline-block; opacity: 0; }
      .hw.vis { animation: wordRise 0.62s cubic-bezier(0.22,1,0.36,1) forwards; }
      .hp { display: inline-block; opacity: 0; }
      .hp.vis { animation: pillPop 0.72s cubic-bezier(0.34,1.56,0.64,1) forwards; }
      .hs { opacity: 0; }
      .hs.vis { animation: subtitleFade 0.9s ease forwards; }
    `;
    document.head.appendChild(style);
  }, []);

  const v = visible ? " vis" : "";

  return (
    <div ref={headRef} className="w-full flex flex-col items-center text-center relative z-10" data-name="head">
      {/* Title */}
      <h1 className="font-['Gerbil',sans-serif] text-3xl sm:text-5xl md:text-6xl lg:text-[80px] lg:leading-[102px] text-black max-w-5xl">
        <span className={`hw${v}`} style={{ animationDelay: "0ms" }}>The</span>{" "}
        <span
          className={`hw${v} relative inline-block`}
          style={{ animationDelay: "90ms" }}
        >
          thinkers
          <span className="absolute left-0 right-0 -bottom-2 h-[8px] sm:h-[12px] lg:h-[20px] pointer-events-none">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 594.392 55.9889">
              <path d={svgPaths.p2f94aa80} stroke="#FFC250" strokeWidth="6" />
            </svg>
          </span>
        </span>{" "}
        <span className={`hw${v}`} style={{ animationDelay: "180ms" }}>and</span>{" "}
        <br className="hidden lg:inline" />
        <span className={`hw${v}`} style={{ animationDelay: "270ms" }}>doers</span>{" "}
        <span className={`hw${v}`} style={{ animationDelay: "360ms" }}>were</span>{" "}
        <span
          className={`hp${v} bg-[#ffc2ea] px-6 py-1 md:py-2 rounded-full whitespace-nowrap`}
          style={{ animationDelay: "460ms" }}
        >
          changing
        </span>{" "}
        <br className="hidden lg:inline" />
        <span className={`hw${v}`} style={{ animationDelay: "560ms" }}>the</span>{" "}
        <span
          className={`hp${v} bg-[#d7eedd] px-6 py-1 md:py-2 rounded-full whitespace-nowrap`}
          style={{ animationDelay: "650ms" }}
        >
          status
        </span>{" "}
        <span className={`hw${v}`} style={{ animationDelay: "750ms" }}>Quo</span>{" "}
        <span className={`hw${v}`} style={{ animationDelay: "840ms" }}>with</span>
      </h1>

      {/* Subtitle / Description */}
      <div
        className={`hs${v} font-['Satoshi:Regular',sans-serif] text-sm md:text-lg lg:text-[20px] text-black mt-12 max-w-3xl lg:leading-[30px] px-4`}
        style={{ animationDelay: "1000ms" }}
      >
        <p className="mb-0">We are a team of strategists, designers communicators, researchers. Togeather,</p>
        <p className="mb-0">we belive that progress only hghappens when you refuse to play things safe.</p>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 pt-12 md:pt-20 flex flex-col items-center relative" data-name="hero section">
      <Head />
      <Image />
    </div>
  );
}

function Header() {
  return (
    <header id="home" className="relative w-full z-20" data-name="Header">
      <Navbar />
      <HeroSection />
    </header>
  );
}

function Group4() {
  return (
    <div className="flex flex-col items-start text-left">
      <h2 className="font-['Gerbil',sans-serif] text-2xl sm:text-4xl lg:text-[44px] lg:leading-[60px] text-black max-w-xl">
        <span className="relative inline-block">
          Tomorrow
          <span className="absolute left-0 right-0 -bottom-1 h-[6px] lg:h-[12px] pointer-events-none">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 371.188 32.9949">
              <path d={svgPaths.p79cfe80} stroke="#FFC250" strokeWidth="3" />
            </svg>
          </span>
        </span>{" "}
        should <br className="hidden lg:inline" />
        be better than{" "}
        <span className="relative inline-block bg-[#d7eedd] px-6 py-1 rounded-full whitespace-nowrap">
          today
        </span>
      </h2>

      <div className="font-['Satoshi:Regular',sans-serif] text-sm md:text-[18px] lg:text-[20px] text-black mt-6 leading-relaxed max-w-xl">
        <p className="mb-2">We are a team of strategists, designers communicators, researchers.</p>
        <p className="mb-0">Togeather, we belive that progress only happens when you refuse to play things safe.</p>
      </div>

      <div className="flex items-center gap-4 mt-8 cursor-pointer hover:opacity-75 transition-opacity group">
        <span className="font-['Satoshi:Medium',sans-serif] text-[18px] text-black font-medium">Read more</span>
        <div className="w-[100px] sm:w-[144px] h-[8px] relative transition-transform duration-300 group-hover:translate-x-2">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 144.5 7.36396">
            <path d={svgPaths.pb5e1a00} fill="black" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function BodyA() {
  return (
    <div className="w-full" data-name="body a">
      <Group4 />
    </div>
  );
}

function Frame() {
  return (
    <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 relative">
      {/* Soft Glow behind the content */}
      <div className="absolute right-0 top-0 size-[300px] lg:size-[500px] translate-x-16 -translate-y-16 blur-[120px] lg:blur-[180px] bg-red-500/25 rounded-full pointer-events-none z-0" />
      
      {/* Left side text */}
      <div className="w-full lg:w-1/2 relative z-10">
        <BodyA />
      </div>

      {/* Right side circle image */}
      <div className="w-full max-w-[450px] lg:w-[600px] lg:max-w-[600px] aspect-square rounded-full relative z-10 shrink-0" data-name="image 348">
        <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-white shadow-xl">
          <img alt="" className="absolute h-full left-[-25.27%] max-w-none top-[-0.36%] w-[131.65%] object-cover" src={imgImage348} />
        </div>
        
        {/* Red triangle decoration on top right */}
        <div className="absolute -right-4 -top-4 w-[80px] h-[80px] lg:w-[120px] lg:h-[120px] pointer-events-none rotate-[25deg]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 274 267">
            <path d={svgPaths.p1c939600} fill="#FF7171" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Group8() {
  return (
    <div className="flex flex-col items-start text-left">
      <h2 className="font-['Gerbil',sans-serif] text-2xl sm:text-4xl lg:text-[44px] lg:leading-[60px] text-black max-w-xl">
        <span className="relative inline-block bg-[#d7eedd] px-6 py-1 rounded-full whitespace-nowrap">
          See
        </span>{" "}
        how we can <br className="hidden lg:inline" />
        help you{" "}
        <span className="relative inline-block">
          progress
          <span className="absolute left-0 right-0 -bottom-1 h-[6px] lg:h-[12px] pointer-events-none">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 371.188 32.9949">
              <path d={svgPaths.p79cfe80} stroke="#FFC250" strokeWidth="3" />
            </svg>
          </span>
        </span>
      </h2>

      <div className="font-['Satoshi:Regular',sans-serif] text-sm md:text-[18px] lg:text-[20px] text-black mt-6 leading-relaxed max-w-xl">
        <p className="mb-0">We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research.</p>
      </div>

      <div className="flex items-center gap-4 mt-8 cursor-pointer hover:opacity-75 transition-opacity group">
        <span className="font-['Satoshi:Medium',sans-serif] text-[18px] text-black font-medium">Read more</span>
        <div className="w-[100px] sm:w-[144px] h-[8px] relative transition-transform duration-300 group-hover:translate-x-2">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 144.5 7.36396">
            <path d={svgPaths.pb5e1a00} fill="black" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function BodyB() {
  return (
    <div className="w-full" data-name="body b">
      <Group8 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-24 relative">
      {/* Left side circle image */}
      <div className="w-full max-w-[450px] lg:w-[600px] lg:max-w-[600px] aspect-square rounded-full relative z-10 shrink-0" data-name="image 348">
        <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-white shadow-xl">
          <img alt="" className="absolute h-full left-[-14.68%] max-w-none top-[-0.33%] w-[150.04%] object-cover" src={imgImage349} />
        </div>
        
        {/* Red triangle decoration bottom left */}
        <div className="absolute -left-6 -bottom-6 w-[80px] h-[80px] lg:w-[120px] lg:h-[120px] pointer-events-none rotate-[-45deg]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 274 267">
            <path d={svgPaths.p1c939600} fill="#FF7171" />
          </svg>
        </div>
      </div>

      {/* Right side text */}
      <div className="w-full lg:w-1/2 relative z-10">
        <BodyB />
      </div>
    </div>
  );
}

function Features() {
  return (
    <section id="studio" className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 flex flex-col gap-24 md:gap-40 relative z-20" data-name="Features">
      <Frame />
      <Frame1 />
    </section>
  );
}

function Heading() {
  return (
    <div className="w-full flex flex-col items-start relative mb-12 md:mb-16" data-name="heading">
      <h2 className="font-['Gerbil',sans-serif] text-3xl sm:text-5xl md:text-6xl lg:text-[80px] lg:leading-[94px] text-black text-left">
        What we <span className="relative inline-block bg-[#d7eedd] px-6 py-1 rounded-full whitespace-nowrap">can</span><br className="hidden lg:inline" />
        <span className="relative inline-block">
          offer
          <span className="absolute left-0 right-0 -bottom-1 h-[10px] lg:h-[20px] pointer-events-none">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 371.188 32.9949">
              <path d={svgPaths.p79cfe80} stroke="#FFC250" strokeWidth="3" />
            </svg>
          </span>
        </span>{" "}
        you!
      </h2>
    </div>
  );
}

function ServiceRow({ subtitleLine1, subtitleLine2, title }: ServiceRowProps) {
  return (
    <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between py-10 border-b border-neutral-300 gap-6 group hover:bg-neutral-50/50 px-4 transition-colors duration-300 relative">
      {/* Left side: Subtitle */}
      <div className="font-['Satoshi:Regular',sans-serif] text-[16px] md:text-[20px] lg:text-[24px] leading-snug text-neutral-600 md:w-1/4">
        <p className="mb-0">{subtitleLine1}</p>
        {subtitleLine2 && <p className="mb-0">{subtitleLine2}</p>}
      </div>

      {/* Middle: Title */}
      <div className="font-['Gerbil',sans-serif] text-xl sm:text-3xl md:text-[38px] lg:text-[44px] text-black leading-tight flex-1 md:px-8 relative flex items-center">
        {title}
      </div>

      {/* Right side: Arrow */}
      <div className="w-[60px] md:w-[81px] h-[15px] relative shrink-0 transition-transform duration-300 group-hover:translate-x-2">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 14.7279">
          <path d={svgPaths.pc725a00} fill="black" />
        </svg>
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 relative z-20" data-name="Services">
      <Heading />
      <div className="w-full flex flex-col mt-8">
        <ServiceRow
          subtitleLine1="Office of multiple"
          subtitleLine2="interest content"
          title="Colaborative & partnership"
        />
        <ServiceRow
          subtitleLine1="The hanger US Air force"
          subtitleLine2="digital experimental"
          title="We talk about our weight"
        />
        <ServiceRow
          subtitleLine1="Delta faucet content,"
          subtitleLine2="social, digital"
          title={
            <span className="relative inline-block pr-12 lg:pr-40 w-full md:w-auto">
              Piloting digital confidence
              {/* Overlapping Group Image Circle */}
              <span className="absolute -top-4 right-0 lg:left-[430px] lg:-top-[40px] rounded-full size-16 lg:size-[160px] overflow-hidden pointer-events-none border-2 lg:border-4 border-white shadow-lg z-10 block">
                <img alt="" className="absolute h-[123.75%] left-[-38.95%] max-w-none top-0 w-[165%] object-cover" src={imgRectangle661} />
              </span>
            </span>
          }
        />
      </div>
    </section>
  );
}

function Comma() {
  return (
    <div className="flex gap-1 opacity-20 pointer-events-none" data-name="comma">
      <div className="h-[49px] w-[32px]">
        <img alt="" className="size-full object-contain" src={imgInvertedComma1} />
      </div>
      <div className="h-[49px] w-[32px]">
        <img alt="" className="size-full object-contain" src={imgInvertedComma1} />
      </div>
    </div>
  );
}

function Comma1() {
  return (
    <div className="flex gap-1 opacity-20 pointer-events-none rotate-180" data-name="comma">
      <div className="h-[49px] w-[32px]">
        <img alt="" className="size-full object-contain" src={imgInvertedComma3} />
      </div>
      <div className="h-[49px] w-[32px]">
        <img alt="" className="size-full object-contain" src={imgInvertedComma3} />
      </div>
    </div>
  );
}

function Msg() {
  return (
    <div className="relative w-full max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl 2xl:max-w-3xl bg-[rgba(215,238,221,0.3)] rounded-[40px] md:rounded-[60px] px-8 py-12 md:px-16 md:py-16 text-center z-10" data-name="msg">
      {/* Text block centered with absolute quotes positioned in padding area */}
      <div className="relative font-['Satoshi:Regular',sans-serif] text-[16px] sm:text-xl md:text-[24px] text-black leading-relaxed max-w-2xl mx-auto px-10 md:px-14">
        {/* Opening Quote */}
        <span className="absolute left-0 top-0 text-[48px] md:text-[72px] font-serif text-[#A9D8B9] leading-none select-none">
          “
        </span>
        
        <p className="mb-0 text-center">
          Elementum delivered the site with inthe timeline as they requested. Inthe end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.
        </p>
        
        {/* Closing Quote */}
        <span className="absolute right-0 bottom-0 text-[48px] md:text-[72px] font-serif text-[#A9D8B9] leading-none select-none">
          ”
        </span>
      </div>
    </div>
  );
}

function Head1() {
  return (
    <div className="w-full flex flex-col items-center text-center relative mb-12 md:mb-16" data-name="head">
      <h2 className="font-['Gerbil',sans-serif] text-3xl sm:text-4xl lg:text-[44px] lg:leading-[54px] text-black text-center">
        <span className="relative inline-block bg-[#d7eedd] px-6 py-1 rounded-full whitespace-nowrap">
          What our customer
        </span><br className="hidden lg:inline" />
        says{" "}
        <span className="relative inline-block">
          About Us
          <span className="absolute left-0 right-0 -bottom-1 h-[10px] lg:h-[20px] pointer-events-none">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 371.188 32.9949">
              <path d={svgPaths.p79cfe80} stroke="#FFC250" strokeWidth="3" />
            </svg>
          </span>
        </span>
      </h2>
    </div>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 relative z-20 flex flex-col items-center" data-name="Testimonials">
      <Head1 />
      
      <div className="w-full relative min-h-[600px] flex items-center justify-center">
        {/* Floating Avatars (Desktop only) */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          {/* Left Side Avatars */}
          <div className="absolute left-[10%] top-[40px] size-[90px] rounded-full overflow-hidden border-4 border-white shadow-md hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <img alt="" className="size-full object-cover" src={imgEllipse263} />
          </div>
          <div className="absolute left-[4%] top-[480px] size-[90px] rounded-full overflow-hidden border-4 border-white shadow-md hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <img alt="" className="size-full object-cover" src={imgEllipse267} />
          </div>
          <div className="absolute left-[13%] top-[240px] size-[140px] rounded-full overflow-hidden border-4 border-white shadow-md hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <img alt="" className="size-full object-cover" src={imgEllipse268} />
          </div>
          <div className="absolute left-[5%] top-[210px] size-[55px] rounded-full overflow-hidden border-4 border-white shadow-md hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <img alt="" className="size-full object-cover" src={imgEllipse266} />
          </div>
          
          {/* Right Side Avatars */}
          <div className="absolute right-[12%] top-[40px] size-[100px] rounded-full overflow-hidden border-4 border-white shadow-md hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <img alt="" className="size-full object-cover" src={imgEllipse270} />
          </div>
          <div className="absolute right-[2%] top-[340px] size-[190px] rounded-full overflow-hidden border-4 border-white shadow-md hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <img alt="" className="size-full object-cover" src={imgEllipse269} />
          </div>
          <div className="absolute right-[24%] top-[100px] size-[65px] rounded-full overflow-hidden border-4 border-white shadow-md hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <img alt="" className="size-full object-cover" src={imgEllipse264} />
          </div>
          <div className="absolute right-[18%] top-[230px] size-[80px] rounded-full overflow-hidden border-4 border-white shadow-md hover:scale-105 transition-transform duration-300 pointer-events-auto">
            <img alt="" className="size-full object-cover" src={imgEllipse265} />
          </div>
        </div>
        
        {/* Quote Bubble */}
        <Msg />
      </div>
      
      {/* Mobile/Tablet Avatars (Flex Row under the Quote Bubble) */}
      <div className="flex flex-wrap justify-center gap-4 mt-12 lg:hidden px-6">
        <div className="size-16 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img alt="" className="size-full object-cover" src={imgEllipse263} />
        </div>
        <div className="size-16 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img alt="" className="size-full object-cover" src={imgEllipse267} />
        </div>
        <div className="size-16 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img alt="" className="size-full object-cover" src={imgEllipse268} />
        </div>
        <div className="size-16 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img alt="" className="size-full object-cover" src={imgEllipse266} />
        </div>
        <div className="size-16 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img alt="" className="size-full object-cover" src={imgEllipse270} />
        </div>
        <div className="size-16 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img alt="" className="size-full object-cover" src={imgEllipse269} />
        </div>
        <div className="size-16 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img alt="" className="size-full object-cover" src={imgEllipse264} />
        </div>
        <div className="size-16 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img alt="" className="size-full object-cover" src={imgEllipse265} />
        </div>
      </div>
    </section>
  );
}

function Button() {
  return (
    <button className="bg-black hover:bg-neutral-800 transition-colors h-[72px] px-10 rounded-full mt-10 text-white font-['Satoshi:Bold',sans-serif] text-[18px] flex items-center justify-center cursor-pointer shadow-md" data-name="button">
      Subscribe Now
    </button>
  );
}

function Subsribe() {
  return (
    <div className="w-full flex flex-col items-center text-center max-w-4xl mx-auto px-6 relative z-10" data-name="subsribe">
      <h2 className="font-['Gerbil',sans-serif] text-3xl sm:text-5xl md:text-6xl lg:text-[80px] leading-tight text-black">
        Subscribe to <br />
        our newsletter
      </h2>
      <p className="font-['Satoshi:Regular',sans-serif] text-base sm:text-lg lg:text-[20px] text-black mt-6">
        To make your stay special and even more memorable
      </p>
      <Button />
    </div>
  );
}

function FooterCta() {
  return (
    <footer id="contact" className="w-full bg-[#d7eedd] pt-24 pb-12 relative z-20 overflow-hidden" data-name="footer+CTA">
      {/* Purple semicircle decoration (Ellipse 739) */}
      <div className="absolute right-[-40px] bottom-[15%] w-[180px] h-[180px] lg:w-[244px] lg:h-[244px] pointer-events-none z-0">
        <div className="rotate-120 size-full">
          <div className="relative size-full">
            <div className="absolute bottom-0 left-0 right-0 top-1/2">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 243.998 121.999">
                <path d={svgPaths.p711c400} fill="#934CEC" id="Ellipse 739" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Red Waves (Vector 2519) */}
      <div className="absolute left-[30%] top-0 w-[120px] h-[90px] lg:w-[163px] lg:h-[121px] pointer-events-none z-0 opacity-60 lg:opacity-100">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 177.777 123">
          <path d={svgPaths.paeee00} fill="#FF6D6D" id="Vector 2519" />
        </svg>
      </div>
      <div className="absolute left-[38%] top-0 w-[120px] h-[90px] lg:w-[163px] lg:h-[121px] pointer-events-none z-0 opacity-60 lg:opacity-100">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 177.777 123">
          <path d={svgPaths.paeee00} fill="#FF6D6D" id="Vector 2519" />
        </svg>
      </div>

      {/* Newsletter signup */}
      <Subsribe />
      
      {/* Divider */}
      <div className="w-full max-w-7xl mx-auto px-6 mt-20">
        <hr className="border-black/10" />
      </div>
      
      {/* Links Grid */}
      <div className="w-full max-w-7xl mx-auto px-6 mt-16 grid grid-cols-2 md:grid-cols-4 gap-10 relative z-10 text-left">
        {/* Company */}
        <div className="flex flex-col gap-4">
          <h3 className="font-['Gerbil',sans-serif] text-[18px] text-black font-semibold">Company</h3>
          <div className="font-['Satoshi:Regular',sans-serif] text-[16px] text-black flex flex-col gap-2 items-start">
            <span onClick={() => scrollToSection("home")} className="hover:opacity-75 transition-opacity cursor-pointer">Home</span>
            <span onClick={() => scrollToSection("studio")} className="hover:opacity-75 transition-opacity cursor-pointer">Studio</span>
            <span onClick={() => scrollToSection("services")} className="hover:opacity-75 transition-opacity cursor-pointer">Services</span>
            <span onClick={() => scrollToSection("testimonials")} className="hover:opacity-75 transition-opacity cursor-pointer">Testimonials</span>
          </div>
        </div>

        {/* Terms & Policies */}
        <div className="flex flex-col gap-4">
          <h3 className="font-['Gerbil',sans-serif] text-[18px] text-black font-semibold">Terms & Policies</h3>
          <div className="font-['Satoshi:Regular',sans-serif] text-[16px] text-black flex flex-col gap-2">
            <a href="#" className="hover:opacity-75 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-75 transition-opacity">Terms & Conditions</a>
            <a href="#" className="hover:opacity-75 transition-opacity">Explore</a>
            <a href="#" className="hover:opacity-75 transition-opacity">Accesibility</a>
          </div>
        </div>

        {/* Follow Us */}
        <div className="flex flex-col gap-4">
          <h3 className="font-['Gerbil',sans-serif] text-[18px] text-black font-semibold">Follow Us</h3>
          <div className="font-['Satoshi:Regular',sans-serif] text-[16px] text-black flex flex-col gap-2">
            <a href="#" className="hover:opacity-75 transition-opacity">Instagram</a>
            <a href="#" className="hover:opacity-75 transition-opacity">LinkedIn</a>
            <a href="#" className="hover:opacity-75 transition-opacity">Youtube</a>
            <a href="#" className="hover:opacity-75 transition-opacity">Twitter</a>
          </div>
        </div>

        {/* Address / Contact */}
        <div className="flex flex-col gap-4">
          <h3 className="font-['Gerbil',sans-serif] text-[18px] text-black font-semibold">Terms & Policies</h3>
          <div className="font-['Friends:Regular',sans-serif] text-[16px] text-black flex flex-col gap-2">
            <p className="mb-0">1498w Fluton ste, STE</p>
            <p className="mb-0">2D Chicgo, IL 63867.</p>
            <p className="mt-2 mb-0">(123) 456789000</p>
            <p className="mb-0">info@elementum.com</p>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="w-full text-center mt-20 font-['Satoshi:Regular',sans-serif] text-[14px] text-black px-6">
        <p>©2023 Elementum. All rights reserved</p>
      </div>
    </footer>
  );
}

export default function Elementum() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-white relative w-full min-h-screen overflow-x-hidden" data-name="Elementum">
      
      {/* BACKGROUND DECORATIVE SVGS (Desktop only) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
        
        {/* Winding line top (Vector 2517) */}
        <div className="absolute left-[20%] top-[1000px] w-[75%] max-w-[1440px] aspect-[1440/700] opacity-40">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1466.63 730.594">
            <g filter="url(#filter0_d_1_176)">
              <path d={svgPaths.p35c24140} stroke="#FF6D6D" strokeWidth="5" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="730.594" id="filter0_d_1_176" width="1466.63" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="16" />
                <feGaussianBlur stdDeviation="6" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_176" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_176" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>

        {/* Winding line bottom (Vector 2517) */}
        <div className="absolute left-[10%] top-[2400px] w-[75%] max-w-[1440px] aspect-[1440/700] opacity-40">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1466.63 730.594">
            <g filter="url(#filter0_d_1_176_2)">
              <path d={svgPaths.p35c24140} stroke="#FF6D6D" strokeWidth="5" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="730.594" id="filter0_d_1_176_2" width="1466.63" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="16" />
                <feGaussianBlur stdDeviation="6" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_176" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_176" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>

        {/* Black line near hero (Vector 2511) */}
        <div className="absolute left-[-20px] top-[400px] w-[76px] h-[347px] rotate-[10deg] opacity-75">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 354.819 84.001">
            <path d={svgPaths.p39b9a700} stroke="#0E0E0E" strokeWidth="8" />
          </svg>
        </div>

        {/* Red line near hero (Vector 2510) */}
        <div className="absolute left-[20px] top-[410px] w-[77px] h-[358px] rotate-[-5deg] opacity-75">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 365.82 85.0007">
            <path d={svgPaths.p33bc7540} stroke="#FF7171" strokeWidth="8" />
          </svg>
        </div>

        {/* Soft pink triangle near header (Polygon 2) */}
        <div className="absolute left-[8%] top-[1200px] w-[274px] h-[267px] opacity-65">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 237.291 200.25">
            <path d={svgPaths.p232fd680} fill="#FF7171" id="Polygon 2" />
          </svg>
        </div>

        {/* Soft pink triangle near services (Polygon 2) */}
        <div className="absolute left-[30%] top-[2500px] w-[274px] h-[267px] opacity-65">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 237.291 200.25">
            <path d={svgPaths.p232fd680} fill="#FF7171" id="Polygon 2" />
          </svg>
        </div>

      </div>

      {/* MAIN DOCUMENT SECTIONS IN FLOW */}
      <Header />
      <Features />
      <Services />
      <Testimonials />
      <FooterCta />

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => scrollToSection("home")}
          className="fixed bottom-8 right-8 z-50 size-14 rounded-full bg-black text-white shadow-xl flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-neutral-900 active:scale-95 border border-white/10 hover:shadow-[0_12px_24px_rgba(0,0,0,0.3)] group animate-fade-in-up"
          aria-label="Scroll to top"
        >
          <div className="animate-bounce-slow">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="size-5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
          </div>
        </button>
      )}
    </div>
  );
}
