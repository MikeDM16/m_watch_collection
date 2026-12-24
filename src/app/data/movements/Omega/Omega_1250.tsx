import { CaliberBrandsEnum, FrequencyEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const OMEGA_1250: Caliber = {
  // Title
  title: "Omega 1250",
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
    "Ranfft Omega 1250": "https://ranfft.org/caliber/8314-Omega-1250",
    "Caliber Corner Omega 1250": "https://calibercorner.com/omega-caliber-1250",
    "ESA 9162 technical sheet": "../Files/1451_eta 9162.pdf",
    "Omega 1250 service folders and ESA 9162 repair manual":
      "../Files/6288_ETA 9162 Repair Manual.pdf",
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
    frequency: FrequencyEnum.F_300HZ,
    // Jewels
    jewels: JewelsNumberEnum.J_12,
    // Reserve
    reserve: undefined,
    // Functions
    functions: "Date, Hours, Minutes, Sweep Seconds",
    // Battery
    battery: "344 (originally 343)",
  },
};

export default OMEGA_1250;
