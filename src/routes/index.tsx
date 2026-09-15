import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { menu, type MenuItem } from "@/data/menu";
import { siteConfig, buildWhatsAppLink } from "@/config/site";

const logoAsset = { url: "/images/logo.png" };
const exteriorAsset = { url: "/images/exterior.jpg" };
const barAsset = { url: "/images/bar.jpg" };
const wavesAsset = { url: "/images/interior-waves.jpg" };
const stoneAsset = { url: "/images/interior-stone.jpg" };
const patioAsset = { url: "/images/patio.jpg" };
const ownerAsset = { url: "/images/owner.jpg" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Radha's Indian Restaurant & Bar | Authentic Indian Dining in Addis Ababa" },
      { name: "description", content: "Authentic Indian cuisine, tandoori specialties and premium cocktails in Bole Japan, Addis Ababa. Reserve your table at Radha's." },
      { property: "og:title", content: "Radha's Indian Restaurant & Bar" },
      { property: "og:description", content: "Authentic Indian cuisine & premium dining in Addis Ababa." },
      { property: "og:image", content: barAsset.url },
      { name: "twitter:image", content: barAsset.url },
    ],
  }),
  component: HomePage,
});

const galleryImages = [
  { src: exteriorAsset.url, alt: "Radha's restaurant entrance with golden façade", tall: true },
  { src: patioAsset.url, alt: "Garden patio dining under green canopy" },
  { src: barAsset.url, alt: "Premium bar with curated spirits" },
  { src: stoneAsset.url, alt: "Stone-wall dining room" },
  { src: wavesAsset.url, alt: "Elegant dining nook with wave mural", tall: true },
];

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <AboutSection />
      <SignatureSection />
      <MenuSection />
      <ChefRecommendations />
      <GallerySection />
      <WhyUs />
      <Testimonials />
      <ReservationSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "#about"],
    ["Menu", "#menu"],
    ["Gallery", "#gallery"],
    ["Reserve", "#reserve"],
    ["Contact", "#contact"],
  ] as const;
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-burgundy/15 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img src={logoAsset.url} alt="Radha's logo" className="h-11 w-11 object-contain" />
          <div className="leading-tight">
            <div className="text-display text-lg text-burgundy">Radha's</div>
            <div className="text-[10px] uppercase tracking-[0.28em] text-gold">Indian Restaurant & Bar</div>
          </div>
        </a>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-sm font-medium text-foreground/80 transition hover:text-burgundy">
              {label}
            </a>
          ))}
        </nav>
        <a href="#reserve" className="hidden md:inline-flex btn-primary !py-2.5 !px-5 text-xs">Reserve a Table</a>
        <button onClick={() => setOpen(v => !v)} aria-label="Menu" className="md:hidden text-burgundy text-2xl">
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-burgundy/10 bg-background/95">
          <div className="flex flex-col px-6 py-4">
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setOpen(false)} className="py-3 text-sm font-medium text-foreground">
                {label}
              </a>
            ))}
            <a href="#reserve" onClick={() => setOpen(false)} className="btn-primary mt-3 self-start text-xs">Reserve a Table</a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <img src={barAsset.url} alt="Radha's premium bar atmosphere" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-b from-burgundy-deep/85 via-burgundy-deep/70 to-burgundy-deep/95" />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center px-6 pb-16 pt-32 text-center text-cream">
        <span className="gold-divider float-in whitespace-nowrap">Bole Japan · Addis Ababa</span>
        <h1 className="float-in mt-6 text-display text-4xl leading-[1.05] sm:text-6xl md:text-7xl">
          Authentic Indian Cuisine<br />
          <span className="text-gold italic">&amp; Premium Dining Experience</span>
        </h1>
        <p className="float-in mx-auto mt-6 max-w-2xl text-base text-cream/85 md:text-lg">
          Traditional flavors, exceptional hospitality and unforgettable moments — crafted by our chefs and served with warmth, in the heart of Addis Ababa.
        </p>
        <div className="float-in mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#menu" className="btn-gold">Explore Menu</a>
          <a href="#reserve" className="btn-outline-gold">Reserve a Table</a>
        </div>
        <div className="float-in mt-14 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-cream/70">
          <span className="text-gold">★ ★ ★ ★ ★</span>
          <span>4.7 · 175+ Google Reviews</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function AboutSection() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
        <div className="relative">
          <img src={wavesAsset.url} alt="Elegant dining at Radha's" className="aspect-[4/5] w-full rounded-sm object-cover shadow-2xl" />
          <div className="absolute -bottom-6 -right-6 hidden h-40 w-40 border-2 border-gold md:block" />
        </div>
        <div>
          <span className="gold-divider">Our Story</span>
          <h2 className="mt-5 text-display text-4xl text-burgundy md:text-5xl">
            A heritage of flavor<br /> served with grace.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-foreground/80">
            Radha's is a celebration of India's centuries-old culinary heritage, brought to life by master chefs who treat every spice as a story. From the smoky depths of our tandoor to the slow-simmered curries of the North and the coastal seafood of the South, every dish is built on premium ingredients and traditional technique.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/80">
            Step inside and you'll feel it — the warm lighting, the aroma of cardamom and saffron, and a team that welcomes you like family. This is hospitality the way India invented it.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-burgundy/15 pt-8">
            <Stat n="15+" l="Years of Craft" />
            <Stat n="200+" l="Signature Dishes" />
            <Stat n="4.7★" l="Guest Rating" />
          </div>
        </div>
      </div>
    </section>
  );
}
function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="text-display text-3xl text-burgundy">{n}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.2em] text-foreground/60">{l}</div>
    </div>
  );
}

