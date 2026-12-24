import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const SEAGULL_ST2505: Caliber = {
  // Title
  title: "Seagull ST2505",
  //Description
  description: "Tianjin Seagull automatic calibre, also known by its Tianjin name TY2505.",
  // UsefullLinks
  usefullLinks: {
    "Grail Watch Tianjin TY2500 family": "https://reference.grail-watch.com/family/tianjin-ty2500",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Seagull/Seagull_ST2505/Seagull_ST2505_2.JPG",
    "public/assets/Images/Movements/Seagull/Seagull_ST2505/Seagull_ST2505_1.JPG",
    "public/assets/Images/Movements/Seagull/Seagull_ST2505/Seagull_ST2505_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.SEAGULL,
    // ModelReference
    modelReference: "ST2505",
    // Type
    type: MovementWatchTypeEnum.AUTOMATIC,
    // Frequency
    frequency: FrequencyEnum.F_21600,
    // Jewels
    jewels: JewelsNumberEnum.J_38,
    // Reserve
    reserve: ReserveHoursEnum.R_45,
    // Functions
    functions:
      "Hours, Minutes, Central seconds, retrograde date at 9:30, power reserve at 2:30, open balance at 6:00",
    // Battery
    battery: undefined,
  },
};

export default SEAGULL_ST2505;
