import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const OMEGA_565: Caliber = {
  // Title
  title: "Omega 565",
  //Description
  description:
    "Automatic Caliber series:\n\
    - 550: 17 jewels\n\
    - 551: 24 jewels, chronometer\n\
    - 552: 24 jewels\n\
    - 560: 17 jewels, date\n\
    - 561: 24 jewels, date, chronometer\n\
    - 562: 24 jewels, date\n\
    - 563: 17 jewels, quickset date\n\
    - 564: 24 jewels, quickset date, chronometer\n\
    - 565: 24 jewels, quickset date\n\
    - 750: 17 jewels, day, quickset date\n\
    - 751: 24 jewels, day, quickset date, chronometer\n\
    - 752: 24 jewels, day, quickset date\n\n\
    Manual wind Caliber series:\n\
    - 600: Reed's regulator\n\
    - 601: eccentric regulator\n\
    - 602: eccentric regulator, chronometer\n\
    - 610: Reed's regulator, date\n\
    - 611: eccentric regulator, date\n\
    - 613: eccentric regulator, quickset date",

  // UsefullLinks
  usefullLinks: {
    "Ranfft Omega 565": "https://ranfft.org/caliber/8477-Omega-565",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Omega/Omega_cal_565/Omega_cal_565_1.JPG",
    "public/assets/Images/Movements/Omega/Omega_cal_565/Omega_cal_565_2.JPG",
    "public/assets/Images/Movements/Omega/Omega_cal_565/Omega_cal_565_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.OMEGA,
    // ModelReference
    modelReference: "565",
    // Type
    type: MovementWatchTypeEnum.AUTOMATIC,
    // Frequency
    frequency: FrequencyEnum.F_19800,
    // Jewels
    jewels: JewelsNumberEnum.J_24,
    // Reserve
    reserve: ReserveHoursEnum.R_50,
    // Functions
    functions: "Date, Hours, Minutes, Sweep Seconds, Quick date set",
    // Battery
    battery: undefined,
  },
};

export default OMEGA_565;
