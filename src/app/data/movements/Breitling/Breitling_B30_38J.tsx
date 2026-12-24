import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const BREITLING_B30_38J: Caliber = {
  title: "Breitling B30",
  description:
    "Breitling B30 movements combine an ETA 2892-2 automatic base with a chronograph module from Dubois Depraz.",
  usefullLinks: {
    "Ranfft ETA 2892-A2 (base calibre)": "https://ranfft.org/caliber/4229-ETA-2892A2",
  },
  sliderImages: [
    "public/assets/Images/Movements/Breitling/Breitling_B30_38J/Breitling_B30_38J_2.JPG",
    "public/assets/Images/Movements/Breitling/Breitling_B30_38J/Breitling_B30_38J_3.JPG",
    "public/assets/Images/Movements/Breitling/Breitling_B30_38J/Breitling_B30_38J_1.JPG",
  ],
  details: {
    manufacturer: CaliberBrandsEnum.BREITLING,
    modelReference: "B30",
    type: MovementWatchTypeEnum.AUTOMATIC,
    frequency: FrequencyEnum.F_28800,
    jewels: JewelsNumberEnum.J_38,
    reserve: ReserveHoursEnum.R_42,
    functions:
      "Chronograph (30-minute counter at 9, 12-hour counter at 6), Hours, Minutes, Sub Seconds at 3 o'clock",
    battery: undefined,
  },
};

export default BREITLING_B30_38J;
