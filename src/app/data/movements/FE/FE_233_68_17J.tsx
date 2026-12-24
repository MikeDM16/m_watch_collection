import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const FE_233_68: Caliber = {
  // Title
  title: "FE (France Ebauche) 233-68",
  //Description
  description:
    "The no-date version of the FE 233-69. Previously known as Cupillard 233-68, before the brand joined France Ebauche.\n\
  Caliber Family\n\
  - 233-68: No Date\n\
  - 233-69: Date\n\
  - 233-70: Day and Date\n",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Cupillard 233-68": "https://ranfft.org/caliber/2087-Cupillard-233-68",
  },
  // sliderImages
  sliderImages: [],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.FE,
    // ModelReference
    modelReference: "233-68",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_41,
    // Functions
    functions: "Hours, Minutes, Sub Seconds at 6 o'clock",
    // Battery
    battery: undefined,
  },
};

export default FE_233_68;
