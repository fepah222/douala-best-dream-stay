import { createFileRoute } from "@tanstack/react-router";
import { Wifi, Tv, Snowflake, Droplets, Building2, ShieldCheck } from "lucide-react";
import { images, contact } from "@/lib/site-data";
import { SiteNav } from "@/components/site/SiteNav";
import { Carousel, GalleryGrid, type GalleryItem } from "@/components/site/Gallery";
import { PolicySection } from "@/components/site/PolicySection";
import { ContactSection, SiteFooter } from "@/components/site/ContactSection";
import { useSitePreferences } from "@/components/site/SitePreferences";

type Amenity = {
  Icon: typeof Wifi;
  title: string;
  text: string;
};

export const Route = createFileRoute("/bonamoussadi")({
  head: () => ({
    meta: [
      { title: "Bonamoussadi Guest House | Furnished Stays in Douala" },
      {
        name: "description",
        content:
          "14 furnished studios and 3 two-bedroom apartments in Santa Barbara, Bonamoussadi, Douala, with a conference hall and parking.",
      },
      { property: "og:title", content: "Bonamoussadi Guest House | Furnished Stays in Douala" },
      {
        property: "og:description",
        content:
          "Furnished studios and apartments in Bonamoussadi, with a conference hall and parking.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Bonamoussadi,
});

const gallery: GalleryItem[] = [
  { src: images.bonaLiving1, label: "Sitting Room" },
  { src: images.bonaBedroom1, label: "Master Bedroom" },
  { src: images.bonaLounge, label: "Living Room" },
  { src: images.bonaKitchen, label: "Open Kitchen" },
  { src: images.bonaSuite1, label: "Studio Bedroom" },
  { src: images.bonaBalcony, label: "Panoramic Balcony" },
  { src: images.bonaLiving2, label: "TV Lounge" },
  { src: images.bonaBedroom2, label: "Bedroom View" },
  { src: images.bonaSalon, label: "Grand Salon" },
];

const features = [
  {
    src: images.bonaBedroom1,
    title: "Furnished Studios",
    text: "14 furnished studios. Contact us to confirm room details and availability.",
  },
  {
    src: images.bonaLounge,
    title: "Two-Bedroom Apartments",
    text: "Three apartments with space for families, groups, or longer stays.",
  },
  {
    src: images.bonaSalon,
    title: "Onsite Conference Hall",
    text: "A conference hall for meetings, seminars, and small events.",
  },
  {
    src: images.bonaBalcony,
    title: "Secure Private Parking",
    text: "Parking available for guests.",
  },
];

const amenities: Amenity[] = [
  { Icon: Wifi, title: "High-Speed Wi-Fi", text: "Wi-Fi for work and browsing" },
  { Icon: Tv, title: "Canal+ Subscription", text: "TV entertainment" },
  { Icon: Snowflake, title: "Full Air Conditioning", text: "Air conditioning" },
  { Icon: Droplets, title: "Constant Hot Water", text: "Hot water" },
  { Icon: Building2, title: "Panoramic Balconies", text: "Balconies; ask about the view from your room" },
  { Icon: ShieldCheck, title: "24/7 Security", text: "Security arrangements on site" },
];

const galleryFr: GalleryItem[] = ["Séjour", "Chambre principale", "Salon", "Cuisine ouverte", "Chambre du studio", "Balcon panoramique", "Salon TV", "Vue de la chambre", "Grand salon"].map((label, index) => ({ src: gallery[index]?.src ?? "", label }));
const featuresFr = [
  { ...features[0], title: "Studios ultramodernes", text: "14 studios meublés. Contactez-nous pour confirmer les détails et les disponibilités." },
  { ...features[1], title: "Appartements luxueux de 2 chambres", text: "Trois appartements pour les familles, les groupes ou les séjours prolongés." },
  { ...features[2], title: "Salle de conférence sur place", text: "Une salle de conférence pour réunions, séminaires et petits événements." },
  { ...features[3], title: "Parking privé sécurisé", text: "Parking disponible pour les clients." },
];
const amenitiesFr: Amenity[] = [
  { Icon: Wifi, title: "Wi-Fi haut débit", text: "Wi-Fi pour le travail et la navigation" },
  { Icon: Tv, title: "Abonnement Canal+", text: "Télévision" },
  { Icon: Snowflake, title: "Climatisation complète", text: "Climatisation" },
  { Icon: Droplets, title: "Eau chaude permanente", text: "Eau chaude" },
  { Icon: Building2, title: "Balcons panoramiques", text: "Balcons. Renseignez-vous sur la vue de votre chambre." },
  { Icon: ShieldCheck, title: "Sécurité 24 h/24", text: "Dispositif de sécurité sur place" },
];

function Bonamoussadi() {
  const { language } = useSitePreferences();
  const fr = language === "fr";
  const shownGallery = fr ? galleryFr : gallery;
  const shownFeatures = fr ? featuresFr : features;
  const shownAmenities = fr ? amenitiesFr : amenities;
  return (
    <div className="min-h-screen">
      <SiteNav
        brand="Bonamoussadi"
        brandAccent="Guest House"
        links={[
          { label: fr ? "Espaces" : "Features", href: "#features" },
          { label: fr ? "Galerie" : "Gallery", href: "#gallery" },
          { label: fr ? "Équipements" : "Amenities", href: "#amenities" },
          { label: fr ? "Règlement" : "Policy", href: "#policy" },
          { label: "Contact", href: "#contact" },
        ]}
        bookHref="#contact"
        otherLocation={{ label: "Bépanda", to: "/bepanda" }}
      />

      <main className="pt-16">
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-primary">
              Douala · Bonamoussadi · Santa Barbara
            </span>
            <h1 className="mt-8 font-display text-5xl font-bold leading-[1.05] sm:text-6xl">
              {fr ? "Suites haut de gamme," : "Furnished Stays,"}
              <span className="block text-gradient-amber">{fr ? "L'hospitalité réinventée" : "Comfort in Bonamoussadi"}</span>
            </h1>
            <p className="mt-6 max-w-xl text-muted-foreground">
              {fr ? "Choisissez entre des studios meublés et des appartements de deux chambres à Santa Barbara, Bonamoussadi. La résidence dispose aussi d'une salle de conférence et d'un parking." : "Choose from furnished studios or two-bedroom apartments in Santa Barbara, Bonamoussadi. The property also has a conference hall and parking."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-full bg-gradient-amber px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
              >
                {fr ? "Réserver votre séjour" : "Reserve Your Stay"}
              </a>
              <a
                href="#gallery"
                className="rounded-full border border-border px-6 py-3 font-semibold transition-colors hover:border-primary"
              >
                {fr ? "Voir la galerie" : "View Gallery"}
              </a>
            </div>
            <dl className="mt-10 flex gap-10">
              {[
                ["14", "Studios"],
                ["3", fr ? "Appartements" : "Apartments"],
                ["24/7", fr ? "Parking sécurisé" : "Secure Parking"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-2xl font-bold text-primary">{n}</dt>
                  <dd className="text-sm text-muted-foreground">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Carousel items={shownGallery} />
        </section>

        <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {fr ? "Pensé pour " : "A place for "}<span className="text-gradient-amber">{fr ? "chaque séjour" : "your stay"}</span>
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            {fr ? "Pour un déplacement professionnel, une visite en famille ou quelques jours à Douala, choisissez le logement qui vous convient." : "For work, family visits, or a few days in Douala, choose the space that suits your stay."}
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {shownFeatures.map((f) => (
              <article
                key={f.title}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-card"
              >
                <img
                  src={f.src}
                  alt={f.title}
                  loading="lazy"
                  className="aspect-16/10 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <GalleryGrid
          items={shownGallery}
          title={fr ? "À l'intérieur de la résidence" : "Inside the property"}
          subtitle={fr ? "Parcourez les photos pour découvrir les espaces." : "Browse the photos to see the rooms and living spaces."}
        />

        <section id="amenities" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {fr ? "Des équipements " : "Everyday "}<span className="text-gradient-amber">{fr ? "d'exception" : "amenities"}</span>
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            {fr ? "Contactez-nous pour confirmer les équipements disponibles dans votre logement." : "Contact us to confirm which amenities are available in your accommodation."}
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shownAmenities.map(({ Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-6 shadow-card transition-colors hover:border-primary/50"
              >
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <PolicySection />

        <ContactSection
          blurb={fr ? "Contactez-nous pour les tarifs, les disponibilités ou pour organiser une visite." : "Contact us for prices, availability, or to arrange a visit."}
          primaryTel={contact.phone2Tel}
          primaryLabel={contact.phone2}
          secondaryLabel={contact.phone1}
          location="Bonamoussadi, Santa Barbara"
          whatsapp="https://wa.me/237675535727"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
