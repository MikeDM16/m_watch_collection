import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const OMEGA_410: Caliber = {
  // Title
  title: "Omega 410",
  //Description
  description:
    "Manual-wind calibre from 1951: 26.5 mm, 17 jewels, shock-protected and antimagnetic, with small seconds. The 420 is its sweep-seconds version.",

  // UsefullLinks
  usefullLinks: {
    "Ranfft Omega 410": "https://ranfft.org/caliber/8451-Omega-410",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Omega/Omega_cal_410/Omega_410_1.JPG",
    "public/assets/Images/Movements/Omega/Omega_cal_410/Omega_410_3.JPG",
    "public/assets/Images/Movements/Omega/Omega_cal_410/Omega_410_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.OMEGA,
    // ModelReference
    modelReference: "410",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_48,
    // Functions
    functions: "Hours, Minutes, Sub Seconds at 6 o'clock",
    // Battery
    battery: undefined,
  },
};

export default OMEGA_410;
