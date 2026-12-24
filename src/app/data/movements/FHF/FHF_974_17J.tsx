import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const FHF_974: Caliber = {
  // Title
  title: "FHF 974",
  //Description
  description: "Also signed as ST or FHF-ST in some movement variants.",
  // UsefullLinks
  usefullLinks: {
    "Ranfft FHF 974": "https://ranfft.org/caliber/5799-FHF-974",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/FHF/FHF_974/FHF_974_2.JPG",
    "public/assets/Images/Movements/FHF/FHF_974/FHF_974_3.JPG",
    "public/assets/Images/Movements/FHF/FHF_974/FHF_974_1.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.FHF,
    // ModelReference
    modelReference: "974",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_21600,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_46,
    // Functions
    functions: "Date, Hours, Minutes, Sweep Seconds, Quick date set",
    // Battery
    battery: undefined,
  },
};

export default FHF_974;
