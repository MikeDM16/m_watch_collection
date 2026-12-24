import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const ZENITH_106_15J: Caliber = {
  // Title
  title: "Zenith 106-50",

  //Description
  description:
    "Sweep-seconds version of Zenith's in-house 106, produced around 1948 until 1955.\n\
  Movement References:\n\
    -106 : sub second\n\
    -106-50: sweep second\n\
    -106-6: sub second, Incabloc\n\
    -106-50-6: sweep second, Incabloc\n\
    -106-S.C.: sweep second, Incabloc\n\
    -106-7: stem unlocking from dial side\n\
    -106-P: Mouvement pincé\n\
    -extension B: cam disc regulator\n",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Zenith 106": "https://ranfft.org/caliber/10763-Zenith-106",
    "Ranfft Zenith 106-50": "https://ranfft.org/caliber/10764-Zenith-106-50",
    "Ranfft Zenith 106-P": "https://ranfft.org/caliber/10771-Zenith-106-P",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Zenith/Cal_106_15J/Cal_106_15J_1.JPG",
    "public/assets/Images/Movements/Zenith/Cal_106_15J/Cal_106_15J_2.JPG",
  ],

  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.ZENITH,
    // ModelReference
    modelReference: "106-50",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_15,
    // Reserve
    reserve: ReserveHoursEnum.R_38,
    // Functions
    functions: "Hours, Minutes, Sweep Seconds",
    // Battery
    battery: undefined,
  },
};

export default ZENITH_106_15J;
