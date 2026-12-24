import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const OMEGA_30T2: Caliber = {
  // Title
  title: "Omega 30T2",
  //Description
  description:
    "In-house Omega 30 mm calibre, launched in 1939. In 1949 Omega moved to three-digit calibre numbers and the 30T2 became the 260; the family was made until 1963.",

  // UsefullLinks
  usefullLinks: {
    "Ranfft Omega 30T2": "https://ranfft.org/caliber/8414-Omega-30T2",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Omega/cal_30T2/Omega_cal_30T2_1.JPG",
    "public/assets/Images/Movements/Omega/cal_30T2/Omega_cal_30T2_2.JPG",
    "public/assets/Images/Movements/Omega/cal_30T2/Omega_cal_30T2_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.OMEGA,
    // ModelReference
    modelReference: "30T2",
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

export default OMEGA_30T2;
