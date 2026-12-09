import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpLeft,
  Bot,
  BookOpen,
  Check,
  ChevronDown,
  Code2,
  Cpu,
  Facebook,
  GraduationCap,
  Layers3,
  MessageCircle,
  Play,
  Quote,
  Send,
  Sparkles,
  Terminal,
  Users,
  WandSparkles,
  Youtube,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

const heroImage = "/assets/ahmed-elsaka-hero.png";
const phone = "01095798483";
const whatsappUrl = `https://wa.me/20${phone.slice(1)}`;

const navItems = [
  { label: "الرئيسية", href: "#home" },
  { label: "عن المهندس", href: "#about" },
  { label: "المسارات", href: "#tracks" },
  { label: "المجتمع", href: "#community" },
];

const tracks = [
  {
    number: "01",
    icon: Code2,
    eyebrow: "الأساس القوي",
    title: "برمجة من الصفر",
    text: "نفكّر صح قبل ما نكتب كود. أساسيات البرمجة، الخوارزميات، وحل المشكلات بطريقة بسيطة وقابلة للتطبيق.",
    tags: ["Logic", "Python", "Problem Solving"],
    accent: "cyan",
  },
  {
    number: "02",
    icon: Bot,
    eyebrow: "مستقبل مش بعيد",
    title: "الذكاء الاصطناعي",
    text: "نحوّل الفضول لفهم حقيقي: من فكرة الـ AI إلى أدوات ومشروعات تساعد الطالب يشوف الصورة الكبيرة.",
    tags: ["AI Basics", "Data", "Future Skills"],
    accent: "violet",
  },
  {
    number: "03",
    icon: WandSparkles,
    eyebrow: "اتعلم بالتجربة",
    title: "مشروعات عملية",
    text: "كل مفهوم له تطبيق. نبني مشروعات صغيرة تكبر مع الطالب وتحوّل المعرفة لإنجاز يفتخر به.",
    tags: ["Build", "Create", "Showcase"],
    accent: "lime",
  },
];

const benefits = [
  "شرح واضح بدون تعقيد أو حفظ أعمى",
  "متابعة مستمرة وخطوات تعليمية مرتبة",
  "تطبيق عملي يثبت المعلومة",
  "مجتمع من الطلاب يشجّعك تكمل",
];

