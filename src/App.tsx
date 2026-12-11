import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleUserRound,
  Instagram,
  Leaf,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

const fallbackImage =
  "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1000&q=85";

const products = [
  {
    name: "Ceremonial No. 01",
    detail: "First harvest · Uji, Kyoto",
    price: "₹1,890",
    tag: "THE PUREST FORM",
    image: fallbackImage,
    tone: "sage",
  },
  {
    name: "Everyday Ritual",
    detail: "Stone-ground · Daily blend",
    price: "₹1,290",
    tag: "YOUR DAILY RESET",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=85",
    tone: "cream",
  },
  {
    name: "The Ritual Set",
    detail: "Matcha · Chasen · Ceramic bowl",
    price: "₹3,490",
    tag: "A COMPLETE RITUAL",
    image:
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1000&q=85",
    tone: "dark",
  },
];
const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

function Button({
  children,
  secondary = false,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  secondary?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`button ${secondary ? "button-outline" : "button-solid"} ${className}`}
    >
      {children}
      <ArrowUpRight size={16} />
    </button>
  );
}

function Navbar({
  onLogin,
  cartCount,
}: {
  onLogin: () => void;
  cartCount: number;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const listener = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", listener);
    return () => window.removeEventListener("scroll", listener);
  }, []);
  const links = [
    ["Shop", "#shop"],
    ["Our story", "#story"],
    ["The ritual", "#ritual"],
    ["Benefits", "#benefits"],
  ];
  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <a href="#top" className="brand">
        <span className="brand-mark">F.</span>
        <span>
          FUTURE
          <br />
          MATCHA
        </span>
      </a>
      <nav className="desktop-nav">
        {links.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="nav-login" onClick={onLogin}>
          <CircleUserRound size={16} /> Login
        </button>
        <a
          className="cart-link"
          href="#shop"
          aria-label={`Shopping bag, ${cartCount} items`}
        >
          <ShoppingBag size={18} />
          <span>{cartCount}</span>
        </a>
      </div>
      <button
        className="mobile-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X /> : <Menu />}
      </button>
      {mobileOpen && (
        <div className="mobile-menu">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMobileOpen(false)}>
              {label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onLogin();
            }}
          >
            Login / Sign up
          </button>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid"></div>
      <div className="hero-topline">
        <span>JAPANESE ORIGIN / MODERN ENERGY</span>
        <span>EST. 2025 — MADE FOR WHAT'S NEXT</span>
      </div>
      <div className="hero-copy">
        <motion.p
          initial="hidden"
          animate="show"
          variants={reveal}
          className="eyebrow"
        >
          <span className="eyebrow-dot" /> A NEW KIND OF DAILY RITUAL
        </motion.p>
        <motion.h1 initial="hidden" animate="show" variants={reveal}>
          THE FUTURE
          <br />
          IS <em>GREEN.</em>
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="show"
          variants={reveal}
          className="hero-description"
        >
          Ancient Japanese tradition.
          <br />
          Reimagined for a new generation.
        </motion.p>
        <motion.div
          initial="hidden"
          animate="show"
          variants={reveal}
          className="hero-buttons"
        >
          <Button
            onClick={() =>
              document
                .querySelector("#shop")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore matcha
          </Button>
          <a href="#story" className="text-link">
            Discover our story <ArrowDown size={14} />
          </a>
        </motion.div>
      </div>
      <div className="hero-art" aria-label="Matcha bowl visual">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="orbit-label">
          01 / PURE
          <br />
          BY NATURE
        </div>
        <div className="matcha-sphere">
          <div className="sphere-shine"></div>
          <div className="sphere-swirl"></div>
        </div>
        <div className="hero-art-caption">
          <span>抹茶</span>
          <span>
            STONE-GROUND
            <br />
            IN SMALL BATCHES
          </span>
        </div>
        <div className="vertical-note">
          A MOMENT OF STILLNESS IN A WORLD IN MOTION
        </div>
      </div>
      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
        <span>01 — 05</span>
      </div>
      <div className="hero-stamp">
        <Sparkles size={14} /> 100% ORGANIC
        <br />
        JAPANESE MATCHA
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i}>
            SLOW DOWN. WAKE UP. <i>STAY GREEN.</i> <b>✳</b>{" "}
          </span>
        ))}
      </div>
    </div>
  );
}

