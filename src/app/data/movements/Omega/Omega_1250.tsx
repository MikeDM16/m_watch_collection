import { CaliberBrandsEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const OMEGA_1250: Caliber = {
  // Title
  title: "Omega Cal. 1250",
  //Description
  description:
    "Omega's 300 Hz tuning-fork calibre, based on the ESA 9162 that Ebauches SA built under Bulova licence from 1969, designed by Max Hetzel.\n" +
    "Date only; Omega's versions have copper-plated plates. Used in the f300Hz Electronic models.\n\n" +
    "Variants:\n" +
    "- 1250: ESA 9162, date\n" +
    "- 1255: ESA 9210, chronograph (Speedsonic)\n" +
    "- 1260: ESA 9164, day and date",
  // UsefullLinks
  usefullLinks: {
    "Caliber Corner Omega 1250": "https://calibercorner.com/omega-caliber-1250",
  },
  // sliderImages
  sliderImages: [],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.OMEGA,
    // ModelReference
    modelReference: "1250",
    // Type
    type: MovementWatchTypeEnum.TUNING_FORK,
    // Frequency (300 Hz tuning fork: FrequencyEnum is A/h only)
    frequency: undefined,
    // Jewels
    jewels: JewelsNumberEnum.J_12,
    // Reserve
    reserve: undefined,
    // Functions
    functions: "Date, Hours, Minutes, Sweep Seconds",
    // Battery
    battery: undefined,
  },
};

export default OMEGA_1250;