const communityItems = [
  { icon: Play, title: "محاضرات وشروحات", text: "محتوى يوصّل الفكرة ويخلي المعلومة أسهل." },
  { icon: BookOpen, title: "ملخصات ومراجعات", text: "ترتيب سريع يساعدك تراجع بثقة قبل أي اختبار." },
  { icon: Terminal, title: "واجبات وتطبيق", text: "كل خطوة بتتحول لممارسة حقيقية بإيدك." },
];

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ kicker, title, description, align = "right" }: { kicker: string; title: string; description: string; align?: "right" | "center" }) {
  return (
    <div className={`section-heading ${align === "center" ? "section-heading--center" : ""}`}>
      <span className="eyebrow"><span className="eyebrow-dot" /> {kicker}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(useTransform(tiltY, [-100, 100], [4, -4]), { stiffness: 180, damping: 24 });
  const rotateY = useSpring(useTransform(tiltX, [-100, 100], [-5, 5]), { stiffness: 180, damping: 24 });

  useEffect(() => {
    const sections = navItems.map((item) => document.querySelector(item.href)).filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55%", threshold: [0.1, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleTilt = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    tiltX.set(event.clientX - (rect.left + rect.width / 2));
    tiltY.set(event.clientY - (rect.top + rect.height / 2));
  };

  return (
    <div className="site-shell" dir="rtl">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-noise" />

      <header className="topbar">
        <a className="brand" href="#home" aria-label="العودة للرئيسية">
          <span className="brand-mark"><span>&lt;</span><span>/</span><span>&gt;</span></span>
          <span className="brand-copy"><strong>أحمد السقا</strong><small>مدرس برمجة وذكاء اصطناعي</small></span>
        </a>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="التنقل الرئيسي">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={activeSection === item.href.slice(1) ? "active" : ""} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={whatsappUrl} target="_blank" rel="noreferrer">ابدأ رحلتك <ArrowUpLeft size={16} /></a>
        <button className="menu-toggle" aria-label="فتح القائمة" onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
      </header>

      <main>
        <section id="home" className="hero-section section-pad">
          <div className="container hero-layout">
            <div className="hero-copy">
              <Reveal>
                <div className="status-pill"><span className="pulse-dot" /> التسجيل مفتوح لطلاب أولى ثانوي <span className="spark"></span></div>
              </Reveal>
              <Reveal delay={0.08}>
                <h1>المستقبل <span className="line-accent">بيتبني.</span><br /><span className="outline-word">وإنت بطله.</span></h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="hero-lead">مع <strong>مستر أحمد السقا، مدرس البرمجة والذكاء الاصطناعي</strong>، البرمجة والذكاء الاصطناعي مش مواد صعبة — دي أدوات تخليك تفكّر، تبتكر، وتصنع مكانك في المستقبل.</p>
              </Reveal>
              <Reveal delay={0.23}>
                <div className="hero-actions">
                  <a className="button button-primary" href="#tracks">اكتشف المسارات <ArrowLeft size={17} /></a>
                  <a className="button button-ghost" href={whatsappUrl} target="_blank" rel="noreferrer"><span className="button-play"><Play size={13} fill="currentColor" /></span> احجز مكانك</a>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="hero-proof">
                  <div className="avatar-stack"><span>أ</span><span>م</span><span>ي</span><span>+</span></div>
                  <div><strong>+14,000 طالب</strong><small>في المجتمع التعليمي</small></div>
                  <span className="proof-divider" />
                  <div className="rating"><span>★★★★★</span><small>تعلم بيحبّه الطلاب</small></div>
                </div>
              </Reveal>
            </div>

            <motion.div className="hero-visual-wrap" style={{ rotateX, rotateY, transformPerspective: 1200 }} onMouseMove={handleTilt} onMouseLeave={() => { tiltX.set(0); tiltY.set(0); }}>
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <motion.div className="hero-art-card" initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
                <img src={heroImage} alt="المدرس أحمد السقا مع روبوت تعليمي" />
                <div className="image-shine" />
                <div className="floating-chip chip-top"><Cpu size={14} /><span>AI / 2026</span></div>
                <div className="floating-chip chip-bottom"><span className="chip-dot" /> <span>Learning in motion</span></div>
              </motion.div>
              <motion.div className="code-float code-float-one" animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><span>const</span> future = <b>true</b>;</motion.div>
              <motion.div className="code-float code-float-two" animate={{ y: [0, 9, 0], rotate: [0, -2, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}><span>while</span> (curious) {'{'} learn(); {'}'}</motion.div>
              <div className="corner-mark corner-mark-one" /><div className="corner-mark corner-mark-two" />
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about"><span>انزل لتكتشف</span><ChevronDown size={16} /></a>
        </section>

        <section id="about" className="about-section section-pad">
          <div className="container about-grid">
            <Reveal className="about-statement">
              <span className="section-index">01 / عن المهندس</span>
              <h2>المعلّم الحقيقي<br /><span>يخلّي الصعب سهل.</span></h2>
              <p>مستر أحمد السقا مدرس برمجة وذكاء اصطناعي، مؤمن إن كل طالب عنده قدرة يخلق حاجة مختلفة. دوره مش بس يشرح المعلومة — دوره يفتح لك الباب عشان تكتشف إمكانياتك.</p>
              <div className="signature-line"><span>Ahmed Elsaka</span><i /></div>
            </Reveal>
            <Reveal delay={0.12} className="about-panel">
              <div className="panel-glow" />
              <div className="panel-topline"><span>teaching_philosophy.exe</span><span>01:24:26</span></div>
              <div className="terminal-content"><span className="terminal-prompt">&gt;</span><p>التعلّم مش حفظ كود.<br /><em>التعلّم إنك تعرف تبني.</em></p></div>
              <div className="terminal-tags"><span><Check size={13} /> تبسيط</span><span><Check size={13} /> تطبيق</span><span><Check size={13} /> إبداع</span></div>
              <div className="scanline" />
            </Reveal>
          </div>
        </section>

        <section id="tracks" className="tracks-section section-pad">
          <div className="container">
            <Reveal><SectionHeading kicker="المسارات التعليمية" title="اختار طريقك. وإحنا نبني معاك." description="مسارات مصممة عشان تاخدك من أول سطر كود لحد أول مشروع تحط عليه اسمك." /></Reveal>
            <div className="tracks-list">
              {tracks.map((track, index) => {
                const Icon = track.icon;
                return (
                  <Reveal key={track.number} delay={index * 0.08} className={`track-card track-${track.accent}`}>
                    <span className="track-number">{track.number}</span>
                    <div className="track-icon"><Icon size={25} strokeWidth={1.7} /></div>
                    <div className="track-body"><span className="track-eyebrow">{track.eyebrow}</span><h3>{track.title}</h3><p>{track.text}</p><div className="tag-row">{track.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
                    <ArrowUpLeft className="track-arrow" size={22} />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="metrics-section">
          <div className="container metrics-row">
            <Reveal className="metric metric-featured"><span className="metric-icon"><Users size={19} /></span><strong>14.1K</strong><span>عضو في مجتمع البرمجة والذكاء الاصطناعي</span></Reveal>
            <Reveal delay={0.08} className="metric"><strong>100%</strong><span>شرح عملي قابل للتطبيق</span></Reveal>
            <Reveal delay={0.16} className="metric"><strong>∞</strong><span>فضولك هو البداية</span></Reveal>
            <div className="metrics-code">{'<'} future /{'>'}</div>
          </div>
        </section>

        <section id="community" className="community-section section-pad">
          <div className="container community-layout">
            <Reveal className="community-copy"><span className="section-index">02 / المجتمع</span><SectionHeading kicker="مش لوحدك في الرحلة" title="مكان تلاقي فيه الإجابة… والحماس كمان." description="جروب البرمجة والذكاء الاصطناعي مع مستر أحمد السقا مساحة عامة لكل طالب عايز يتعلم، يسأل، ويشارك تقدمه مع ناس شبهه." /><a className="button button-primary" href="https://www.facebook.com/" target="_blank" rel="noreferrer">انضم للمجتمع <Facebook size={17} /></a></Reveal>
            <div className="community-cards">
              {communityItems.map((item, index) => { const Icon = item.icon; return <Reveal key={item.title} delay={index * 0.1} className="community-card"><span className="community-card-icon"><Icon size={18} /></span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="card-index">0{index + 1}</span></Reveal>; })}
              <Reveal delay={0.28} className="community-quote"><Quote size={28} /><p>كل سؤال بتسأله هو خطوة أقرب إنك تفهم أكتر.</p><span>— مستر أحمد السقا</span></Reveal>
            </div>
          </div>
        </section>

        <section className="benefits-section section-pad">
          <div className="container benefits-grid">
            <Reveal className="benefits-title"><span className="section-index">03 / التجربة</span><h2>اتعلم بطريقة<br /><span>تحسّها شبهك.</span></h2><p>مش بنقيس نجاحك بعدد الساعات. بنقيسه باللحظة اللي تقول فيها: أنا فهمت… وعرفت أعمل.</p></Reveal>
            <Reveal delay={0.1} className="benefits-list"><div className="benefits-list-top"><span>what_you_get</span><span>04 points</span></div>{benefits.map((benefit, index) => <div className="benefit-row" key={benefit}><span className="benefit-num">0{index + 1}</span><span>{benefit}</span><Check size={17} /></div>)}</Reveal>
          </div>
        </section>

        <section className="cta-section section-pad">
          <div className="container cta-card">
            <div className="cta-grid-lines" />
            <div className="cta-copy"><span className="eyebrow"><span className="eyebrow-dot" /> جاهز تبدأ؟</span><h2>اكتب أول سطر<br /><span>في مستقبلك.</span></h2><p>ابعتلنا رسالة. خليك قريب من المجتمع. وخلي أول مشروع ليك يبدأ النهارده.</p><div className="cta-actions"><a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">تواصل على واتساب <MessageCircle size={17} /></a><a className="text-link" href={`tel:${phone}`}>أو اتصل مباشرة <ArrowLeft size={15} /></a></div></div>
            <motion.div className="cta-orb" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }}><div className="orb-inner"><Zap size={32} /></div></motion.div>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-inner"><div className="footer-brand"><span className="brand-mark"><span>&lt;</span><span>/</span><span>&gt;</span></span><div><strong>أحمد السقا</strong><small>مدرس البرمجة والذكاء الاصطناعي</small></div></div><div className="footer-socials"><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18} /></a><a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={18} /></a><a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a><a href={`tel:${phone}`} className="footer-phone">{phone}</a></div><span className="footer-copy">© 2026 — صمّم مستقبلك.</span></div></footer>
    </div>
  );
}