function Products({ onAdd }: { onAdd: () => void }) {
  return (
    <section className="section shop-section" id="shop">
      <div className="section-head">
        <div>
          <p className="eyebrow dark-eyebrow">01 / THE COLLECTION</p>
          <h2>
            PURE ENERGY.
            <br />
            <em>ZERO</em> COMPROMISE.
          </h2>
        </div>
        <div className="section-aside">
          <p>
            Thoughtfully sourced. Slowly stone-ground.
            <br />
            Made to move with your everyday.
          </p>
          <a href="#ritual" className="text-link dark-link">
            Find your ritual <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="product-grid">
        {products.map((p, i) => (
          <motion.article
            className={`product-card ${p.tone}`}
            key={p.name}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={reveal}
            transition={{ delay: i * 0.12 }}
          >
            <div className="product-image">
              <img src={p.image} alt={p.name} />
              <span className="product-tag">{p.tag}</span>
              <button
                className="quick-add"
                onClick={onAdd}
                aria-label={`Add ${p.name} to bag`}
              >
                <Plus size={20} />
              </button>
            </div>
            <div className="product-meta">
              <div>
                <h3>{p.name}</h3>
                <p>{p.detail}</p>
              </div>
              <strong>{p.price}</strong>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="micro-note">
        SMALL BATCHES. BIG GREEN ENERGY. <span>ALL PRICES IN INR</span>
      </p>
    </section>
  );
}

function Story() {
  return (
    <section className="story-section" id="story">
      <div className="story-image">
        <img
          src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1400&q=85"
          alt="A quiet matcha preparation moment"
        />
        <div className="image-index">
          KYOTO, JAPAN
          <br />
          35°00' N — 135°46' E
        </div>
      </div>
      <div className="story-copy">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> 02 / OUR PHILOSOPHY
        </p>
        <h2>
          ROOTED IN
          <br />
          TRADITION.
          <br />
          <em>DESIGNED FOR</em>
          <br />
          TOMORROW.
        </h2>
        <p className="story-body">
          From the mist-covered tea fields of Japan to your daily ritual, we
          bring centuries of craftsmanship into a more considered matcha
          experience.
        </p>
        <p className="story-body muted">
          No shortcuts. No noise. Just vibrant, beautifully balanced matcha —
          made for the pace of modern life.
        </p>
        <a href="#ritual" className="text-link">
          The art of slowing down <ArrowUpRight size={15} />
        </a>
        <div className="story-kanji">余白</div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    {
      icon: <Zap />,
      n: "01",
      title: "CLEAN ENERGY",
      desc: "A naturally caffeinated lift to bring a little more intention to your day.",
    },
    {
      icon: <Sparkles />,
      n: "02",
      title: "ANTIOXIDANT RICH",
      desc: "Whole-leaf goodness with naturally occurring catechins in every scoop.",
    },
    {
      icon: <Leaf />,
      n: "03",
      title: "CALM FOCUS",
      desc: "Matcha contains L-theanine, an amino acid associated with relaxed attention.",
    },
    {
      icon: <Minus />,
      n: "04",
      title: "DAILY RITUAL",
      desc: "A few mindful minutes. A better rhythm. Your moment, your way.",
    },
  ];
  return (
    <section className="benefits-section" id="benefits">
      <div className="benefits-heading">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> 03 / WHY MATCHA
        </p>
        <h2>
          FEEL THE
          <br />
          <em>DIFFERENCE.</em>
        </h2>
        <p>
          Good things happen when you make
          <br />
          space for a better kind of energy.
        </p>
      </div>
      <div className="benefit-list">
        {items.map((b) => (
          <article className="benefit-row" key={b.n}>
            <span className="benefit-number">{b.n}</span>
            <span className="benefit-icon">{b.icon}</span>
            <div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </div>
            <ArrowUpRight className="benefit-arrow" />
          </article>
        ))}
      </div>
    </section>
  );
}

function Ritual() {
  const steps = [
    {
      n: "01",
      title: "SCOOP",
      desc: "Add 1–2 grams of matcha into your favourite bowl.",
      img: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=900&q=85",
    },
    {
      n: "02",
      title: "WHISK",
      desc: "Add warm water. Whisk in a W motion until a fine foam forms.",
      img: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=900&q=85",
    },
    {
      n: "03",
      title: "ENJOY",
      desc: "Sip it straight or pour over milk. Make it yours.",
      img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=85",
    },
  ];
  
  return (
    <section className="ritual-section section" id="ritual">
      <div className="ritual-title">
        <p className="eyebrow dark-eyebrow">04 / THE METHOD</p>
        <h2>
          MAKE EVERY MOMENT
          <br />A <em>RITUAL.</em>
        </h2>
        <p>Three simple steps. A little more presence.</p>
      </div>
      <div className="ritual-grid">
        {steps.map((s, i) => (
          <motion.article
            className="ritual-card"
            key={s.n}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={reveal}
            transition={{ delay: i * 0.12 }}
          >
            <div className="ritual-photo">
              <img
                src={s.img}
                alt={`${s.title.toLowerCase()} matcha preparation`}
              />
              <span>{s.n}</span>
            </div>
            <div className="ritual-card-copy">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function MainCTA({ onLogin }: { onLogin: () => void }) {
  return (
    <section className="main-cta">
      <div className="cta-orb"></div>
      <div className="cta-content">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE
        </p>
        <h2>
          YOUR NEW RITUAL
          <br />
          <em>STARTS NOW.</em>
        </h2>
        <p>
          Discover a better way to energise your everyday.
          <br />
          One scoop at a time.
        </p>
        <div className="cta-actions">
          <Button
            onClick={() =>
              document
                .querySelector("#shop")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Shop matcha
          </Button>
          <Button secondary onClick={onLogin}>
            Join the movement
          </Button>
        </div>
      </div>
      <span className="cta-side">FUTURE / NATURE / YOU</span>
      <span className="cta-big-type">GREEN</span>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section className="newsletter" id="contact">
      <div>
        <p className="eyebrow dark-eyebrow">A NOTE FROM THE GREEN SIDE</p>
        <h2>
          STAY IN THE <em>GREEN.</em>
        </h2>
        <p>Fresh drops, slower rituals, and good energy in your inbox.</p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (email.trim()) {
            setSent(true);
            setEmail("");
          }
        }}
      >
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" aria-label="Subscribe">
          <ArrowUpRight />
        </button>
        {sent && (
          <span className="success-message">
            <Check size={14} /> You're on the list. Welcome to the green side.
          </span>
        )}
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="#top" className="brand footer-brand">
          <span className="brand-mark">F.</span>
          <span>
            FUTURE
            <br />
            MATCHA
          </span>
        </a>
        <p>
          GOOD ENERGY.
          <br />
          <em>GREEN FUTURE.</em>
        </p>
        <div className="footer-links">
          <a href="#shop">Shop</a>
          <a href="#story">Our story</a>
          <a href="#ritual">The ritual</a>
          <a href="#contact">Contact</a>
        </div>
        <a
          className="social-link"
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
        >
          INSTAGRAM <Instagram size={15} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 FUTURE MATCHA. ALL RIGHTS RESERVED.</span>
        <span>MADE WITH INTENTION · FROM INDIA, WITH LOVE</span>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (open) {
      setMessage("");
    }
  }, [open]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(
      mode === "login"
        ? "Demo login form submitted. Connect Supabase to enable real authentication."
        : "Account details captured for this demo. Connect Supabase to create accounts.",
    );
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="auth-modal"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
          >
            <button
              className="modal-close"
              onClick={onClose}
              aria-label="Close"
            >
              <X />
            </button>
            <div className="modal-mark">F.</div>
            <p className="eyebrow">YOUR DAILY RESET</p>
            <h2 id="auth-title">
              {mode === "login" ? "WELCOME BACK." : "JOIN THE GREEN."}
            </h2>
            <p className="modal-sub">
              {mode === "login"
                ? "Your matcha journey continues here."
                : "Create an account. Make room for a new ritual."}
            </p>
            <form onSubmit={submit}>
              {mode === "signup" && (
                <label>
                  Full name
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </label>
              )}
              <label>
                Email address
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                />
              </label>
              {mode === "login" && (
                <div className="remember-row">
                  <label>
                    <input type="checkbox" /> Remember me
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setMessage(
                        "Password reset requires a connected authentication provider.",
                      )
                    }
                  >
                    Forgot password?
                  </button>
                </div>
              )}
              <button className="auth-submit" type="submit">
                {mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"}{" "}
                <ArrowUpRight size={16} />
              </button>
              {message && (
                <p className="auth-message" role="status">
                  {message}
                </p>
              )}
            </form>
            <p className="auth-switch">
              {mode === "login"
                ? "New to the ritual?"
                : "Already part of the ritual?"}{" "}
              <button
                onClick={() => {
                  setMode(mode === "login" ? "signup" : "login");
                  setMessage("");
                }}
              >
                {mode === "login" ? "Create an account" : "Log in"}
              </button>
            </p>
            <p className="auth-foot">
              By continuing, you agree to our terms and privacy policy.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [authOpen, setAuthOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  return (
    <div className="app-shell">
      <Navbar onLogin={() => setAuthOpen(true)} cartCount={cartCount} />
      <main>
        <Hero />
        <Marquee />
        <Products onAdd={() => setCartCount((c) => c + 1)} />
        <Story />
        <Benefits />
        <Ritual />
        <MainCTA onLogin={() => setAuthOpen(true)} />
        <Newsletter />
      </main>
      <Footer />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
