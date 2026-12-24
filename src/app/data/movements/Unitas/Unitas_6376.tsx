import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const UNITAS_6376: Caliber = {
  // Title
  title: "Unitas 6376",
  //Description
  description:
    "Hand-wound Unitas calibre with small seconds and Incabloc shock protection: 13''' (29.4 mm) and 3.85 mm high. It is the no-date version of the Unitas 6380.\n\
  Caliber Family\n\
  - 6376: No Date\n\
  - 6380: Date\n\
  - 6388: Day and Date, no seconds\n",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Unitas 6376": "https://ranfft.org/caliber/10314-Unitas-6376",
  },
  // sliderImages
  sliderImages: [],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.UNITAS,
    // ModelReference
    modelReference: "6376",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_21600,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_47,
    // Functions
    functions: "Hours, Minutes, Sub Seconds at 6 o'clock",
    // Battery
    battery: undefined,
  },
};

export default UNITAS_6376;