/* ---------- SIGNATURE EXPERIENCE ---------- */
function SignatureSection() {
  const tiles = [
    { title: "Family Dining", body: "Generous platters and warm service that turn every meal into a celebration with the people you love.", img: stoneAsset.url },
    { title: "Special Occasions", body: "Birthdays, anniversaries, business dinners — let our team create a menu and ambience that matches your imagination and turns into a memorable moment.", img: wavesAsset.url },
    { title: "Garden & Bar", body: "Linger over premium spirits and signature cocktails on our lush garden patio or beneath the lantern-lit bar.", img: patioAsset.url },
  ];
  return (
    <section className="bg-burgundy-deep text-cream">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <span className="gold-divider">The Experience</span>
          <h2 className="mt-5 text-display text-4xl md:text-5xl">A signature evening on every visit.</h2>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {tiles.map(t => (
            <article key={t.title} className="group relative overflow-hidden rounded-sm">
              <img src={t.img} alt={t.title} className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep via-burgundy-deep/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="text-display text-2xl text-gold">{t.title}</h3>
                <p className="mt-2 text-sm text-cream/85">{t.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- MENU ---------- */
function MenuSection() {
  const [active, setActive] = useState(menu[0].name);
  const [query, setQuery] = useState("");

  const activeCategory = useMemo(() => menu.find(c => c.name === active) ?? menu[0], [active]);

  const filtered = useMemo(() => {
    if (!query.trim()) return activeCategory.items;
    const q = query.toLowerCase();
    return activeCategory.items.filter(i => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q));
  }, [activeCategory, query]);

  return (
    <section id="menu" className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <span className="gold-divider">Our Menu</span>
        <h2 className="mt-5 text-display text-4xl text-burgundy md:text-5xl">A journey across India</h2>
        <p className="mt-4 text-foreground/70">From street-style chaat to royal biryanis and a curated full bar — explore over 200 dishes prepared with authentic technique.</p>
      </div>

      {/* Search */}
      <div className="mx-auto mt-10 max-w-md">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search this category…"
          className="w-full rounded-full border border-burgundy/20 bg-card px-5 py-3 text-sm text-foreground outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
        />
      </div>

      {/* Category tabs - horizontal scrolling */}
      <div className="mt-8 border-b border-burgundy/10">
        <div
          className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 scroll-smooth snap-x"
          style={{ scrollbarWidth: "thin", WebkitOverflowScrolling: "touch" }}
        >
          {menu.map(cat => {
            const isActive = cat.name === active;
            return (
              <button
                key={cat.name}
                onClick={() => setActive(cat.name)}
                className={`relative shrink-0 snap-start whitespace-nowrap rounded-t-md px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] transition ${
                  isActive
                    ? "text-burgundy"
                    : "text-foreground/55 hover:text-burgundy"
                }`}
              >
                {cat.name}
                {isActive && <span className="absolute inset-x-3 -bottom-px h-0.5 bg-gold" />}
              </button>
            );
          })}
        </div>
      </div>




      {/* Items */}
      <div className="mt-12">
        <h3 className="text-display text-2xl text-burgundy md:text-3xl">{activeCategory.name}</h3>
        {filtered.length === 0 ? (
          <p className="mt-8 text-center text-sm text-foreground/60">No dishes match your search.</p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => <MenuCard key={item.name + i} item={item} />)}
          </div>
        )}
      </div>
    </section>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-sm border border-burgundy/10 bg-card transition hover:-translate-y-1 hover:border-gold/60 hover:shadow-2xl">
      {item.image && (
        <div className="relative h-52 overflow-hidden">
          <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
          {item.featured && (
            <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-burgundy-deep">
              Chef's Pick
            </span>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h4 className="text-display text-lg text-foreground">{item.name}</h4>
          {item.prices.length === 1 && (
            <span className="shrink-0 text-display text-base font-semibold text-burgundy">{item.prices[0].price}</span>
          )}
        </div>
        {item.description && (
          <p className="mt-2 text-sm leading-relaxed text-foreground/70">{item.description}</p>
        )}
        {item.prices.length > 1 && (
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-burgundy/10 pt-3 text-xs">
            {item.prices.map(p => (
              <div key={p.size} className="flex items-baseline justify-between gap-2">
                <dt className="uppercase tracking-wider text-foreground/55">{p.size}</dt>
                <dd className="font-semibold text-burgundy">{p.price}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}

/* ---------- CHEF RECOMMENDATIONS ---------- */
function ChefRecommendations() {
  const featured = useMemo(() => {
    const withImg = menu.flatMap(c => c.items).filter(i => i.image);
    return withImg.slice(0, 6);
  }, []);
  if (featured.length === 0) return null;
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <span className="gold-divider">Chef Recommendations</span>
          <h2 className="mt-5 text-display text-4xl text-burgundy md:text-5xl">Tonight's signature plates</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map(item => (
            <a href="#menu" key={item.name} className="group relative block overflow-hidden rounded-sm">
              <img src={item.image} alt={item.name} className="h-80 w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/95 via-burgundy-deep/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-display text-2xl text-cream">{item.name}</h3>
                {item.prices[0]?.price && <p className="mt-1 text-sm font-semibold text-gold">{item.prices[0].price}</p>}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ---------- GALLERY ---------- */
function GallerySection() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <span className="gold-divider">Inside Radha's</span>
        <h2 className="mt-5 text-display text-4xl text-burgundy md:text-5xl">An atmosphere as rich as the food</h2>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {galleryImages.map((g, i) => (
          <div key={i} className={`group relative overflow-hidden rounded-sm ${g.tall ? "row-span-2 aspect-[3/5] md:aspect-[3/4]" : "aspect-[4/3]"}`}>
            <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-burgundy-deep/0 transition group-hover:bg-burgundy-deep/20" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- WHY US ---------- */
function WhyUs() {
  const items = [
    { t: "Authentic Recipes", d: "Generations-old recipes from across India, prepared without shortcuts." },
    { t: "Premium Ingredients", d: "Hand-picked spices, fresh produces and quality proteins, every day." },
    { t: "Professional Chefs", d: "A team led by master chefs trained in regional Indian cuisines." },
    { t: "Elegant Atmosphere", d: "Warm lighting, refined décor, and a garden patio for every mood." },
    { t: "Outstanding Hospitality", d: "A team that welcomes you like family and remembers your favorites." },
    { t: "Premium Full Bar", d: "Single malts, curated wines, and signature cocktails by skilled mixologists." },
  ];
  return (
    <section className="bg-burgundy text-cream">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <span className="gold-divider">Why Choose Radha's</span>
          <h2 className="mt-5 text-display text-4xl md:text-5xl">Six reasons why our guests return.</h2>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-sm bg-gold/20 md:grid-cols-2 lg:grid-cols-3">
          {items.map((i, idx) => (
            <div key={i.t} className="bg-burgundy p-8 transition hover:bg-burgundy-deep">
              <div className="text-display text-4xl text-gold">{String(idx + 1).padStart(2, "0")}</div>
              <h3 className="mt-4 text-display text-xl text-cream">{i.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">{i.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const reviews = [
    { name: "Anteneh T.", role: "Local Guide · Google", text: "We tried chicken tikka, biryani, masala papad, garlic naan and gulab jamun — the kids loved every bite. The place is found on the main road and the team made us feel welcome.", rating: 5 },
    { name: "Sifen N.", role: "Google Review", text: "I visited with my friends and was astonished by the treatment. Mouth-watering food and the chefs are ready to make off-menu dishes to suit your taste. We felt really special.", rating: 5 },
    { name: "Saraj", role: "Google Review", text: "Awesome atmosphere — the best of all I've seen in Addis Ababa. The food was delicious and we left feeling very excited to come back.", rating: 5 },
    { name: "Jimmy Matta", role: "Google Review", text: "Tried the Butter Chicken and it was absolutely delicious — perfectly creamy and full of flavor. A big shout-out to Sunil for his hospitality.", rating: 5 },
    { name: "Naveen Shukla", role: "Local Guide · Google", text: "Truly a gem for anyone craving authentic Indian flavors. Soft lighting, tasteful décor and gentle service transport you straight to India.", rating: 5 },
    { name: "Abel Abela", role: "Google Review", text: "Great taste, lovable ambiance. Visited with a group of six and everyone enjoyed the place, food and service.", rating: 5 },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid items-end gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <span className="gold-divider">Guest Stories</span>
          <h2 className="mt-5 text-display text-4xl text-burgundy md:text-5xl">Loved by guests across Addis.</h2>
        </div>
        <div className="flex items-center gap-6 md:justify-end">
          <div className="text-display text-6xl text-burgundy">4.7</div>
          <div>
            <div className="text-gold">★ ★ ★ ★ ★</div>
            <div className="mt-1 text-xs uppercase tracking-[0.2em] text-foreground/60">175+ Google reviews</div>
          </div>
        </div>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map(r => (
          <figure key={r.name} className="flex flex-col rounded-sm border border-burgundy/10 bg-card p-7 shadow-sm">
            <div className="text-gold">{"★".repeat(r.rating)}</div>
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">"{r.text}"</blockquote>
            <figcaption className="mt-6 border-t border-burgundy/10 pt-4">
              <div className="text-display text-base text-burgundy">{r.name}</div>
              <div className="text-xs uppercase tracking-[0.2em] text-foreground/55">{r.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Owner spotlight */}
      <div className="mt-20 grid items-center gap-10 rounded-sm bg-burgundy-deep p-8 text-cream md:grid-cols-[280px_1fr] md:p-12">
        <img src={ownerAsset.url} alt="Owner of Radha's Indian Restaurant & Bar" className="aspect-square w-full rounded-sm object-cover" />
        <div>
          <span className="gold-divider">A Note from the Owner</span>
          <p className="mt-5 text-display text-2xl leading-snug text-cream md:text-3xl">
            "Every guest at Radha's is family. We pour our heart into each plate — and your smile is the reason we do this."
          </p>
          <p className="mt-4 text-sm uppercase tracking-[0.25em] text-gold">— Owner, Radha's Indian Restaurant &amp; Bar</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- RESERVATION ---------- */
function ReservationSection() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = get("name"), phone = get("phone"), date = get("date"),
          time = get("time"), guests = get("guests"), notes = get("notes");
    const msg = `Hello ${siteConfig.name},
I would like to reserve a table.

Name: ${name}
Phone: ${phone}
Date: ${date}
Time: ${time}
Guests: ${guests}
Special Requests: ${notes || "—"}

Please confirm my reservation.`;
    window.open(buildWhatsAppLink(msg), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  return (
    <section id="reserve" className="relative bg-burgundy-deep text-cream">
      <img src={stoneAsset.url} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <span className="gold-divider">Reservations</span>
          <h2 className="mt-5 text-display text-4xl md:text-5xl">Reserve your table at Radha's</h2>
          <p className="mt-5 text-cream/80">
            Your reservation request is sent instantly to our team via WhatsApp. We'll confirm within minutes during operating hours.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-cream/85">
            <li>🕘 Open daily, 9:00 AM – 11:00 PM</li>
            <li>📍 {siteConfig.address}</li>
            <li>📞 {siteConfig.phoneDisplay} · {siteConfig.phoneDisplay2}</li>
            <li>🌿 Outdoor seating &amp; great cocktails</li>
          </ul>
        </div>
        <form onSubmit={onSubmit} className="rounded-sm bg-cream p-7 text-foreground shadow-2xl md:p-9">
          <h3 className="text-display text-2xl text-burgundy">Book a Table</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Field label="Full Name"><input required name="name" className={inputCls} placeholder="Your name" /></Field>
            <Field label="Phone Number"><input required name="phone" type="tel" className={inputCls} placeholder="09xx xxx xxx" /></Field>
            <Field label="Date"><input required name="date" type="date" className={inputCls} /></Field>
            <Field label="Time"><input required name="time" type="time" className={inputCls} /></Field>
            <Field label="Guests">
              <select required name="guests" defaultValue="2" className={inputCls}>
                {Array.from({ length: 19 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}
                <option value="20+">20+ (private event)</option>
              </select>
            </Field>
            <Field label="Special Requests" full>
              <textarea name="notes" rows={3} className={inputCls} placeholder="Allergies, occasion, seating preference…" />
            </Field>
          </div>
          <button type="submit" className="btn-primary mt-7 w-full">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 2.1.55 4.15 1.6 5.96L2 22l4.27-1.12a9.9 9.9 0 0 0 5.77 1.85h.01c5.46 0 9.91-4.45 9.92-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2zm5.83 14.13c-.25.7-1.43 1.34-2 1.42-.51.07-1.16.1-1.87-.12-.43-.13-.99-.32-1.7-.62-3-1.3-4.95-4.32-5.1-4.52-.15-.2-1.22-1.63-1.22-3.11 0-1.48.78-2.21 1.05-2.51.27-.3.59-.37.79-.37l.57.01c.18.01.43-.07.67.51.25.62.85 2.13.92 2.29.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.32.4-.46.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.89.96-1.2.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.35.07.13.07.74-.18 1.44z"/></svg>
            Send via WhatsApp
          </button>
          {submitted && <p className="mt-3 text-center text-xs text-burgundy">WhatsApp opened — please send the message to confirm.</p>}
          <p className="mt-3 text-center text-[11px] text-foreground/55">By submitting, WhatsApp opens with your pre-filled reservation message.</p>
        </form>
      </div>
    </section>
  );
}
const inputCls = "w-full rounded-md border border-burgundy/20 bg-white px-4 py-3 text-sm text-foreground outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";
function Field({ label, full, children }: { label: string; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={`flex flex-col gap-1.5 ${full ? "md:col-span-2" : ""}`}>
      <span className="text-[11px] uppercase tracking-[0.2em] text-foreground/65">{label}</span>
      {children}
    </label>
  );
}

/* ---------- CONTACT ---------- */
function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <span className="gold-divider">Visit Us</span>
          <h2 className="mt-5 text-display text-4xl text-burgundy md:text-5xl">Find Radha's in Bole Japan.</h2>
          <div className="mt-8 space-y-5 text-sm">
            <Info label="Address" value={siteConfig.address} href={siteConfig.mapsUrl} />
            <Info label="Phone" value={siteConfig.phoneDisplay} href={`tel:${siteConfig.phoneTel}`} />
            <Info label="Phone" value={siteConfig.phoneDisplay2} href={`tel:${siteConfig.phoneTel2}`} />
            <Info label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
            <div>
              <div className="text-[11px] uppercase tracking-[0.25em] text-foreground/55">Hours</div>
              <ul className="mt-2 grid gap-1 md:grid-cols-2">
                {siteConfig.hours.map(h => (
                  <li key={h.day} className="flex justify-between gap-6 text-foreground/80">
                    <span>{h.day}</span><span className="text-foreground/60">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={buildWhatsAppLink("Hello Radha's, I'd like to ask about ")} target="_blank" rel="noreferrer" className="btn-primary text-xs">Chat on WhatsApp</a>
              <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer" className="btn-outline-gold !text-burgundy !border-burgundy hover:!bg-burgundy hover:!text-cream text-xs">Open in Maps</a>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-sm border border-burgundy/10 shadow-lg">
          <iframe
            title="Radha's location"
            src={siteConfig.mapsEmbed}
            className="h-[460px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
function Info({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.25em] text-foreground/55">{label}</div>
      <a href={href} className="mt-1 inline-block text-base text-foreground transition hover:text-burgundy">{value}</a>
    </div>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="bg-burgundy-deep text-cream/80">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={logoAsset.url} alt="Radha's logo" className="h-12 w-12 rounded-full bg-cream p-1 object-contain" />
              <div>
                <div className="text-display text-xl text-cream">Radha's</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Indian Restaurant &amp; Bar</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              Authentic Indian cuisine and premium hospitality in the heart of Addis Ababa. Outdoor seating, private gatherings, and a fully stocked bar.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#about" className="hover:text-gold">About</a></li>
              <li><a href="#menu" className="hover:text-gold">Menu</a></li>
              <li><a href="#gallery" className="hover:text-gold">Gallery</a></li>
              <li><a href="#reserve" className="hover:text-gold">Reservations</a></li>
              <li><a href="#contact" className="hover:text-gold">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>{siteConfig.address}</li>
              <li><a href={`tel:${siteConfig.phoneTel}`} className="hover:text-gold">{siteConfig.phoneDisplay}</a></li>
              <li><a href={`tel:${siteConfig.phoneTel2}`} className="hover:text-gold">{siteConfig.phoneDisplay2}</a></li>
              <li><a href={`mailto:${siteConfig.email}`} className="hover:text-gold">{siteConfig.email}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold">Follow</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="hover:text-gold">Instagram</a></li>
              <li><a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" className="hover:text-gold">Facebook</a></li>
              <li><a href={siteConfig.social.tiktok} target="_blank" rel="noreferrer" className="hover:text-gold">TikTok</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/60 md:flex-row">
          <p>© {new Date().getFullYear()} Radha's Indian Restaurant &amp; Bar. All rights reserved.</p>
          <p className="text-xs text-cream/60">Developed by <a href="https://t.me/Kidusman16" target="_blank" rel="noreferrer" className="text-gold transition hover:underline">Kidus</a></p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- FLOATING WHATSAPP ---------- */
function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink("Hello Radha's, I'd like to ask about ")}
      target="_blank" rel="noreferrer"
      aria-label="Chat with Radha's on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl ring-4 ring-[#25D366]/25 transition hover:scale-110"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 2.1.55 4.15 1.6 5.96L2 22l4.27-1.12a9.9 9.9 0 0 0 5.77 1.85h.01c5.46 0 9.91-4.45 9.92-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2zm5.83 14.13c-.25.7-1.43 1.34-2 1.42-.51.07-1.16.1-1.87-.12-.43-.13-.99-.32-1.7-.62-3-1.3-4.95-4.32-5.1-4.52-.15-.2-1.22-1.63-1.22-3.11 0-1.48.78-2.21 1.05-2.51.27-.3.59-.37.79-.37l.57.01c.18.01.43-.07.67.51.25.62.85 2.13.92 2.29.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.32.4-.46.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.89.96-1.2.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.35.07.13.07.74-.18 1.44z"/></svg>
    </a>
  );
}
