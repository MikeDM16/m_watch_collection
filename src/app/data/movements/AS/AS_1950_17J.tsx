import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const AS_1950: Caliber = {
  // Title
  title: "A. Schild 1950",
  //Description
  description: "AS 1950 base movement.",
  // UsefullLinks
  usefullLinks: {
    "Ranfft AS 1950": "https://ranfft.org/caliber/891-AS-1950",
    "A. Schild 1940/1941/1950/1951 technical sheet": "../Files/AS_1951.pdf",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/AS/AS_1950/AS_1950_1.JPG",
    "public/assets/Images/Movements/AS/AS_1950/AS_1950_2.JPG",
    "public/assets/Images/Movements/AS/AS_1950/AS_1950_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.AS,
    // ModelReference
    modelReference: "1950",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_21600,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_46,
    // Functions
    functions: "Hours, Minutes, Sweep Seconds",
    // Battery
    battery: undefined,
  },
};

export default AS_1950;
