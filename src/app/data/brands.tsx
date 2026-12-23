import { BrandsEnum } from "../enums/brandsEnum";

export interface ReleaseDetails {
  year: number;
  details?: string;
}
export interface Brand {
  name: string;
  logoImg: string;
  website?: string;
  description?: string;
  foundedInformation?: ReleaseDetails;
  displayBySeries?: boolean;
  backgrounImages?: string[];
}

/**
 * The homepage "Main Brands" logo wall, in the order it renders.
 *
 * This list *is* the order: add a brand to the wall by appending its
 * BrandsEnum value, move one by moving its line. Every brand not listed here
 * still appears in the A-Z index below the wall.
 *
 * It replaced a `displayOrder` number carried on each brand, which forced a
 * renumber to insert anything and had already drifted into duplicates — three
 * brands shared 32 and two shared 33, leaving five wall positions decided by
 * position in brandsDB rather than by the number.
 *
 * A name here that is absent from brandsDB is skipped, with a warning, by
 * brandsService.getMainBrands().
 */
export const mainBrandsOrder: string[] = [
  BrandsEnum.VACHERON_CONSTANTIN,
  BrandsEnum.ZENITH,
  BrandsEnum.EBERHARD,
  BrandsEnum.CUERVO_Y_SOBRINOS,
  BrandsEnum.CHOPARD,
  BrandsEnum.OMEGA,
  BrandsEnum.BREITLING,
  BrandsEnum.BVLGARI,
  BrandsEnum.GIRARD_PERREGAUX,
  BrandsEnum.TAG_HEUER,
  BrandsEnum.PORSCHE_DESIGN,
  BrandsEnum.TISSOT,
  BrandsEnum.RAYMOND_WEIL,
  BrandsEnum.MAURICE_LACROIX,
  BrandsEnum.SEIKO,
  BrandsEnum.DUBOIS,
  BrandsEnum.UNIVERSAL_GENEVE,
  BrandsEnum.LONGINES,
  BrandsEnum.BAUME_MERCIER,
  BrandsEnum.PRYNGEPS,
  BrandsEnum.NOVART,
  BrandsEnum.CAUNY,
  BrandsEnum.SOLVIL_ET_TITUS,
  BrandsEnum.FORTIS,
  BrandsEnum.ORFINA,
];

