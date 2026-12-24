import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const FHF_96_4: Caliber = {
  // Title
  title: "FHF 96-4",
  //Description
  description: "Also signed as ST or FHF-ST in some movement variants.",
  // UsefullLinks
  usefullLinks: {
    "Ranfft FHF 96-4": "https://ranfft.org/caliber/5798-FHF-96-4",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/FHF/FHF_96_4/FHF_96_4_3.JPG",
    "public/assets/Images/Movements/FHF/FHF_96_4/FHF_96_4_4.JPG",
    "public/assets/Images/Movements/FHF/FHF_96_4/FHF_96_4_1.JPG",
    "public/assets/Images/Movements/FHF/FHF_96_4/FHF_96_4_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.FHF,
    // ModelReference
    modelReference: "96-4",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_48,
    // Functions
    functions: "Date, Hours, Minutes, Sweep Seconds, Quick date set",
    // Battery
    battery: undefined,
  },
};

export default FHF_96_4;
