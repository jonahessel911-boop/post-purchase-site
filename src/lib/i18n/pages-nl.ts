import type { ProductPage } from "@/lib/pages/types";

type PageOverride = Omit<ProductPage, "slug">;

export const nlPlatformPages: Record<string, PageOverride> = {
  "monetize-the-thank-you-page": {
    title: "Monetiseer de bedankpagina",
    category: "Platform",
    eyebrow: "HET RELYO PLATFORM",
    description:
      "Maak van elke formulierinzending omzet. Relyo toont een native, on-brand offer op je bevestigingspagina — één lightweight tag, revenue share per klik.",
    heroHighlight: "Verdien aan een pagina die voorheen nul opleverde.",
    sections: [
      {
        heading: "Eén tag, directe omzet",
        body: "Plaats één script op je bedank- of bevestigingspagina. Geen checkout-wijzigingen, geen developer sprint. Traffic partners verdienen revenue share zodra bezoekers op gematchte offers klikken.",
      },
      {
        heading: "Native by design",
        body: "Offers renderen als on-brand cards die onderdeel voelen van je site — geen banner ads. Bezoekers krijgen een relevante volgende stap; jij wordt betaald op performance.",
      },
    ],
    bullets: [
      "Revenue share per gekwalificeerde klik",
      "Werkt op elk formulier of vergelijkingsflow",
      "Live in een dag, niet in een kwartaal",
    ],
  },
  "real-time-offer-matching": {
    title: "Real-time offer matching",
    category: "Platform",
    eyebrow: "HET RELYO PLATFORM",
    description:
      "Relyo's AI leest de voltooide actie en bezoekersintent, rangschikt elke offer op expected value en serveert de enige beste match in milliseconden.",
    heroHighlight: "De juiste offer, elke keer.",
    sections: [
      {
        heading: "Expected-value ranking",
        body: "Elke offer wordt gescoord op bid × voorspelde conversie voor die specifieke bezoeker. De hoogste-waarde relevante offer wint — automatisch, in real time.",
      },
      {
        heading: "Contextbewuste beslissingen",
        body: "Formulierdata, vertical, geografie en consent signalen informeren matching zodat adverteerders gebruikers op peak intent bereiken met het meest relevante product.",
      },
    ],
    bullets: [
      "Sub-10ms match-latency",
      "Enige beste offer per bezoeker",
      "Continu modelverbetering",
    ],
  },
  "native-offer-creative": {
    title: "Native offer creative",
    category: "Platform",
    eyebrow: "HET RELYO PLATFORM",
    description:
      "AI-gegenereerde offer cards die passen bij je pagina-design en het merk van elke adverteerder — geen handmatige creative productie of designteam nodig.",
    heroHighlight: "On-brand cards, direct gegenereerd.",
    sections: [
      {
        heading: "AI creative engine",
        body: "Relyo genereert automatisch headline, copy en layout voor elk product in het netwerk. Creative past zich aan vertical conventies en traffic partner styling aan.",
      },
      {
        heading: "Altijd actueel, altijd compliant",
        body: "Creative doorloopt brand safety en moderatie voordat het live gaat. Update offers zonder je site opnieuw te deployen.",
      },
    ],
    bullets: [
      "Templates per vertical",
      "Traffic partner styling controls",
      "Geen designteam nodig",
    ],
  },
  "closed-loop-conversion-tracking": {
    title: "Closed-loop conversietracking",
    category: "Platform",
    eyebrow: "HET RELYO PLATFORM",
    description:
      "Server-side postback tracking via click_id geeft adverteerders echte CPL en ROAS — en traffic partners transparante verdiensten per pagina.",
    heroHighlight: "Bewijs, geen schattingen.",
    sections: [
      {
        heading: "click_id attributie",
        body: "Elke klik draagt een unieke identifier. Adverteerders sturen server-side postbacks bij conversie — lead, sale, signup — zodat reporting werkelijke resultaten weerspiegelt.",
      },
      {
        heading: "Gedeelde bron van waarheid",
        body: "Traffic partners zien RPM en verdiensten per plaatsing. Adverteerders zien cost per lead en return on spend. Geen discrepanties, geen black box.",
      },
    ],
    bullets: [
      "Server-side postback (S2S)",
      "Lead, sale, signup, install doelen",
      "Real-time reporting dashboards",
    ],
  },
  "performance-bidding": {
    title: "Performance bidding",
    category: "Platform",
    eyebrow: "HET RELYO PLATFORM",
    description:
      "CPC pricing met budgetten, pacing en bid controls. Adverteerders betalen alleen bij klikken — traffic partners verdienen een share van elke performance event.",
    heroHighlight: "Betaal voor klikken, niet voor impressies.",
    sections: [
      {
        heading: "CPC met volledige controle",
        body: "Stel max CPC, dagbudgetten en pacing regels in. Bids concurreren in de matching engine op expected value — efficiënte spend, eerlijke traffic partner yield.",
      },
      {
        heading: "Transparante economie",
        body: "Revenue share stroomt automatisch naar traffic partners. Adverteerders zien precies wat elke klik kost en waar die naartoe converteert.",
      },
    ],
    bullets: [
      "Budget caps en pacing",
      "Bid × conversie ranking",
      "Alleen performance pricing",
    ],
  },
  "brand-safety-and-moderation": {
    title: "Brand safety & moderatie",
    category: "Platform",
    eyebrow: "HET RELYO PLATFORM",
    description:
      "Elke offer en creative doorloopt moderatie voordat het je bevestigingspagina bereikt. Traffic partners controleren categorieën; adverteerders beschermen merkreputatie.",
    heroHighlight: "Veilige inventory, beide kanten.",
    sections: [
      {
        heading: "Pre-flight review",
        body: "Offers worden beoordeeld op nauwkeurigheid, compliance en brand fit. Traffic partners kunnen categorieën of adverteerders blokkeren die niet passen bij hun audience.",
      },
      {
        heading: "Doorlopende monitoring",
        body: "Landing pages en creative worden continu gemonitord. Overtredingen worden gemarkeerd en verwijderd voordat ze je gebruikers of merk raken.",
      },
    ],
    bullets: [
      "Category blocklists",
      "Creative moderatie queue",
      "Traffic partner approval controls",
    ],
  },
  "consent-and-privacy": {
    title: "Toestemming & privacy",
    category: "Platform",
    eyebrow: "HET RELYO PLATFORM",
    description:
      "GDPR-first by design. Expliciete toestemming voordat een offer wordt getoond. Dataminimalisatie, duidelijke disclosures en volledige gebruikerscontrole.",
    heroHighlight: "GDPR-first, expliciete toestemming.",
    sections: [
      {
        heading: "Toestemming vóór matching",
        body: "Bezoekers zien een duidelijke consent stap voordat Relyo data verwerkt of een offer toont. Geen offer zonder expliciete opt-in.",
      },
      {
        heading: "Gebouwd voor Europese traffic partners",
        body: "Privacy policy integratie, verwerkersovereenkomsten en minimale dataverzameling in lijn met GDPR en ePrivacy.",
      },
    ],
    bullets: [
      "Expliciete opt-in vereist",
      "GDPR-compliant dataverwerking",
      "Transparante privacy disclosures",
    ],
  },
  "thank-you-page": {
    title: "Bedankpagina",
    category: "Plaatsingen",
    eyebrow: "PLAATSINGEN",
    description:
      "Het hoogste-intent oppervlak op het web — direct na formulierinzending. Relyo monetiseert bedankpagina's met één native offer card.",
    heroHighlight: "Peak intent, nul frictie.",
    sections: [
      {
        heading: "Het moment na Submit",
        body: "Bezoekers hebben net een actie voltooid — energie vergeleken, offerte aangevraagd, trial aangemeld. Relyo matcht ze direct met de beste vervolg-offer.",
      },
      {
        heading: "Niet-storende monetisatie",
        body: "Eén card, native styling, expliciete toestemming. Omzet zonder gebruikers weg te sturen of de bevestigingservaring te breken.",
      },
    ],
    bullets: [
      "Werkt op elke bedank-URL",
      "Native card plaatsing",
      "Revenue share per klik",
    ],
  },
  "confirmation-page": {
    title: "Bevestigingspagina",
    category: "Plaatsingen",
    eyebrow: "PLAATSINGEN",
    description:
      "Order-, boekings- en signup-bevestigingen zijn prime post-fill inventory. Relyo toont relevante offers zonder je flow te wijzigen.",
    heroHighlight: "Bevestig — en converteer.",
    sections: [
      {
        heading: "Relevantie na actie",
        body: "Bevestigingspagina's signaleren voltooide intent. Relyo gebruikt die context om offers te selecteren die logisch volgen op wat de gebruiker net deed.",
      },
      {
        heading: "Incrementele omzet",
        body: "Pagina's die voorheen het traject afsloten genereren nu CPC-omzet voor traffic partners en gekwalificeerde leads voor adverteerders.",
      },
    ],
    bullets: [
      "Boekings- & orderbevestigingen",
      "Signup completion pages",
      "Eén-tag integratie",
    ],
  },
  "post-fill-moment": {
    title: "Post-fill moment",
    category: "Plaatsingen",
    eyebrow: "PLAATSINGEN",
    description:
      "Het post-fill moment is het venster direct nadat een gebruiker een formulier invult — de intent layer waar Relyo voor gebouwd is.",
    heroHighlight: "De intent layer na Submit.",
    sections: [
      {
        heading: "Exclusieve inventory",
        body: "Post-fill plaatsingen zijn niet te koop op Google of Meta. Relyo geeft adverteerders toegang tot gebruikers op het hoogste-intent moment.",
      },
      {
        heading: "Real-time matching",
        body: "Binnen milliseconden na inzending evalueert Relyo het volledige netwerk en serveert de enige beste offer voor die bezoeker.",
      },
    ],
    bullets: [
      "Exclusief voor Relyo netwerk",
      "Peak intent timing",
      "AI-powered matching",
    ],
  },
  "in-cart": {
    title: "In-cart",
    category: "Plaatsingen",
    eyebrow: "PLAATSINGEN",
    description:
      "Binnenkort — native offer cards in cart en checkout flows, monetisatie op het pad naar aankoop zonder conversie te verstoren.",
    heroHighlight: "Binnenkort beschikbaar.",
    sections: [
      {
        heading: "Pre-checkout intent",
        body: "Bezoekers met items in cart tonen sterke koopintent. Relyo matcht complementaire offers die waarde toevoegen zonder cart abandonment risico.",
      },
      {
        heading: "Op de roadmap",
        body: "In-cart plaatsingen zijn in ontwikkeling. Meld je aan voor de waitlist om als eerste live te gaan.",
      },
    ],
    bullets: [
      "Binnenkort beschikbaar",
      "Cart-native offer cards",
      "Join the waitlist",
    ],
  },
  publishers: {
    title: "Traffic partners",
    category: "Voor wie",
    eyebrow: "VOOR WIE",
    description:
      "Vergelijkingssites, lead-gen platformen en website builders gebruiken Relyo om bevestigingspagina's te monetiseren met één tag en revenue share per klik.",
    heroHighlight: "Monetiseer formulieren zonder frictie.",
    sections: [
      {
        heading: "Gebouwd voor traffic partner workflows",
        body: "Plaats één lightweight tag op je bedankpagina. Geen checkout-wijzigingen, geen engineering sprint. Start binnen 24 uur met revenue share.",
      },
      {
        heading: "Transparante verdiensten",
        body: "Zie RPM, klikvolume en omzet per pagina in je dashboard. Weet precies wat elke bevestigingspagina verdient.",
      },
    ],
    bullets: [
      "Eén-tag integratie",
      "Revenue share per klik",
      "GDPR-first consent flow",
    ],
  },
  advertisers: {
    title: "Adverteerders",
    category: "Voor wie",
    eyebrow: "VOOR WIE",
    description:
      "Lead buyers in energie, solar, verzekeringen, finance en thuisdiensten bereiken gebruikers op peak intent — en betalen alleen op performance met closed-loop CPL tracking.",
    heroHighlight: "Koop intent, niet impressies.",
    sections: [
      {
        heading: "Peak-intent bereik",
        body: "Je offer verschijnt op het moment dat iemand een gerelateerde actie voltooit. Geen hoger-intent moment online — en deze inventory staat niet op Google of Meta.",
      },
      {
        heading: "Echte performance pricing",
        body: "CPC met server-side postback tracking. Zie echte cost per lead en ROAS, geen gemodelleerde schattingen.",
      },
    ],
    bullets: [
      "Exclusieve post-fill inventory",
      "CPC performance pricing",
      "Closed-loop conversietracking",
    ],
  },
  agencies: {
    title: "Bureaus",
    category: "Voor wie",
    eyebrow: "VOOR WIE",
    description:
      "Lead bureaus en performance shops beheren adverteerderscampagnes op Relyo met volledige budgetcontrole, reporting en multi-client support.",
    heroHighlight: "Schaal performance buys voor klanten.",
    sections: [
      {
        heading: "Client-ready tooling",
        body: "Beheer meerdere adverteerdersaccounts, stel budgetten en bids in, en exporteer closed-loop performance reports die klanten vertrouwen.",
      },
      {
        heading: "Nieuw inventory kanaal",
        body: "Bied klanten post-fill plaatsingen die ze nergens anders krijgen — lagere CPL, hogere intent, aantoonbare conversies.",
      },
    ],
    bullets: [
      "Multi-client management",
      "CPC campaign controls",
      "Closed-loop reporting",
    ],
  },
  lead: {
    title: "Lead",
    category: "Conversiedoelen",
    eyebrow: "CONVERSIEDOELEN",
    description:
      "Track lead conversies met server-side postback — form fills, offerteaanvragen en callback signups teruggekoppeld aan de exacte Relyo klik.",
    heroHighlight: "Echte cost per lead.",
    sections: [
      {
        heading: "click_id naar lead",
        body: "Wanneer een gebruiker op een Relyo offer klikt en een lead formulier invult, stuur een postback met de click_id. Relyo registreert de conversie en werkt CPL real-time bij.",
      },
      {
        heading: "Optimaliseer op echte data",
        body: "Matching verbetert naarmate conversiedata binnenkomt. Bids concurreren op voorspelde lead value — efficiënte spend, betere traffic partner yield.",
      },
    ],
    bullets: [
      "S2S postback op lead",
      "Real-time CPL reporting",
      "Bid optimalisatie op lead value",
    ],
  },
  sale: {
    title: "Sale",
    category: "Conversiedoelen",
    eyebrow: "CONVERSIEDOELEN",
    description:
      "Attribueer voltooide aankopen aan Relyo klikken met server-side sale postbacks. Adverteerders zien echte ROAS; traffic partners zien omzet gekoppeld aan downstream conversies.",
    heroHighlight: "Bewijs ROAS, geen proxies.",
    sections: [
      {
        heading: "Purchase attributie",
        body: "Stuur een postback wanneer een sale voltooit — met orderwaarde optioneel voor ROAS berekening. Elke conversie koppelt terug naar de originele click_id.",
      },
      {
        heading: "Performance die je vertrouwt",
        body: "Geen pixel discrepanties. Server-side bewijs betekent adverteerders optimaliseren op werkelijke omzet, niet geschatte conversies.",
      },
    ],
    bullets: [
      "Sale postback met waarde",
      "ROAS reporting",
      "Closed-loop optimalisatie",
    ],
  },
  signup: {
    title: "Signup",
    category: "Conversiedoelen",
    eyebrow: "CONVERSIEDOELEN",
    description:
      "Track account signups en trial activaties toegeschreven aan Relyo offer klikken — ideaal voor SaaS, telecom en subscription adverteerders.",
    heroHighlight: "Signups met bewijs.",
    sections: [
      {
        heading: "Signup postback",
        body: "Wanneer een gebruiker een account aanmaakt na een Relyo klik, stuur een signup event via postback. Relyo attribueert de conversie en werkt campaign metrics bij.",
      },
      {
        heading: "Trial en freemium flows",
        body: "Werkt voor free trial starts, account creatie en subscription signups in verticalen waar signup het primaire conversiedoel is.",
      },
    ],
    bullets: [
      "Signup S2S postback",
      "Trial activation tracking",
      "CPL/CPA reporting",
    ],
  },
  "app-install": {
    title: "App-install",
    category: "Conversiedoelen",
    eyebrow: "CONVERSIEDOELEN",
    description:
      "Attribueer mobile app installs aan Relyo offer klikken met MMP integratie of directe postback — performance-priced user acquisition op post-fill intent.",
    heroHighlight: "Installs op peak intent.",
    sections: [
      {
        heading: "Install attributie",
        body: "Koppel je MMP of stuur install postbacks direct. Relyo matcht de install aan de click_id en rapporteert cost per install in je dashboard.",
      },
      {
        heading: "High-intent UA",
        body: "Gebruikers die net een gerelateerd formulier invulden zijn geprimed voor je app. Post-fill install campagnes presteren beter dan cold acquisition op CPI.",
      },
    ],
    bullets: [
      "MMP & S2S postback support",
      "CPI performance pricing",
      "Install-to-action tracking",
    ],
  },
};