export const brandsDB: Brand[] = [
  {
    name: BrandsEnum.ZENITH,
    logoImg: "public/assets/Images/Brands_Logos/zenith_logo.PNG",
    website: "https://www.zenith-watches.com",
    description:
      " Zenith is renowned for its precision and innovation, especially the El Primero series, the world's first high-frequency automatic chronograph.",
    foundedInformation: {
      year: 1865,
      details: "Founded in Le Locle, Neuchâtel, Switzerland",
    },
    displayBySeries: true,
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Zenith_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/Z_IMG_3757.JPG",
    ],
  },
  {
    name: BrandsEnum.EBERHARD,
    logoImg: "public/assets/Images/Brands_Logos/eberhard_logo.PNG",
    website: "https://www.eberhard-co-watches.ch",
    description:
      "Eberhard & Co. is a Swiss watchmaking company known for its chronographs and precision timepieces.",
    foundedInformation: {
      year: 1887,
      details: "Founded in La Chaux-de-Fonds, Switzerland",
    },
    displayBySeries: false,
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Eberhard_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Eberhard_2_Background.JPG",
    ],
  },
  {
    name: BrandsEnum.BREITLING,
    logoImg: "public/assets/Images/Brands_Logos/breitling_logo.PNG",
    website: "https://www.breitling.com",
    description:
      "Breitling is a Swiss luxury watchmaker specializing in technical watches, particularly chronographs.",
    foundedInformation: {
      year: 1884,
      details: "Founded in Saint-Imier, Switzerland",
    },
    displayBySeries: true,
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Breitling_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/B_IMG_7653.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/B_IMG_7664.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/IMG_0517.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/IMG_0514.JPG",
    ],
  },
  {
    name: BrandsEnum.OMEGA,
    logoImg: "public/assets/Images/Brands_Logos/omega_logo.PNG",
    website: "https://www.omegawatches.com",
    description: "Omega SA is a Swiss luxury watchmaker famed for its innovative watchmaking.",
    foundedInformation: {
      year: 1848,
      details: "Founded in La Chaux-de-Fonds, Switzerland",
    },
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Omega_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Omega_2_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/O_IMG_0476.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/O_IMG_8409.JPG",
    ],
    displayBySeries: true,
  },
  {
    name: BrandsEnum.CHOPARD,
    logoImg: "public/assets/Images/Brands_Logos/chopard_logo.PNG",
    website: "https://www.chopard.com",
    description:
      "Chopard is a Swiss manufacturer and retailer of luxury watches, jewelry, and accessories.",
    foundedInformation: {
      year: 1860,
      details: "Founded in Sonvilier, Switzerland",
    },
    displayBySeries: false,
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Chopard_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Chopard_2_Background.JPG",
    ],
  },
  {
    name: BrandsEnum.TAG_HEUER,
    logoImg: "public/assets/Images/Brands_Logos/tag_heuer_logo.PNG",
    website: "https://www.tagheuer.com",
    description:
      "TAG Heuer is a Swiss luxury watchmaker known for its sports watches and chronographs.",
    foundedInformation: {
      year: 1860,
      details: "Founded in Saint-Imier, Switzerland",
    },
    displayBySeries: true,
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Tag_Heuer_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/TH_IMG_6641.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/TH_IMG_6642.JPG",
    ],
  },
  {
    name: BrandsEnum.PORSCHE_DESIGN,
    logoImg: "public/assets/Images/Brands_Logos/porsche_design_logo.PNG",
    website: "https://www.porsche-design.com",
    description:
      "Porsche Design is a German company known for its high-end accessories, including watches.",
    foundedInformation: {
      year: 1972,
      details: "Founded in Stuttgart, Germany",
    },
    displayBySeries: true,
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Porsche_Design_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Porsche_Design_2_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Porsche_Design_3_Background.JPG",
    ],
  },
  {
    name: BrandsEnum.MAURICE_LACROIX,
    logoImg: "public/assets/Images/Brands_Logos/maurice_lacroix_logo.PNG",
    website: "https://www.mauricelacroix.com",
    description:
      "Maurice Lacroix is a Swiss luxury watchmaker recognized for its commitment to traditional watchmaking craftsmanship combined with modern design.",
    foundedInformation: {
      year: 1975,
      details: "Founded in Saignelégier, Switzerland",
    },
    displayBySeries: false,
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Maurice_Lacroix_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Maurice_Lacroix_2_Background.JPG",
    ],
  },
  {
    name: BrandsEnum.RAYMOND_WEIL,
    logoImg: "public/assets/Images/Brands_Logos/Raymond_weil_logo.PNG",
    website: "https://www.raymond-weil.com",
    description:
      "Raymond Weil is a Swiss luxury watchmaker known for its elegant and refined timepieces.",
    foundedInformation: {
      year: 1976,
      details: "Founded in Geneva, Switzerland",
    },
    displayBySeries: true,
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Raymond_Weil_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Raymond_Weil_2_Background.JPG",
    ],
  },
  {
    name: BrandsEnum.TISSOT,
    logoImg: "public/assets/Images/Brands_Logos/tissot_logo.PNG",
    website: "https://www.tissotwatches.com",
    description:
      "Tissot is a Swiss watchmaker offering a wide range of timepieces that combine precision and style.",
    foundedInformation: {
      year: 1853,
      details: "Founded in Le Locle, Switzerland",
    },
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Tissot_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Tissot_2_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Tissot_3_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Tissot_4_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/T_IMG_0605.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/T_IMG_4567.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/T_IMG_4570.JPG",
      "public/assets/Images/Brands_Backgrounds/Images/T_IMG_4577.JPG",
    ],
    displayBySeries: true,
  },
  {
    name: BrandsEnum.SEIKO,
    logoImg: "public/assets/Images/Brands_Logos/seiko_logo.PNG",
    website: "https://www.seikowatches.com",
    description:
      "Seiko is a Japanese watchmaker renowned for its technological advancements and wide range of timepieces.",
    foundedInformation: {
      year: 1881,
      details: "Founded in Tokyo, Japan",
    },
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Seiko_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Seiko_2_Background.JPG",
    ],
    displayBySeries: true,
  },
  {
    name: BrandsEnum.SAID,
    logoImg: "public/assets/Images/Brands_Logos/said_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
    displayBySeries: false,
  },
  {
    name: BrandsEnum.PRYNGEPS,
    logoImg: "public/assets/Images/Brands_Logos/pryngeps_logo.PNG",
    website: "https://www.pryngeps.it",
    description:
      "Pryngeps is an Italian watch brand known for its stylish and affordable timepieces.",
    foundedInformation: {
      year: 1956,
      details: "Founded in Milan, Italy",
    },
  },
  {
    name: BrandsEnum.SOLVIL_ET_TITUS,
    logoImg: "public/assets/Images/Brands_Logos/titus_logo.PNG",
    website: "https://www.solvil-et-titus.com",
    description:
      "Solvil et Titus is a Swiss luxury watch brand known for its heritage and craftsmanship.",
    foundedInformation: {
      year: 1887,
      details: "Founded in La Chaux-de-Fonds, Switzerland",
    },
  },
  {
    name: BrandsEnum.VACHERON_CONSTANTIN,
    logoImg: "public/assets/Images/Brands_Logos/vacheron_constantin_logo.PNG",
    website: "https://www.vacheron-constantin.com",
    description:
      "Vacheron Constantin is the world's oldest watch Manufacture, operating continuously since 1755. The Maison creates timepieces with unique technical and aesthetic signatures, perpetuating a proud heritage through generations of master craftsmen.  ",
    foundedInformation: {
      year: 1755,
      details: "Founded in Geneva, Switzerland",
    },
  },

  /*{
    name: BrandsEnum.HEUER,
    logoImg: "public/assets/Images/Brands_Logos/heuer_logo.PNG",
  },*/

  {
    name: BrandsEnum.UNIVERSAL_GENEVE,
    logoImg: "public/assets/Images/Brands_Logos/universal_geneve_logo.PNG",
    website: "https://www.universalgeneve.com/",
    description:
      "Universal Genéve is a Swiss luxury watch brand known for its heritage, in-house movements and craftsmanship.",
    foundedInformation: {
      year: 1894,
      details: "Founded in Le Locle, Switzerland",
    },
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Universal_Geneve_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Universal_Geneve_3_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Universal_Geneve_2_Background.JPG",
    ],
  },
  {
    name: BrandsEnum.NOVART,
    logoImg: "public/assets/Images/Brands_Logos/novart_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
    displayBySeries: true,
  },

  {
    name: BrandsEnum.TIMEX,
    logoImg: "public/assets/Images/Brands_Logos/timex_logo.PNG",
    website: "https://www.timex.com",
    description:
      "Timex is an American watchmaker known for its wide range of affordable and durable timepieces.",
    foundedInformation: {
      year: 1854,
      details: "Founded in Waterbury, Connecticut, USA",
    },
  },
  {
    name: BrandsEnum.GIRARD_PERREGAUX,
    logoImg: "public/assets/Images/Brands_Logos/girard_perregaux_logo.PNG",
    website: "https://www.girard-perregaux.com/",
    description:
      "Swiss watchmaker founded in La Chaux-de-Fonds, Switzerland, and recognized as a high-end brand in the global luxury watch market.",
    displayBySeries: false,
    foundedInformation: {
      year: 1791,
      details: "Founded in La Chaux-de-Fonds, Switzerland; now based in Barcelona, Spain",
    },
  },

  {
    name: BrandsEnum.LUCERNE,
    logoImg: "public/assets/Images/Brands_Logos/Lucerne_logo.PNG",
  },
  {
    name: BrandsEnum.LORUS,
    logoImg: "public/assets/Images/Brands_Logos/lorus_logo.PNG",
    website: "https://www.loruswatches.com",
    description:
      "Lorus is a watch brand offering a variety of stylish and affordable timepieces, known for their reliability and value.",
    foundedInformation: {
      year: 1982,
      details: "Introduced by Seiko Watch Corporation, Japan",
    },
  },
  {
    name: BrandsEnum.CELSUS,
    logoImg: "public/assets/Images/Brands_Logos/celsus_logo.PNG",
  },
  {
    name: BrandsEnum.CAUNY,
    logoImg: "public/assets/Images/Brands_Logos/cauny_logo.PNG",
    website: "https://www.cauny.com",
    description:
      "Cauny is a historic watch brand known for its elegant designs and quality craftsmanship.",
    foundedInformation: {
      year: 1927,
      details: "Founded in La Chaux-de-Fonds, Switzerland",
    },
    displayBySeries: true,
  },
  {
    name: BrandsEnum.CUERVO_Y_SOBRINOS,
    logoImg: "public/assets/Images/Brands_Logos/cuervo_y_sobrinos_logo.PNG",
    website: "https://www.cuervoysobrinos.com/en/",
    description:
      "Cuervo y Sobrinos is a historic watch brand known for its elegant designs and quality craftsmanship. \n\
      The company began as a jewelry store and later became known for its luxury watches",
    foundedInformation: {
      year: 1882,
      details: "Founded in Habana, Cuba",
    },
    backgrounImages: [
      "public/assets/Images/Brands_Backgrounds/Cuervo_y_Sobrinos_1_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Cuervo_y_Sobrinos_2_Background.JPG",
      "public/assets/Images/Brands_Backgrounds/Cuervo_y_Sobrinos_3_Background.JPG",
    ],
    displayBySeries: false,
  },

  {
    name: BrandsEnum.CERTINA,
    logoImg: "public/assets/Images/Brands_Logos/certina_logo.PNG",
    website: "https://www.certina.com/en",
    description:
      "Certina is a historic watch brand known for its elegant designs and quality craftsmanship.",
    foundedInformation: {
      year: 1988,
      details: "Founded in Grenchen, Switzerland",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.CAMEL_TROPHY,
    logoImg: "public/assets/Images/Brands_Logos/camel_logo.PNG",
  },
  {
    name: BrandsEnum.CORTICIMA,
    logoImg: "public/assets/Images/Brands_Logos/corticima_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },

  {
    name: BrandsEnum.ZODIAC,
    logoImg: "public/assets/Images/Brands_Logos/zodiac_logo.PNG",
    website: "https://www.zodiacwatches.com",
    description:
      "Zodiac is a Swiss watch brand recognized for its adventurous spirit and innovative designs, particularly in dive watches.",
    foundedInformation: {
      year: 1882,
      details: "Founded in Le Locle, Switzerland",
    },
  },
  {
    name: BrandsEnum.ADMES,
    logoImg: "public/assets/Images/Brands_Logos/admes_logo.PNG",
  },
  {
    name: BrandsEnum.ARGUS,
    logoImg: "public/assets/Images/Brands_Logos/argus_logo.PNG",
  },
  {
    name: BrandsEnum.AUREUS,
    logoImg: "public/assets/Images/Brands_Logos/aureus_logo.PNG",
  },
  {
    name: BrandsEnum.DOXA,
    logoImg: "public/assets/Images/Brands_Logos/doxa_logo.PNG",
  },

  {
    name: BrandsEnum.DOUGLAS,
    logoImg: "public/assets/Images/Brands_Logos/douglas_logo.PNG",
  },
  {
    name: BrandsEnum.DUBOIS,
    logoImg: "public/assets/Images/Brands_Logos/dubois_logo.PNG",
    website: "https://duboisfils.ch/en/watches",
    description:
      "DuBois et fils is a Swiss luxury watch brand. It is recognized as Switzerland's oldest watch factory, continuing uninterrupted production since its founding",
    foundedInformation: {
      year: 1751,
      details: "Founded in Le Locle, Switzerland",
    },
  },
  {
    name: BrandsEnum.AMER,
    logoImg: "public/assets/Images/Brands_Logos/amer_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.AMYRIA,
    logoImg: "public/assets/Images/Brands_Logos/amyria_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.ARAUTO,
    logoImg: "public/assets/Images/Brands_Logos/arauto_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
    displayBySeries: false,
  },
  {
    name: BrandsEnum.BAUME_MERCIER,
    logoImg: "public/assets/Images/Brands_Logos/baume_mercier_logo.PNG",
    website: "https://www.baume-et-mercier.com/",
    description:
      "Baume et Mercier is a Swiss luxury watch brand. Since its origin, the brand continued production since its founding",
    foundedInformation: {
      year: 1830,
      details: "Founded in Geneve, Switzerland",
    },
  },

  {
    name: BrandsEnum.BELEX,
    logoImg: "public/assets/Images/Brands_Logos/belex_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.BERGEON,
    logoImg: "public/assets/Images/Brands_Logos/bergeon_logo.PNG",
  },
  {
    name: BrandsEnum.BUREN,
    logoImg: "public/assets/Images/Brands_Logos/buren_logo.PNG",
  },
  {
    name: BrandsEnum.BARRETT,
    logoImg: "public/assets/Images/Brands_Logos/barrett_logo.PNG",
  },
  {
    name: BrandsEnum.CRISTAL_WATCH,
    logoImg: "public/assets/Images/Brands_Logos/cristal_watch_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.CRISTALOR,
    logoImg: "public/assets/Images/Brands_Logos/cristalor_logo.PNG",
  },
  {
    name: BrandsEnum.CALYPSO,
    logoImg: "public/assets/Images/Brands_Logos/calypso_logo.PNG",
  },
  {
    name: BrandsEnum.ROYAL_GEOGRAPHICAL_SOCIETY,
    logoImg: "public/assets/Images/Brands_Logos/delma_logo.PNG",
  },
  {
    name: BrandsEnum.EMES,
    logoImg: "public/assets/Images/Brands_Logos/Emes_logo.PNG",
  },
  {
    name: BrandsEnum.EUSI,
    logoImg: "public/assets/Images/Brands_Logos/eusi_logo.PNG",
  },
  {
    name: BrandsEnum.ELETTA,
    logoImg: "public/assets/Images/Brands_Logos/eletta_logo.PNG",
    description:
      "Eletta was created in 1950, being registered simultaneously in Portugal and Switzerland.",
    foundedInformation: {
      year: 1950,
      details: "Portugal and Switzerland",
    },
    website: "https://eletta.pt/",
  },
  {
    name: BrandsEnum.FERRARI,
    logoImg: "public/assets/Images/Brands_Logos/Ferrari_Watches_logo.PNG",
    website: "https://store.ferrari.com/en-us/men/watches",
    description:
      "Ferrari offers a collection of watches that embody the brand's passion for speed and excellence, featuring designs inspired by their iconic cars.",
    foundedInformation: {
      year: 1947,
      details: "Founded in Maranello, Italy",
    },
  },
  {
    name: BrandsEnum.FESTINA,
    logoImg: "public/assets/Images/Brands_Logos/Festina_Watches_logo.PNG",
    website: "https://www.festina.com",
    description:
      "Festina is a Spanish watch brand offering a range of stylish and reliable timepieces, known for their quality and design.",
    foundedInformation: {
      year: 1902,
      details: "Founded in La Chaux-de-Fonds, Switzerland; now based in Barcelona, Spain",
    },
  },

  {
    name: BrandsEnum.FONTAINE,
    logoImg: "public/assets/Images/Brands_Logos/fontaine_logo.PNG",
  },
  {
    name: BrandsEnum.FORTIS,
    logoImg: "public/assets/Images/Brands_Logos/fortis_logo.PNG",
  },
  {
    name: BrandsEnum.GREENWICH,
    logoImg: "public/assets/Images/Brands_Logos/greenwich logo.PNG",
  },
  {
    name: BrandsEnum.HELMA,
    logoImg: "public/assets/Images/Brands_Logos/helma_logo.PNG",
  },
  {
    name: BrandsEnum.HERMES,
    logoImg: "public/assets/Images/Brands_Logos/hermes_logo.PNG",
  },
  {
    name: BrandsEnum.HIPCO,
    logoImg: "public/assets/Images/Brands_Logos/hipco_logo.PNG",
  },
  {
    name: BrandsEnum.JAGUAR_FRAGRANCES,
    logoImg: "public/assets/Images/Brands_Logos/jaguar_logo.PNG",
  },
  {
    name: BrandsEnum.JOMEL,
    logoImg: "public/assets/Images/Brands_Logos/jomel_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
    displayBySeries: false,
  },
  {
    name: BrandsEnum.KELTON,
    logoImg: "public/assets/Images/Brands_Logos/kelton_logo.PNG",
  },
  {
    name: BrandsEnum.LANCO,
    logoImg: "public/assets/Images/Brands_Logos/lanco_logo.PNG",
  },
  {
    name: BrandsEnum.LATINO,
    logoImg: "public/assets/Images/Brands_Logos/latino_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.LORENZ,
    logoImg: "public/assets/Images/Brands_Logos/lorenz_logo.PNG",
    website: "https://www.lorenz.it",
    description:
      "Lorenz is an Italian watch brand known for its blend of traditional craftsmanship and modern design.",
    foundedInformation: {
      year: 1934,
      details: "Founded in Milan, Italy",
    },
  },
  {
    name: BrandsEnum.MASERATI,
    logoImg: "public/assets/Images/Brands_Logos/maserati_logo.PNG",
  },
  {
    name: BrandsEnum.MARTINI,
    logoImg: "public/assets/Images/Brands_Logos/martini_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.MERCEDES_BENZ,
    logoImg: "public/assets/Images/Brands_Logos/mercedes_benz_logo.PNG",
  },
  {
    name: BrandsEnum.MIURA,
    logoImg: "public/assets/Images/Brands_Logos/miura_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.MONUMENTAL,
    logoImg: "public/assets/Images/Brands_Logos/monumental_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.MOMO_DESIGN,
    logoImg: "public/assets/Images/Brands_Logos/momo_design_logo.PNG",
    website: "https://en.momodesign.com/",
  },
  {
    name: BrandsEnum.NATALIS,
    logoImg: "public/assets/Images/Brands_Logos/natalis_logo.PNG",
  },
  {
    name: BrandsEnum.NOBREZA,
    logoImg: "public/assets/Images/Brands_Logos/nobreza_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },

  {
    name: BrandsEnum.OSCO,
    logoImg: "public/assets/Images/Brands_Logos/osco_logo.PNG",
  },
  {
    name: BrandsEnum.ONE,
    logoImg: "public/assets/Images/Brands_Logos/One_logo.PNG",
  },
  {
    name: BrandsEnum.OMODOX,
    logoImg: "public/assets/Images/Brands_Logos/omodox_logo.PNG",
  },
  {
    name: BrandsEnum.OLMA,
    logoImg: "public/assets/Images/Brands_Logos/olma_logo.PNG",
  },
  {
    name: BrandsEnum.ORFINA,
    logoImg: "public/assets/Images/Brands_Logos/orfina_logo.PNG",
  },
  {
    name: BrandsEnum.ORIENT,
    logoImg: "public/assets/Images/Brands_Logos/orient_logo.PNG",
  },
  {
    name: BrandsEnum.PROVITA,
    logoImg: "public/assets/Images/Brands_Logos/Provita_logo.PNG",
  },
  {
    name: BrandsEnum.POLJOT,
    logoImg: "public/assets/Images/Brands_Logos/poljot_logo.PNG",
  },
  {
    name: BrandsEnum.PHILIP_WATCH,
    logoImg: "public/assets/Images/Brands_Logos/philipe_watch_logo.PNG",
  },
  {
    name: BrandsEnum.RADIANT,
    logoImg: "public/assets/Images/Brands_Logos/radiant_logo.PNG",
  },
  {
    name: BrandsEnum.RELIDE,
    logoImg: "public/assets/Images/Brands_Logos/relide_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.RONE,
    logoImg: "public/assets/Images/Brands_Logos/rone_logo.PNG",
  },
  {
    name: BrandsEnum.ROMAR,
    logoImg: "public/assets/Images/Brands_Logos/romar_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.UTINA,
    logoImg: "public/assets/Images/Brands_Logos/utina_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.SIGNO,
    logoImg: "public/assets/Images/Brands_Logos/signo_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.SECTOR,
    logoImg: "public/assets/Images/Brands_Logos/sector_logo.PNG",
  },
  {
    name: BrandsEnum.SAINT_HONORE,
    logoImg: "public/assets/Images/Brands_Logos/saint_honore_logo.PNG",
  },
  {
    name: BrandsEnum.TONINO_LAMBORGHINI,
    logoImg: "public/assets/Images/Brands_Logos/tonino_lamborghini_logo.PNG",
  },
  {
    name: BrandsEnum.TOURIST,
    logoImg: "public/assets/Images/Brands_Logos/tourist_logo.PNG",
  },
  {
    name: BrandsEnum.TISSOURE,
    logoImg: "public/assets/Images/Brands_Logos/tissoure_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.TAUNUS,
    logoImg: "public/assets/Images/Brands_Logos/taunus_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
  },
  {
    name: BrandsEnum.TECNAL,
    logoImg: "public/assets/Images/Brands_Logos/tecnal_logo.PNG",
    description: "Vintage Portuguese brand with Swiss Made parts and assembly.",
    displayBySeries: false,
  },
  {
    name: BrandsEnum.WYLER_VETTA,
    logoImg: "public/assets/Images/Brands_Logos/wyler_vetta_logo.PNG",
    displayBySeries: false,
    website: "https://wylervetta.com",
    description:
      "Wyler Vetta is an Italian watch brand known for its blend of traditional craftsmanship and modern design.",
    foundedInformation: {
      year: 1924,
      details: "Founded in Biel, Switzerland, and Lake Maggiore, Italy",
    },
  },
  {
    name: BrandsEnum.CORTEBERT,
    logoImg: "public/assets/Images/Brands_Logos/cortebert_logo.PNG",
    description:
      "Cortébert was a Swiss manufacture that made its own movements, supplied calibers to other brands and was known for its railway watches; it closed in the quartz crisis.",
    foundedInformation: {
      year: 1790,
      details: "Founded in Cortébert, Switzerland",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.HERTIG,
    logoImg: "public/assets/Images/Brands_Logos/hertig_logo.PNG",
    description:
      "Charles Hertig's export house in Biel sold Certina-made watches under the Hertig name, mainly in Portugal, from the 1930s to the 1950s.",
    displayBySeries: false,
  },
  {
    name: BrandsEnum.ERNEST_BOREL,
    logoImg: "public/assets/Images/Brands_Logos/ernest_borel_logo.PNG",
    website: "https://www.ernestborel.ch/en/",
    description:
      "Ernest Borel is a Swiss watch brand founded in Neuchâtel by Jules Borel and Paul Courvoisier and run by the Borel family until 1975.",
    foundedInformation: {
      year: 1856,
      details: "Founded in Neuchâtel, Switzerland",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.SERGINES,
    logoImg: "public/assets/Images/Brands_Logos/sergines_logo.PNG",
  },
  {
    name: BrandsEnum.RECORD,
    logoImg: "public/assets/Images/Brands_Logos/record_logo.PNG",
    description:
      "Record Watch Co. was a Swiss manufacture in Tramelan; Longines took a majority stake in 1961 and the brand closed in 1991.",
    foundedInformation: {
      year: 1903,
      details: "Founded in Tramelan, Switzerland",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.BENRUS,
    logoImg: "public/assets/Images/Brands_Logos/benrus_logo.PNG",
    description:
      "Benrus is an American watch company founded by the Lazrus brothers, who imported Swiss movements and cased them in New York; its watches served the US military from WWII to Vietnam.",
    foundedInformation: {
      year: 1921,
      details: "Founded in New York City, USA",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.BVLGARI,
    logoImg: "public/assets/Images/Brands_Logos/bvlgari_logo.PNG",
    website: "https://www.bulgari.com",
    description:
      "Bvlgari is an Italian jeweller founded in Rome by Greek silversmith Sotirios Voulgaris; its watches are made in Switzerland, and the Diagono (1988) was its first sports watch.",
    foundedInformation: {
      year: 1884,
      details: "Founded in Rome, Italy",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.WM_OF_SWITZERLAND,
    logoImg: "public/assets/Images/Brands_Logos/wm_of_switzerland_logo.PNG",
  },
  {
    name: BrandsEnum.ANCORA,
    logoImg: "public/assets/Images/Brands_Logos/ancora_logo.PNG",
  },
  {
    name: BrandsEnum.ROAMER,
    logoImg: "public/assets/Images/Brands_Logos/roamer_logo.PNG",
    website: "https://roamer.ch",
    description:
      "Roamer is a Swiss watch manufacturer founded in Solothurn by Fritz Meyer; its movements were made in-house under the MST (Meyer & Stüdeli) name.",
    foundedInformation: {
      year: 1888,
      details: "Founded in Solothurn, Switzerland",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.RUBY,
    logoImg: "public/assets/Images/Brands_Logos/ruby_logo.PNG",
  },
  {
    name: BrandsEnum.RHODES,
    logoImg: "public/assets/Images/Brands_Logos/rhodes_logo.PNG",
  },
  {
    name: BrandsEnum.CARFO,
    logoImg: "public/assets/Images/Brands_Logos/carfo_logo.PNG",
  },
  {
    name: BrandsEnum.ALMERY,
    logoImg: "public/assets/Images/Brands_Logos/almery_logo.PNG",
    description: "Vintage brand imported to Portugal, with both German-made and Swiss-made models.",
    displayBySeries: false,
  },
  {
    name: BrandsEnum.ANKER,
    logoImg: "public/assets/Images/Brands_Logos/anker_logo.PNG",
  },
  {
    name: BrandsEnum.STUDIO,
    logoImg: "public/assets/Images/Brands_Logos/studio_logo.PNG",
  },
  {
    name: BrandsEnum.SOREL,
    logoImg: "public/assets/Images/Brands_Logos/sorel_logo.PNG",
  },
  {
    name: BrandsEnum.ALPINA,
    logoImg: "public/assets/Images/Brands_Logos/alpina_logo.PNG",
    website: "https://alpinawatches.com",
    description:
      "Alpina is a Swiss watch brand founded in Winterthur by Gottlieb Hauser as the Alpina Union Horlogère, a cooperative of independent Swiss watchmakers.",
    foundedInformation: {
      year: 1883,
      details: "Founded in Winterthur, Switzerland",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.REGINES,
    logoImg: "public/assets/Images/Brands_Logos/regines_logo.PNG",
  },
  {
    name: BrandsEnum.DARWIL,
    logoImg: "public/assets/Images/Brands_Logos/darwil_logo.PNG",
  },
  {
    name: BrandsEnum.MATHEY_TISSOT,
    logoImg: "public/assets/Images/Brands_Logos/mathey_tissot_logo.PNG",
    website: "https://matheytissot.com/",
    description:
      "Mathey-Tissot is a Swiss watch manufacturer founded by Edmond Mathey-Tissot in Les Ponts-de-Martel, known for its repeater pocket watches; it is unrelated to Tissot.",
    foundedInformation: {
      year: 1886,
      details: "Founded in Les Ponts-de-Martel, Switzerland",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.CORNAVIN,
    logoImg: "public/assets/Images/Brands_Logos/cornavin_logo.PNG",
    description:
      "Cornavin is a Geneva watch brand named after the city's Cornavin district; its signature appears on Venus big-date calibres of the 1950s.",
    displayBySeries: false,
  },
  {
    name: BrandsEnum.LONGINES,
    logoImg: "public/assets/Images/Brands_Logos/longines_logo.PNG",
    website: "https://www.longines.com",
    description:
      "Longines is a Swiss watch manufacturer founded by Auguste Agassiz in Saint-Imier; it has been part of the Swatch Group since 1983.",
    foundedInformation: {
      year: 1832,
      details: "Founded in Saint-Imier, Switzerland",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.JUNGHANS,
    logoImg: "public/assets/Images/Brands_Logos/junghans_logo.PNG",
    website: "https://www.junghans.de",
    description:
      "Junghans is a German watch and clock manufacturer founded in Schramberg in 1861; it made its first wristwatch in the 1920s and launched the Astro-Quartz in 1971.",
    foundedInformation: {
      year: 1861,
      details: "Founded in Schramberg, Germany",
    },
    displayBySeries: false,
  },
  {
    name: BrandsEnum.LANCIA,
    logoImg: "public/assets/Images/Brands_Logos/lancia_logo.PNG",
    description:
      "Lancia is a Swiss watch brand imported to Portugal and listed under Vulcain et Volta / Ditisheim & Co., found mostly on watches of the late 1960s and 1970.",
    displayBySeries: false,
  },
];
