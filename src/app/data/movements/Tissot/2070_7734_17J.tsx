import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const TISSOT_2070_7734_17J: Caliber = {
  // Title
  title: "Tissot 2070 (Valjoux 7734)",
  //Description
  description:
    "Chronograph based on the Valjoux 7734. Similar to the 7733, but adds a date complication at 6 o'clock. \n\n \
  Produced from 1969 until 1978.",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Valjoux 7733 (7730–7737 family)": "https://ranfft.org/caliber/10534-Valjoux-7733",
  },

  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Tissot/2060/7734_1.JPG",
    "public/assets/Images/Movements/Tissot/2060/7734_2.JPG",
    "public/assets/Images/Movements/Tissot/2060/2060_7734_1.JPG",
    "public/assets/Images/Movements/Tissot/2060/2060_7734_2.JPG",
    "public/assets/Images/Movements/Tissot/2060/2060_7734_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.TISSOT,
    // ModelReference
    modelReference: "2070",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_45,
    // Functions
    functions:
      "Hours, Minutes, Central Chronograph seconds, 9 o'clock seconds subdial, 3 o'clock 30 minutes subdial, date at 6 o'clock",
    // Battery
    battery: undefined,
  },
};

export default TISSOT_2070_7734_17J;
