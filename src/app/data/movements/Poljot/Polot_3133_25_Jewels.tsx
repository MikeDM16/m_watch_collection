import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const POLJOT_3133_25J: Caliber = {
  // Title
  title: "Poljot 31681 (3133 with 24-hour hand)",
  //Description
  description:
    "The Poljot 31681 is the 3133 chronograph with 25 jewels and an added 24-hour indicator at 6 o'clock.\n\n\
    In the 1970s, Valjoux sold the chronograph caliber 7734 patent and machinery to the USSR. \
    The Russian factory Poljot then used these rights to produce the chronograph movement 3133. \
    Most of the parts of the Poljot 3133 are identical to the Valjoux 7734.\n\n\
    Different from the original Valjoux 7734 movement, all chronograph related gears run in jewels, and the Glucydur balance swings in a shock protection system that was developed by Poljot. \n\
    The balance was modified to a smaller diameter that makes the 3133 beating at a higher 21,600 A/h. (the 7734 runs at 18,000 A/h). \n\
    The Russian caliber is renowned for being robust, precise and reliable.",
  // UsefullLinks
  usefullLinks: {
    "17Jewels Poljot 3133": "https://17jewels.info/movements/p/poljot/poljot-3133/",
    "CaliberCorner Poljot 3133": "https://calibercorner.com/poljot-caliber-p3133/",
    "Ranfft Poljot 3133 (base calibre)": "https://ranfft.org/caliber/9022-Poljot-3133",
  },

  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Landeron/Landeron_48_17J/Landeron_48_17J_3.JPG",
    "public/assets/Images/Movements/Poljot/Poljot_3133/Poljot_3133_1.JPG",
    "public/assets/Images/Movements/Poljot/Poljot_3133/Poljot_3133_2.JPG",
    "public/assets/Images/Movements/Poljot/Poljot_3133/Poljot_3133_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.POLJOT,
    // ModelReference
    modelReference: "31681",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_21600,
    // Jewels
    jewels: JewelsNumberEnum.J_25,
    // Reserve
    reserve: ReserveHoursEnum.R_48,
    // Functions
    functions:
      "Hours, Minutes, Central Chronograph seconds, 9 o'clock seconds subdial, 3 o'clock 30 minutes subdial, 6 o'clock 24 hour subdial, date at 4 o'clock",
    // Battery
    battery: undefined,
  },
};

export default POLJOT_3133_25J;
