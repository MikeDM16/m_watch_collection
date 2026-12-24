import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const JUNGHANS_J86: Caliber = {
  // Title
  title: "Junghans J86",
  //Description
  description:
    "The Junghans J86 (686.70) is an 8¼ x 12''' manual-wind shaped movement, the first form movement Junghans designed and built itself. It replaced the Peseux-supplied J63 in 1937 and was made until 1939.\n" +
    "It has a two-arm screw balance, no shock protection and an indirect small seconds at 6 o'clock driven through a friction spring; the movement is marked 8.6.",
  // UsefullLinks
  usefullLinks: {
    "Junghans Vintage Junghans J86":
      "https://junghans-vintage.de/en/uhren/junghans-armbanduhr-kaliber/kaliberfamilie-junghans-686-junghans-j86/junghans-j86-junghans-68670/junghans-j86-junghans-68670.html",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Junghans/Junghans_86/Junghans_86_1.JPG",
    "public/assets/Images/Movements/Junghans/Junghans_86/Junghans_86_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.JUNGHANS,
    // ModelReference
    modelReference: "J86",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_15,
    // Reserve
    reserve: ReserveHoursEnum.R_51,
    // Functions
    functions: "Hours, Minutes, Sub Seconds at 6 o'clock",
    // Battery
    battery: undefined,
  },
};

export default JUNGHANS_J86;
