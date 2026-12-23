import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const FELSA_4012: Caliber = {
  // Title
  title: "Felsa Cal. 4012",
  //Description
  description:
    "Felsa 4012 is a 13-ligne (29.4 mm) hand-wound movement with 17 jewels and centre seconds, 4.6 mm high and beating at 18,000 A/h. " +
    "EmmyWatch dates it to around 1951 and notes a base plate comparable to the ETA 1101.",
  // UsefullLinks
  usefullLinks: {
    "EmmyWatch Felsa 4012": "https://www.emmywatch.com/db/movement/felsa--4012",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Felsa/Felsa_4012/Felsa_4012_1.JPG",
    "public/assets/Images/Movements/Felsa/Felsa_4012/Felsa_4012_2.JPG",
    "public/assets/Images/Movements/Felsa/Felsa_4012/Felsa_4012_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.FELSA,
    // ModelReference
    modelReference: "Cal. 4012",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_44,
    // Functions
    functions: "Hours, Minutes, Sweep Seconds",
    // Battery
    battery: undefined,
  },
};

export default FELSA_4012;
