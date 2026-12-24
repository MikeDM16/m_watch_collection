import { CaliberBrandsEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const DD_2000_ETA_955_232: Caliber = {
  // Title
  title: "LWO 185.30 - Dubois Depraz 2000 on ETA 955.232",
  //Description
  description:
    "Lemania LWO 185 and 283 movements are a combination of an ESA/ETA base movement with a Dubois Dépraz 2000 chronograph module. \n" +
    "- LWO 185.30 has 26 jewels and the chronograph module is driven by a quartz ESA 555.232 (ETA 955.232) base movement. \n" +
    "- LWO 283.30 has 40 jewels and is powered by the automatic ETA 2892-2 movement. \n\n" +
    "Lemania, Heuer and Dubois Dépraz developed the movement from the late 1970s, originally for Heuer. \n" +
    "Many Heuer and TAG Heuer watches with chronograph movements in the 1980s-90s used the LWO 185/283. \n\n" +
    "When Piaget/Lemania took over Heuer, they changed the deal to allow Lemania to sell the movement more broadly. " +
    "Audemars Piguet also used a Dubois Dépraz 2000-family module, on another base: the first Royal Oak Offshore (25721, 1993) has cal. 2126/2840, a Jaeger-LeCoultre 889 base with a Dubois Dépraz 2840 chronograph module.",

  // UsefullLinks
  usefullLinks: {
    "TAG Heuer: Titanium series (Calibre 185)":
      "https://www.tagheuer.com/int/en/vintage-collection/tag-heuer-titanium-series.html",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/DuboisDepraz/DD_2000_ETA_955_232/LWO_283_1.JPG",
    "public/assets/Images/Movements/DuboisDepraz/DD_2000_ETA_955_232/LWO_283_2.JPG",
    "public/assets/Images/Movements/DuboisDepraz/DD_2000_ETA_955_232/DD_2000_955_1.JPG",
    "public/assets/Images/Movements/DuboisDepraz/DD_2000_ETA_955_232/DD_2000_955_2.JPG",
    "public/assets/Images/Movements/DuboisDepraz/DD_2000_ETA_955_232/DD_2000_955_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.DUBOIS_DEPRAZ,
    // ModelReference
    modelReference: "LWO 185.30 (DD 2000 on ETA 955.232)",
    // Type
    type: MovementWatchTypeEnum.MECA_QUARTZ,
    // Frequency
    frequency: undefined,
    // Jewels
    jewels: JewelsNumberEnum.J_26,
    // Reserve
    reserve: undefined,
    // Functions
    functions: "12h 30M Meca Chronograph, Date, Hours, Minutes, Seconds",
    // Battery
    battery: "395",
  },
};

export default DD_2000_ETA_955_232;
