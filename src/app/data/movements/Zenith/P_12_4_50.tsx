import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const ZENITH_P_12_4_50: Caliber = {
  // Title
  title: "Zenith 12-4-50",

  //Description
  description:
    "Introduced around 1942.\n\
  Caliber series with small sub second:\n\
  - 12-4-P: sub second\n\
  - 12-4-50: sub second\n\
  - 12-4-P-6: sub second, Incabloc\n\
  \n\
  Caliber series with Central Sweep second:\n\
  - 12-4-P-50: sweep second\n\
  - 12-4-P-50-6: sweep second, Incabloc\n\
  - 12-4-P-7: stem unlocking from dial side\n",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Zenith 12-4-P": "https://ranfft.org/caliber/10782-Zenith-12-4-P",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Zenith/P12_4_50/P_12_4_50__0.JPG",
    "public/assets/Images/Movements/Zenith/P12_4_50/P_12_4_50__1.JPG",
  ],

  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.ZENITH,
    // ModelReference
    modelReference: "12-4-50",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_15,
    // Reserve
    reserve: ReserveHoursEnum.R_44,
    // Functions
    functions: "Hours, Minutes, Sub Seconds at 6 o'clock",
    // Battery
    battery: undefined,
  },
};

export default ZENITH_P_12_4_50;
