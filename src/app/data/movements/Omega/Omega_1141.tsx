import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const OMEGA_1141_45J: Caliber = {
  // Title
  title: "Omega 1141",
  //Description
  description:
    'Omega Speedmaster "reduced" movements use a combination of an ETA automatic base movement with a Chronograph module from Dubois Depraz. \n' +
    "The Omega 1141 is an automatic chronograph with 45 jewels, using a Dubois Depraz 2020 chronograph module on an ETA 2890-A2 base movement.",

  // UsefullLinks
  usefullLinks: {
    "Omega 1140 technical guide (same assembly)": "https://watchguy.co.uk/tmp/Omega%201140.pdf",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Omega/cal_1141/cal_1141_1.JPG",
    "public/assets/Images/Movements/Omega/cal_1141/cal_1141_2.JPG",
    "public/assets/Images/Movements/Omega/cal_1141/cal_1141_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.OMEGA,
    // ModelReference
    modelReference: "1141",
    // Type
    type: MovementWatchTypeEnum.AUTOMATIC,
    // Frequency
    frequency: FrequencyEnum.F_28800,
    // Jewels
    jewels: JewelsNumberEnum.J_45,
    // Reserve
    reserve: ReserveHoursEnum.R_42,
    // Functions
    functions: "12 hour 30 minute chronograph, Hours, Minutes, Sub Seconds at 3 o'clock",
    // Battery
    battery: undefined,
  },
};

export default OMEGA_1141_45J;
