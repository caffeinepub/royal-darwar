import {
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  QrCode,
  Truck,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";

const WA_LINK =
  "https://wa.me/918507328191?text=Hello%20Royal%20Darwar%2C%20I%20want%20to%20place%20an%20order";
const MAPS_URL =
  "https://maps.google.com/maps?q=I-183+Paharpur+Road+Metiabruz+Kolkata+700024&output=embed";

const menuItems = [
  {
    id: 1,
    name: "Chicken Biryani",
    desc: "Slow-cooked fragrant basmati rice layered with tender chicken, saffron & royal spices",
    price: "\u20b9100",
    emoji: "\ud83c\udf5b",
  },
  {
    id: 2,
    name: "Egg Roll",
    desc: "Crispy golden paratha rolled with spiced egg, fresh onions, green chutney & a touch of masala",
    price: "\u20b935",
    emoji: "\ud83c\udf2f",
  },
  {
    id: 3,
    name: "Combo: Biryani + Campa",
    desc: "Our signature Chicken Biryani paired with a refreshing chilled Campa Cola \u2014 the royal feast",
    price: "\u20b9100",
    emoji: "\ud83c\udf5b\ud83e\udd64",
  },
];

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Order", href: "#order" },
  { label: "Payment", href: "#payment" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "oklch(10% 0 0)" }}>
      {/* STICKY NAVBAR */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "oklch(10% 0 0 / 0.97)" : "transparent",
          borderBottom: scrolled
            ? "1px solid oklch(75% 0.13 85 / 0.25)"
            : "none",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            className="flex items-center gap-2"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <img
              src="/assets/generated/royal-darwar-logo-transparent.dim_400x400.png"
              alt="Royal Darwar Logo"
              className="w-10 h-10 object-contain"
            />
            <span
              className="font-cinzel text-xl font-bold tracking-wider"
              style={{ color: "var(--gold)" }}
            >
              Royal Darwar
            </span>
          </button>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  data-ocid={`nav.${link.label.toLowerCase()}.link`}
                  onClick={() => scrollToSection(link.href)}
                  className="font-cinzel text-base tracking-widest transition-colors duration-200 hover:text-gold"
                  style={{
                    color: "oklch(97% 0 0)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="nav.order.button"
                className="flex items-center gap-1.5 px-4 py-1.5 rounded font-cinzel text-base font-semibold gold-btn"
              >
                <SiWhatsapp size={16} />
                Order Now
              </a>
            </li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden p-2"
            style={{ color: "var(--gold)" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            className="md:hidden px-4 pb-4 pt-2"
            style={{
              backgroundColor: "oklch(10% 0 0 / 0.98)",
              borderBottom: "1px solid oklch(75% 0.13 85 / 0.3)",
            }}
          >
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                    onClick={() => scrollToSection(link.href)}
                    className="font-cinzel text-lg tracking-widest w-full text-left py-2"
                    style={{ color: "var(--gold)" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded font-cinzel text-base font-semibold gold-btn w-full justify-center"
                >
                  <SiWhatsapp size={18} />
                  Order on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section
        id="hero"
        data-ocid="hero.section"
        className="relative min-h-screen flex items-center justify-center text-center px-4"
        style={{
          backgroundImage:
            "url('/assets/generated/biryani-hero.dim_1200x700.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, oklch(5% 0 0 / 0.65) 0%, oklch(5% 0 0 / 0.75) 60%, oklch(10% 0 0) 100%)",
          }}
        />
        <div
          className="absolute inset-4 sm:inset-8 pointer-events-none"
          style={{
            border: "1px solid oklch(75% 0.13 85 / 0.2)",
            borderRadius: "2px",
          }}
        />

        <div className="relative z-10 flex flex-col items-center gap-5 animate-fade-up">
          <img
            src="/assets/generated/royal-darwar-logo-transparent.dim_400x400.png"
            alt="Royal Darwar"
            className="w-40 h-40 sm:w-48 sm:h-48 object-contain drop-shadow-2xl"
            style={{ filter: "drop-shadow(0 0 30px oklch(75% 0.13 85 / 0.5))" }}
          />

          <div>
            <p
              className="font-cinzel text-sm tracking-[0.4em] uppercase mb-2"
              style={{ color: "oklch(95% 0 0)" }}
            >
              Est. Kolkata
            </p>
            <h1
              className="font-cinzel text-6xl sm:text-8xl font-black tracking-wide"
              style={{
                color: "var(--gold-bright)",
                textShadow:
                  "0 0 40px oklch(75% 0.13 85 / 0.6), 0 2px 4px rgba(0,0,0,0.8)",
              }}
            >
              Royal Darwar
            </h1>
            <div className="mt-3 flex items-center justify-center gap-3">
              <span
                style={{
                  height: "1px",
                  width: "40px",
                  background: "var(--gold-dim)",
                }}
              />
              <p
                className="font-lato text-lg sm:text-2xl tracking-[0.25em] uppercase font-light"
                style={{ color: "oklch(97% 0 0)" }}
              >
                Fresh &ndash; Premium &ndash; Biryani
              </p>
              <span
                style={{
                  height: "1px",
                  width: "40px",
                  background: "var(--gold-dim)",
                }}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero.primary_button"
              className="flex items-center gap-2 px-7 py-3 rounded-sm text-base font-semibold gold-btn"
            >
              <SiWhatsapp size={20} />
              Order on WhatsApp
            </a>
            <button
              type="button"
              data-ocid="hero.secondary_button"
              onClick={() => scrollToSection("#menu")}
              className="flex items-center gap-2 px-7 py-3 rounded-sm text-base gold-outline-btn"
            >
              View Menu
            </button>
          </div>
        </div>

        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          style={{ color: "oklch(95% 0 0)" }}
        >
          <div className="flex flex-col items-center gap-1 animate-bounce">
            <span className="text-sm font-cinzel tracking-widest">SCROLL</span>
            <svg
              width="16"
              height="10"
              viewBox="0 0 16 10"
              fill="none"
              aria-label="Scroll down"
              role="img"
            >
              <title>Scroll down</title>
              <path
                d="M1 1l7 8 7-8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* MENU SECTION */}
      <section
        id="menu"
        data-ocid="menu.section"
        className="py-20 px-4 section-alt-bg"
      >
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            title="Our Menu"
            subtitle="Crafted with royal spices, served with love"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {menuItems.map((item, i) => (
              <div
                key={item.id}
                data-ocid={`menu.item.${i + 1}`}
                className="menu-card rounded-sm p-6 flex flex-col gap-4"
              >
                <div className="text-5xl text-center">{item.emoji}</div>
                <div>
                  <h3
                    className="font-cinzel text-xl font-bold mb-2"
                    style={{ color: "var(--gold)" }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "oklch(97% 0 0)" }}
                  >
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-auto pt-2">
                  <span
                    className="font-cinzel text-2xl font-bold"
                    style={{ color: "var(--gold-bright)" }}
                  >
                    {item.price}
                  </span>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`menu.order.button.${i + 1}`}
                    className="px-4 py-2 rounded-sm text-sm font-cinzel font-semibold gold-btn"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ORDER SECTION */}
      <section
        id="order"
        data-ocid="order.section"
        className="py-20 px-4 section-bg"
      >
        <div className="max-w-xl mx-auto text-center">
          <SectionHeader
            title="Place Your Order"
            subtitle="Fresh, hot & delivered to your door"
          />

          <div
            className="mt-10 p-8 rounded-sm"
            style={{
              backgroundColor: "oklch(14% 0.025 145)",
              border: "1px solid oklch(75% 0.13 85 / 0.3)",
            }}
          >
            <p
              className="font-lato text-xl mb-2"
              style={{ color: "oklch(97% 0 0)" }}
            >
              We prepare fresh on every order
            </p>
            <p
              className="font-lato text-base mb-8"
              style={{ color: "oklch(95% 0 0)" }}
            >
              Tap below to send your order via WhatsApp &mdash; we&apos;ll
              confirm within minutes!
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="order.primary_button"
              className="inline-flex items-center gap-3 px-10 py-4 rounded-sm text-lg font-semibold whatsapp-btn font-cinzel"
            >
              <SiWhatsapp size={24} />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* PAYMENT SECTION */}
      <section
        id="payment"
        data-ocid="payment.section"
        className="py-20 px-4 section-alt-bg"
      >
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            title="Payment Options"
            subtitle="Safe, simple & convenient"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
            <div
              className="rounded-sm p-6 flex flex-col items-center gap-4 text-center"
              style={{
                backgroundColor: "oklch(14% 0.025 145)",
                border: "1px solid oklch(75% 0.13 85 / 0.35)",
              }}
            >
              <div
                className="w-32 h-32 flex items-center justify-center rounded-sm"
                style={{
                  border: "2px dashed oklch(75% 0.13 85 / 0.5)",
                  backgroundColor: "oklch(12% 0.02 145)",
                }}
              >
                <QrCode size={56} style={{ color: "var(--gold)" }} />
              </div>
              <div>
                <h3
                  className="font-cinzel text-lg font-bold mb-2"
                  style={{ color: "var(--gold)" }}
                >
                  UPI Payment
                </h3>
                <p
                  className="text-base mb-3"
                  style={{ color: "oklch(97% 0 0)" }}
                >
                  Scan to Pay
                </p>
                <div
                  className="inline-block px-4 py-2 rounded-sm text-sm font-mono tracking-wider"
                  style={{
                    backgroundColor: "oklch(10% 0 0)",
                    border: "1px solid oklch(75% 0.13 85 / 0.4)",
                    color: "var(--gold-bright)",
                  }}
                >
                  royaldarwar@upi
                </div>
              </div>
            </div>

            <div
              className="rounded-sm p-6 flex flex-col items-center gap-4 text-center"
              style={{
                backgroundColor: "oklch(14% 0.025 145)",
                border: "1px solid oklch(75% 0.13 85 / 0.35)",
              }}
            >
              <div
                className="w-32 h-32 flex items-center justify-center rounded-sm"
                style={{
                  border: "2px dashed oklch(75% 0.13 85 / 0.5)",
                  backgroundColor: "oklch(12% 0.02 145)",
                }}
              >
                <Truck size={56} style={{ color: "var(--gold)" }} />
              </div>
              <div>
                <h3
                  className="font-cinzel text-lg font-bold mb-2"
                  style={{ color: "var(--gold)" }}
                >
                  Cash on Delivery
                </h3>
                <p className="text-base" style={{ color: "oklch(97% 0 0)" }}>
                  Pay when your order arrives
                </p>
                <p className="text-sm mt-2" style={{ color: "oklch(95% 0 0)" }}>
                  No advance required
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* LOCATION SECTION */}
      <section
        id="location"
        data-ocid="location.section"
        className="py-20 px-4 section-bg"
      >
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Find Us"
            subtitle="Come visit our royal kitchen"
          />

          <div className="mt-10 flex flex-col gap-6">
            <div className="flex items-start gap-3">
              <MapPin
                size={22}
                style={{
                  color: "var(--gold)",
                  flexShrink: 0,
                  marginTop: "2px",
                }}
              />
              <p
                className="font-lato text-lg"
                style={{ color: "oklch(97% 0 0)" }}
              >
                I-183, Paharpur Road, Metiabruz, Kolkata &ndash; 700024
              </p>
            </div>

            <div
              className="w-full overflow-hidden rounded-sm"
              style={{
                border: "2px solid oklch(75% 0.13 85 / 0.5)",
                height: "400px",
              }}
              data-ocid="location.map_marker"
            >
              <iframe
                src={MAPS_URL}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Royal Darwar Location"
              />
            </div>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* CONTACT SECTION */}
      <section
        id="contact"
        data-ocid="contact.section"
        className="py-20 px-4 section-alt-bg"
      >
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            title="Contact Us"
            subtitle="We'd love to hear from you"
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <a
              href="tel:+918507328191"
              data-ocid="contact.phone.link"
              className="contact-card flex flex-col items-center gap-3 p-6 rounded-sm text-center"
            >
              <Phone size={32} style={{ color: "var(--gold)" }} />
              <div>
                <p
                  className="font-cinzel text-sm tracking-widest mb-1"
                  style={{ color: "oklch(95% 0 0)" }}
                >
                  PHONE
                </p>
                <p
                  className="font-lato text-base font-bold"
                  style={{ color: "var(--gold-bright)" }}
                >
                  +91 8507328191
                </p>
              </div>
            </a>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact.whatsapp.link"
              className="contact-card flex flex-col items-center gap-3 p-6 rounded-sm text-center"
            >
              <MessageCircle size={32} style={{ color: "#25d366" }} />
              <div>
                <p
                  className="font-cinzel text-sm tracking-widest mb-1"
                  style={{ color: "oklch(95% 0 0)" }}
                >
                  WHATSAPP
                </p>
                <p
                  className="font-lato text-base font-bold"
                  style={{ color: "var(--gold-bright)" }}
                >
                  +91 8507328191
                </p>
              </div>
            </a>

            <div
              className="flex flex-col items-center gap-3 p-6 rounded-sm text-center"
              style={{
                backgroundColor: "oklch(14% 0.025 145)",
                border: "1px solid oklch(75% 0.13 85 / 0.3)",
              }}
            >
              <Clock size={32} style={{ color: "var(--gold)" }} />
              <div>
                <p
                  className="font-cinzel text-sm tracking-widest mb-1"
                  style={{ color: "oklch(95% 0 0)" }}
                >
                  OPEN DAILY
                </p>
                <p
                  className="font-lato text-base font-bold"
                  style={{ color: "var(--gold-bright)" }}
                >
                  11:00 AM &ndash; 3:00 AM
                </p>
                <p className="text-sm mt-1" style={{ color: "oklch(95% 0 0)" }}>
                  Every Day
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="py-8 px-4 text-center"
        style={{
          backgroundColor: "oklch(8% 0 0)",
          borderTop: "1px solid oklch(75% 0.13 85 / 0.2)",
        }}
      >
        <img
          src="/assets/generated/royal-darwar-logo-transparent.dim_400x400.png"
          alt="Royal Darwar"
          className="w-12 h-12 mx-auto mb-3 object-contain opacity-70"
        />
        <p
          className="font-cinzel text-base tracking-widest"
          style={{ color: "var(--gold)" }}
        >
          ROYAL DARWAR
        </p>
        <p
          className="font-lato text-sm mt-1"
          style={{ color: "oklch(97% 0 0)" }}
        >
          Fresh &ndash; Premium &ndash; Biryani
        </p>
        <p
          className="font-lato text-sm mt-4"
          style={{ color: "oklch(80% 0 0)" }}
        >
          &copy; {new Date().getFullYear()} Royal Darwar. All rights reserved.
        </p>
        <p
          className="font-lato text-sm mt-1"
          style={{ color: "oklch(75% 0 0)" }}
        >
          Built with &#10084;&#65039; using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--gold-dim)" }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

function GoldDivider() {
  return (
    <div className="flex items-center justify-center py-2 overflow-hidden">
      <div
        style={{
          height: "1px",
          flex: 1,
          background:
            "linear-gradient(to right, transparent, oklch(75% 0.13 85 / 0.3), transparent)",
        }}
      />
      <span className="px-4 text-xl" style={{ color: "var(--gold)" }}>
        &#10022;
      </span>
      <div
        style={{
          height: "1px",
          flex: 1,
          background:
            "linear-gradient(to right, transparent, oklch(75% 0.13 85 / 0.3), transparent)",
        }}
      />
    </div>
  );
}

function SectionHeader({
  title,
  subtitle,
}: { title: string; subtitle?: string }) {
  return (
    <div className="text-center">
      <h2
        className="font-cinzel text-4xl sm:text-5xl font-bold gold-underline"
        style={{ color: "var(--gold)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-6 font-lato text-base tracking-widest uppercase"
          style={{ color: "oklch(97% 0 0)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