export const nlSolutionPages: Record<string, PageOverride> = {
  "monetize-forms": {
    title: "Monetiseer formulieren",
    category: "Voor traffic partners",
    eyebrow: "VOOR TRAFFIC PARTNERS",
    description:
      "Elke formulierinzending is een monetisatiekans. Relyo maakt van je bedankpagina omzet met één tag en native offer cards.",
    heroHighlight: "Maak van inzendingen omzet.",
    sections: [
      {
        heading: "Na elke form fill",
        body: "Offerteaanvragen, vergelijkingen, signups — zodra de gebruiker op Submit drukt, matcht Relyo de meest relevante offer en verdien jij revenue share per klik.",
      },
      {
        heading: "Geen UX compromis",
        body: "Offers verschijnen als native cards op je bevestigingspagina met expliciete GDPR toestemming. Geen pop-ups, geen redirects, geen checkout-wijzigingen.",
      },
    ],
    bullets: ["Eén lightweight tag", "Revenue share per klik", "Live in een dag"],
  },
  "comparison-sites": {
    title: "Vergelijkingssites",
    category: "Voor traffic partners",
    eyebrow: "VOOR TRAFFIC PARTNERS",
    description:
      "Energie, verzekeringen, finance — vergelijkingssites genereren peak-intent traffic. Relyo monetiseert de bevestigingspagina die vergelijkingsflows al hebben.",
    heroHighlight: "Monetiseer het vergelijkingsmoment.",
    sections: [
      {
        heading: "Gebouwd voor vergelijkingsflows",
        body: "Bezoekers die net opties vergeleken hebben zijn de hoogste-intent gebruikers online. Relyo serveert de enige beste vervolg-offer op basis van wat ze net invulden.",
      },
      {
        heading: "Incrementele RPM",
        body: "Bevestigingspagina's die voorheen nul opleverden verdienen nu CPC-omzet. Transparante reporting toont RPM per vertical en pagina.",
      },
    ],
    bullets: [
      "Energie, verzekeringen, finance verticalen",
      "Context-aware matching",
      "RPM dashboards",
    ],
  },
  "lead-gen-platforms": {
    title: "Lead-gen platformen",
    category: "Voor traffic partners",
    eyebrow: "VOOR TRAFFIC PARTNERS",
    description:
      "Lead-gen platformen monetiseren het moment na capture zonder gebruikers off-site te sturen of frictie toe te voegen aan lead delivery.",
    heroHighlight: "Monetiseer na capture.",
    sections: [
      {
        heading: "Post-capture omzet",
        body: "Nadat een lead is vastgelegd en bevestigd, toont Relyo een relevante third-party offer. Jij verdient revenue share; de gebruiker krijgt een nuttige volgende stap.",
      },
      {
        heading: "Aanvullend, niet concurrerend",
        body: "Relyo offers zijn additief — ze onderscheppen je primaire lead delivery niet en wijzigen je form logica niet.",
      },
    ],
    bullets: [
      "Niet-storende plaatsing",
      "Revenue share model",
      "GDPR-first toestemming",
    ],
  },
  "website-builders": {
    title: "Website builders",
    category: "Voor traffic partners",
    eyebrow: "VOOR TRAFFIC PARTNERS",
    description:
      "Voeg Relyo toe aan elke site op WordPress, Webflow of custom stacks — één script tag op de bedankpagina, revenue share vanaf dag één.",
    heroHighlight: "Zo eenvoudig als een pixel.",
    sections: [
      {
        heading: "Universele integratie",
        body: "Plak één script tag op je bevestigings- of bedankpagina template. Werkt op CMS platformen, static sites en custom builds.",
      },
      {
        heading: "Geen developer nodig",
        body: "De meeste traffic partners gaan binnen een dag live. Geen API integratie, geen checkout-wijzigingen, geen backend werk.",
      },
    ],
    bullets: [
      "CMS & custom site support",
      "Enkele script tag",
      "Geen backend wijzigingen",
    ],
  },
  "acquire-customers": {
    title: "Klanten werven",
    category: "Voor adverteerders",
    eyebrow: "VOOR ADVERTEERDERS",
    description:
      "Bereik gebruikers op het moment dat ze een gerelateerd formulier invullen — peak intent, exclusieve inventory, CPC pricing met closed-loop conversiebewijs.",
    heroHighlight: "Klanten op peak intent.",
    sections: [
      {
        heading: "Exclusieve post-fill inventory",
        body: "Relyo plaatsingen zijn niet te koop op Google of Meta. Je bereikt gebruikers op het hoogste-intent moment — direct na een gerelateerde actie.",
      },
      {
        heading: "Alleen performance pricing",
        body: "Betaal per klik, niet per impressie. Server-side postbacks bewijzen welke klikken converteren naar leads en sales.",
      },
    ],
    bullets: [
      "Exclusieve inventory",
      "CPC pricing",
      "Closed-loop attributie",
    ],
  },
  "buy-intent-at-scale": {
    title: "Intent op schaal inkopen",
    category: "Voor adverteerders",
    eyebrow: "VOOR ADVERTEERDERS",
    description:
      "Toegang tot Relyo's traffic partner netwerk in energie, solar, verzekeringen, finance, telecom en thuisdiensten — schaal performance buys op post-fill inventory.",
    heroHighlight: "Intent op schaal.",
    sections: [
      {
        heading: "Netwerk bereik",
        body: "Relyo verbindt adverteerders met traffic partners op Europese vergelijkings- en lead-gen sites. Eén platform, meerdere verticalen, unified reporting.",
      },
      {
        heading: "AI-powered matching",
        body: "Je offer concurreert op expected value per bezoeker. De matching engine zorgt dat je budget eerst de hoogste-intent gebruikers bereikt.",
      },
    ],
    bullets: [
      "Multi-vertical netwerk",
      "Budget & pacing controls",
      "Real-time matching",
    ],
  },
  "lower-your-cpl": {
    title: "Verlaag je CPL",
    category: "Voor adverteerders",
    eyebrow: "VOOR ADVERTEERDERS",
    description:
      "Post-fill gebruikers converteren beter dan cold traffic. Relyo's peak-intent plaatsingen en closed-loop tracking drijven lagere cost per lead.",
    heroHighlight: "Lagere CPL, bewezen.",
    sections: [
      {
        heading: "Peak intent = hogere conversie",
        body: "Gebruikers die net een gerelateerd formulier invulden zijn geprimed voor je offer. Conversieratio's op post-fill inventory verslaan consistent display en search retargeting.",
      },
      {
        heading: "Optimaliseer op echte CPL",
        body: "Server-side postback tracking toont echte cost per lead — geen gemodelleerde schattingen. Bid en budget beslissingen op basis van werkelijke conversiedata.",
      },
    ],
    bullets: [
      "Hogere conversieratio's",
      "Echte CPL reporting",
      "Bid optimalisatie",
    ],
  },
  "closed-loop-roas": {
    title: "Closed-loop ROAS",
    category: "Voor adverteerders",
    eyebrow: "VOOR ADVERTEERDERS",
    description:
      "Track return on ad spend met server-side sale postbacks gekoppeld aan click_id — aantoonbare ROAS op elke Relyo campagne.",
    heroHighlight: "ROAS die je kunt bewijzen.",
    sections: [
      {
        heading: "click_id naar sale",
        body: "Elke klik krijgt een unieke click_id. Wanneer een sale voltooit, stuur een postback met orderwaarde. Relyo berekent ROAS in real time.",
      },
      {
        heading: "Geen attributie gaps",
        body: "Server-side tracking elimineert pixel verlies en cookie issues. Adverteerders en traffic partners delen één bron van waarheid.",
      },
    ],
    bullets: [
      "Sale postback met waarde",
      "Real-time ROAS",
      "S2S attributie",
    ],
  },
  energy: {
    title: "Energie",
    category: "Verticalen",
    eyebrow: "VERTICALEN",
    description:
      "Monetiseer energie-vergelijkingsformulieren en bereik switch-ready consumenten op het moment van offerteaanvraag — exclusieve post-fill inventory voor energie adverteerders.",
    heroHighlight: "Energie op peak intent.",
    sections: [
      {
        heading: "Voor traffic partners",
        body: "Energie vergelijkingssites verdienen revenue share op elke bevestigingspagina klik. Eén tag, native offer cards, GDPR-first toestemming.",
      },
      {
        heading: "Voor adverteerders",
        body: "Bereik gebruikers die net energieplannen vergeleken — het hoogste-intent moment voor switch campagnes. CPC met closed-loop lead tracking.",
      },
    ],
    bullets: [
      "Vergelijkingssite monetisatie",
      "Switch-ready audiences",
      "Lead & sale tracking",
    ],
  },
  "solar-and-home-improvement": {
    title: "Zonne-energie & woning",
    category: "Verticalen",
    eyebrow: "VERTICALEN",
    description:
      "Solar offertes, renovatie-aanvragen en woningverbetering leads — Relyo matcht post-fill bezoekers met relevante installateur- en product-offers.",
    heroHighlight: "Woning-intent, vastgelegd.",
    sections: [
      {
        heading: "High-value leads",
        body: "Woningverbetering form fills signaleren sterke koopintent. Adverteerders bereiken deze gebruikers op het beslismoment; traffic partners monetiseren de bevestigingspagina.",
      },
      {
        heading: "Vertical-specifieke creative",
        body: "AI-gegenereerde offer cards op maat voor solar, dak, ramen en renovatie — native, on-brand, direct.",
      },
    ],
    bullets: [
      "Solar & renovatie verticalen",
      "AI-native creative",
      "CPL performance pricing",
    ],
  },
  insurance: {
    title: "Verzekeringen",
    category: "Verticalen",
    eyebrow: "VERTICALEN",
    description:
      "Polis-kopers op vergelijkings- en offertesites zijn peak-intent gebruikers. Relyo verbindt verzekeringsadverteerders met post-fill inventory met aantoonbare CPL.",
    heroHighlight: "Polis-kopers bij Submit.",
    sections: [
      {
        heading: "Offerte completion moment",
        body: "Gebruikers die net een verzekeringsofferte aanvroegen shoppen actief. Relyo serveert de enige beste vervolg-offer in real time.",
      },
      {
        heading: "Compliance-ready",
        body: "GDPR-first toestemming, brand safety moderatie en transparante disclosures — gebouwd voor gereguleerde verzekeringsadvertenties.",
      },
    ],
    bullets: [
      "Offerte & vergelijkingsflows",
      "GDPR-first compliance",
      "Closed-loop CPL",
    ],
  },
  finance: {
    title: "Financiën",
    category: "Verticalen",
    eyebrow: "VERTICALEN",
    description:
      "Leningen, krediet, banking en fintech — monetiseer finance vergelijkingsbevestigingen en werv klanten op het moment van aanvraag.",
    heroHighlight: "Finance op het beslispunt.",
    sections: [
      {
        heading: "Vergelijkings- & applicatieflows",
        body: "Finance traffic partners monetiseren bedankpagina's na leningvergelijkingen, kredietchecks en accountaanvragen. Adverteerders kopen peak-intent finance leads.",
      },
      {
        heading: "Gereguleerde vertical support",
        body: "Consent flows, moderatie en category controls ontworpen voor financial services advertising vereisten.",
      },
    ],
    bullets: [
      "Lening & krediet vergelijkingen",
      "Gereguleerde vertical controls",
      "Lead & signup tracking",
    ],
  },
  telecom: {
    title: "Telecom",
    category: "Verticalen",
    eyebrow: "VERTICALEN",
    description:
      "Abonnement vergelijkingen en switch flows genereren switch-ready abonnees. Relyo monetiseert telecom bevestigingspagina's en levert CPC acquisitie voor carriers.",
    heroHighlight: "Switch-ready abonnees.",
    sections: [
      {
        heading: "Abonnement vergelijking monetisatie",
        body: "Telecom vergelijkingssites verdienen op bevestigingspagina's nadat gebruikers abonnementen vergelijken of een switch offerte aanvragen.",
      },
      {
        heading: "Carrier acquisitie",
        body: "Carriers en MVNO's bereiken gebruikers op het moment van switch intent — CPC met signup en sale postback tracking.",
      },
    ],
    bullets: [
      "Abonnement vergelijkingsflows",
      "Switch-intent audiences",
      "Signup conversietracking",
    ],
  },
  "home-services": {
    title: "Dienstverlening thuis",
    category: "Verticalen",
    eyebrow: "VERTICALEN",
    description:
      "Loodgieter, HVAC, schoonmaak en lokale diensten — Relyo matcht post-fill bezoekers met relevante dienstverlener-offers op lead-gen en offertesites.",
    heroHighlight: "Lokale intent, nationale schaal.",
    sections: [
      {
        heading: "Offerteaanvraag monetisatie",
        body: "Thuisdiensten lead-gen sites monetiseren bevestigingspagina's nadat gebruikers offertes aanvragen voor lokale diensten.",
      },
      {
        heading: "Provider acquisitie",
        body: "Dienstverleners en aggregators kopen intent op het offerteaanvraag-moment — lagere CPL dan cold local search campagnes.",
      },
    ],
    bullets: [
      "Offerte & lead-gen flows",
      "Lokale diensten verticalen",
      "CPL performance pricing",
    ],
  },
};
