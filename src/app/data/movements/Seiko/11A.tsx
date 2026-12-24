import { CaliberBrandsEnum, FrequencyEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const SEIKO_11A: Caliber = {
  // Title
  title: "Seiko 11A",
  //Description
  description:
    "A small hand-wound calibre from Seiko's 11 series, about 15 × 13 mm, used in 1970s watches.\n" +
    "Found with 17 or 21 jewels.",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Seiko 11A": "https://ranfft.org/caliber/9575-Seiko-11A",
  },
  // sliderImages
  sliderImages: [],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.SEIKO,
    // ModelReference
    modelReference: "11A",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_21600,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: undefined,
    // Functions
    functions: "Hours, Minutes, Sweep Seconds",
    // Battery
    battery: undefined,
  },
};

export default SEIKO_11A;
