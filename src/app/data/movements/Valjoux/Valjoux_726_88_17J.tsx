import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const VALJOUX_726_88_17J: Caliber = {
  // Title
  title: "Valjoux 886",
  //Description
  description:
    "Valjoux 886 is the 21,600 A/h successor of the Valjoux 88: a hand-wound column-wheel chronograph of the Valjoux 72 family with triple calendar (day and month windows, central date hand) and moon phase. \n\
    It shares its base with the 726 and 730, and many of its plates are stamped “730” rather than 886; this one's bridge reads 726. Brands used it in 1980s re-editions (Heuer, Ulysse Nardin, Le Phare), often still calling it the Valjoux 88.\n\n\
    Family References \n\
    18000 A/h:\n\
    - 23 : base calibre\n\
    - 230: fly back\n\
    - 23C: calendar\n\
    - 72 : hour counter\n\
    - 720: hour counter, fly back\n\
    - 724: hour counter, 24h hand gear\n\
    - 72C: hour counter, calendar\n\
    - 78 : no chronograph, calendar\n\
    - 88 : hour counter, calendar, moon phase\n\
    - 90 : no chronograph, calendar, moon phase\n\
    21600 A/h:\n\
    - 236: base calibre\n\
    - 234: date (window)\n\
    - 235: fly back\n\
    - 237: date (window), fly back\n\
    - 725: hour counter, fly back\n\
    - 726: hour counter\n\
    - 729: hour counter, 24h hand gear\n\
    - 730: hour counter, calendar\n\
    - 886: hour counter, calendar, moon phase",

  // UsefullLinks
  usefullLinks: {
    "Ranfft Valjoux 88": "https://ranfft.org/caliber/10541-Valjoux-88",
    "Grail Watch Reference Valjoux 726": "https://reference.grail-watch.com/movement/valjoux-726/",
    "Grail Watch Reference Valjoux 88": "https://reference.grail-watch.com/movement/valjoux-88/",
    "Emmy Watch Valjoux 77": "https://www.emmywatch.com/db/movement/valjoux--726/",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Valjoux/Valjoux_726_88_17J/Valjoux_726_88_17J_0.JPG",
    "public/assets/Images/Movements/Valjoux/Valjoux_726_88_17J/Valjoux_726_88_17J_3.JPG",
    "public/assets/Images/Movements/Valjoux/Valjoux_726_88_17J/Valjoux_726_88_17J_5.JPG",
    "public/assets/Images/Movements/Valjoux/Valjoux_726_88_17J/Valjoux_726_88_17J_1.JPG",
    "public/assets/Images/Movements/Valjoux/Valjoux_726_88_17J/Valjoux_726_88_17J_2.JPG",
    "public/assets/Images/Movements/Valjoux/Valjoux_726_88_17J/Valjoux_726_88_17J_4.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.VALJOUX,
    // ModelReference
    modelReference: "886",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_21600,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_48,
    // Functions
    functions:
      "Moon phase, Day and Month windows, Date by central hand, Hours, Minutes, Sub Seconds at 9 o'clock, Central Chronograph Seconds, 3 o'clock 30-minute and 6 o'clock 12-hour counters",
    // Battery
    battery: undefined,
  },
};

export default VALJOUX_726_88_17J;
