import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BedDouble, Building2, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { images } from "@/lib/site-data";
import { SiteFooter } from "@/components/site/ContactSection";
import { PreferenceControls, useSitePreferences } from "@/components/site/SitePreferences";

type Collection = {
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  to: "/bepanda" | "/bonamoussadi";
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Douala Best Dreams | Furnished Stays in Douala" },
      {
        name: "description",
        content: "Discover furnished studios and comfortable apartments at Douala Best Dreams in Bépanda and Bonamoussadi, Douala, Cameroon.",
      },
      { property: "og:title", content: "Douala Best Dreams | Furnished Stays in Douala" },
      { property: "og:description", content: "Comfortable furnished stays and warm hospitality in Douala, Cameroon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { language } = useSitePreferences();
  const fr = language === "fr";
  const whatsapp = "https://wa.me/237675535727?text=" + encodeURIComponent(
    fr ? "Bonjour, je souhaite avoir des informations sur vos logements à Douala." : "Hello, I would like information about your furnished stays in Douala."
  );

  const collections: Collection[] = [
    { title: fr ? "Séjours à Bépanda" : "Bépanda Stays", subtitle: fr ? "Studios meublés" : "Furnished studios", image: images.living1, alt: "Furnished studio living space in Bépanda", to: "/bepanda" },
    { title: fr ? "Séjours à Bonamoussadi" : "Bonamoussadi Stays", subtitle: fr ? "Studios et appartements" : "Studios and apartments", image: images.bonaSalon, alt: "Modern furnished living room in Bonamoussadi", to: "/bonamoussadi" },
    { title: fr ? "Espaces de vie" : "Living Spaces", subtitle: fr ? "Confort au quotidien" : "Comfort for everyday living", image: images.bonaLiving1, alt: "Comfortable furnished living area", to: "/bonamoussadi" },
    { title: fr ? "Chambres accueillantes" : "Restful Bedrooms", subtitle: fr ? "Détente et repos" : "Rest and recharge", image: images.bonaBedroom1, alt: "Neatly furnished guest-house bedroom", to: "/bonamoussadi" },
  ];

  return (
    <div className="min-h-screen bg-[#173d2d] text-[#b7c9bb]">
      <header className="relative z-30 border-b border-[#315743] bg-[#173d2d]">
        <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link to="/" className="flex items-center gap-3" aria-label="Douala Best Dreams home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#244b37] font-display text-lg text-[#b7c9bb]">D</span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold tracking-tight sm:text-xl">Douala Best Dreams</span>
              <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a3b8a8]">Furnished stays · Douala</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-[#b7c9bb] md:flex">
            <a href="#collections" className="transition-colors hover:text-[#d7a46b]">{fr ? "Nos logements" : "Our stays"}</a>
            <a href="#about" className="transition-colors hover:text-[#d7a46b]">{fr ? "À propos" : "About"}</a>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#c38b55] px-5 py-3 text-xs font-semibold text-[#173d2d] transition-colors hover:bg-[#d6a16b]">
              <MessageCircle className="h-4 w-4" />{fr ? "Réserver" : "Book now"}
            </a>
          </nav>
          <div className="md:hidden"><PreferenceControls themeControl={false} forest /></div>
          <div className="hidden md:block"><PreferenceControls themeControl={false} /></div>
        </div>
      </header>

      <main>
        <section className="relative mx-auto max-w-[1440px] px-4 pt-4 sm:px-7 sm:pt-7 lg:px-10">
          <div className="relative min-h-[490px] overflow-hidden rounded-[1.4rem] bg-[#173d2d] sm:min-h-[570px] lg:min-h-[630px]">
            <img src={images.living3} alt="Furnished guest-house living room" className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.78] contrast-[1.12] saturate-[1.08]" />\n            <div className="absolute inset-0 bg-gradient-to-r from-[#173d2d]/55 via-[#173d2d]/25 to-transparent" aria-hidden="true" />
            
            <div className="relative z-10 flex min-h-[490px] items-center px-6 py-14 sm:min-h-[570px] sm:px-12 lg:min-h-[630px] lg:px-16">
              <div className="max-w-[590px]">
                <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#d7a46b] sm:text-xs">
                  <span className="h-px w-9 bg-[#d7a46b]" />{fr ? "Douala · Cameroun" : "Douala · Cameroon"}
                </p>
                <h1 className="font-display text-[clamp(3.1rem,6.5vw,6.2rem)] font-medium leading-[0.98] tracking-[-0.055em] text-[#b7c9bb]">
                  {fr ? "Votre séjour," : "Feel at home"}
                  <span className="block italic text-[#d7a46b]">{fr ? "en mieux." : "in Douala."}</span>
                </h1>
                <p className="mt-6 max-w-md text-sm leading-7 text-[#b7c9bb] sm:text-base sm:leading-8">
                  {fr
                    ? "Des studios meublés et des appartements confortables pour vos séjours courts ou prolongés à Douala."
                    : "Furnished studios and apartments in Bépanda and Bonamoussadi for short visits or longer stays in Douala."}
                </p>
                <a href="#collections" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#c38b55] px-7 py-4 text-sm font-semibold text-[#173d2d] shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-[#d6a16b]">
                  {fr ? "Découvrir nos logements" : "Explore our stays"} <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-20 mx-3 -mt-10 grid gap-3 sm:mx-8 sm:grid-cols-3 lg:mx-12 lg:-mt-14">
            <article className="flex min-h-[132px] items-center gap-4 rounded-2xl border border-[#315743] bg-[#204833] p-5 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.45)] sm:p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#315743] text-[#d7a46b]"><BedDouble className="h-7 w-7" /></span>
              <div><h2 className="font-display text-xl font-semibold">{fr ? "Studios meublés" : "Furnished Studios"}</h2><p className="mt-1 text-xs leading-5 text-[#a3b8a8]">{fr ? "Pratiques et confortables" : "Practical and comfortable"}</p><Link to="/bepanda" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#d7a46b]">{fr ? "Découvrir" : "Explore"} <ArrowUpRight className="h-3 w-3" /></Link></div>
            </article>
            <article className="flex min-h-[132px] items-center gap-4 rounded-2xl border border-[#315743] bg-[#204833] p-5 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.45)] sm:p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#315743] text-[#d7a46b]"><Building2 className="h-7 w-7" /></span>
              <div><h2 className="font-display text-xl font-semibold">{fr ? "Appartements" : "Apartments"}</h2><p className="mt-1 text-xs leading-5 text-[#c6d2c7]">{fr ? "De l'espace pour vivre" : "Room to settle in"}</p><Link to="/bonamoussadi" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#d7a46b]">{fr ? "Découvrir" : "Explore"} <ArrowUpRight className="h-3 w-3" /></Link></div>
            </article>
            <article className="flex min-h-[132px] items-center gap-4 rounded-2xl border border-[#315743] bg-[#204833] p-5 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.45)] sm:p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#315743] text-[#d7a46b]"><Sparkles className="h-7 w-7" /></span>
              <div><h2 className="font-display text-xl font-semibold">{fr ? "Séjours flexibles" : "Flexible Stays"}</h2><p className="mt-1 text-xs leading-5 text-[#c6d2c7]">{fr ? "Courte ou longue durée" : "Short or extended visits"}</p><a href={whatsapp} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#d7a46b]">{fr ? "Nous contacter" : "Contact us"} <ArrowUpRight className="h-3 w-3" /></a></div>
            </article>
          </div>
        </section>

        <section id="collections" className="mx-auto max-w-[1440px] scroll-mt-8 px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-24 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.26em] text-[#d7a46b]">{fr ? "Trouvez votre espace" : "Find your space"}</p>
              <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">{fr ? "Nos logements" : "Featured Stays"}</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#a3b8a8]">{fr ? "Explorez nos espaces meublés et choisissez l'emplacement qui convient à votre séjour." : "Browse the photos and details for our two locations in Douala."}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {collections.map((item, index) => (
              <Link key={item.title} to={item.to} className="group overflow-hidden rounded-xl border border-[#315743] bg-[#204833] shadow-[0_12px_34px_-26px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(44,39,29,0.3)]">
                <div className="relative overflow-hidden bg-[#315743]">
                  <img src={item.image} alt={item.alt} className="aspect-[1.18/1] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#173d2d]/95 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#b7c9bb]">{index < 2 ? (fr ? "Emplacement" : "Location") : (fr ? "Intérieur" : "Interior")}</span>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-xl font-semibold text-[#b7c9bb]">{item.title}</h3>
                  <p className="mt-1 text-xs text-[#c6d2c7]">{item.subtitle}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#d7a46b]">{fr ? "Voir les détails" : "Explore details"} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="about" className="bg-[#204833] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#d7a46b]">{fr ? "Un séjour sans complication" : "Two locations in Douala"}</p>
              <h2 className="font-display text-3xl font-medium sm:text-4xl">{fr ? "Besoin d'aide pour choisir ?" : "Need help choosing your stay?"}</h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#b7c9bb]">{fr ? "Écrivez-nous sur WhatsApp pour connaître les disponibilités et obtenir de l'aide pour votre réservation." : "Contact us on WhatsApp to ask about dates, prices, or the accommodation."}</p>
            </div>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-3 self-start rounded-xl bg-[#c38b55] px-7 py-4 text-sm font-semibold text-[#173d2d] transition-colors hover:bg-[#d6a16b] md:self-center"><MessageCircle className="h-4 w-4" />{fr ? "Discuter sur WhatsApp" : "Chat on WhatsApp"} <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </section>
      </main>

      <div className="bg-[#173d2d] text-[#b7c9bb]"><SiteFooter forest /></div>
    </div>
  );
}
