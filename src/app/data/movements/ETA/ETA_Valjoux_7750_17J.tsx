import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const ETA_Valjoux_7750_17: Caliber = {
  // Title
  title: "Valjoux 7750 (17 jewels)",
  //Description
  description:
    "High quality automatic chronograph from Valjoux. \n\
  The original 17-jewel version; ETA raised the jewel count to 25 in the 1990s.",
  // UsefullLinks
  usefullLinks: {
    "Ranfft 7750 Caliber": "https://ranfft.org/caliber/10545-Valjoux-7750",
    "Caliber corner 7750 Caliber": "https://calibercorner.com/eta-valjoux-caliber-7750/",
    "Instruction Manual from ETA": "../Files/3660_Valjoux7750operatinginstructions.pdf",
    "ETA 7750 product page": "https://portal.eta.ch/en/7750-7750-5.html",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/ETA/ETA_Valjoux_7750/7750_1.JPG",
    "public/assets/Images/Movements/ETA/ETA_Valjoux_7750/7750_2.JPG",
    "public/assets/Images/Movements/ETA/ETA_Valjoux_7750/7750_17_Breitling.JPG",
    "public/assets/Images/Movements/ETA/ETA_Valjoux_7750/7750_17_1.JPG",
    "public/assets/Images/Movements/ETA/ETA_Valjoux_7750/7750_17_2.JPG",
    "public/assets/Images/Movements/ETA/ETA_Valjoux_7750/7750_17_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.VALJOUX,
    // ModelReference
    modelReference: "7750",
    // Type
    type: MovementWatchTypeEnum.AUTOMATIC,
    // Frequency
    frequency: FrequencyEnum.F_28800,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_44,
    // Functions
    functions: "Day, Date, Hours, Minutes, Sub Seconds at 9 o'clock, 12h 30M 60s Chronograph",
    // Battery
    battery: undefined,
  },
};

export default ETA_Valjoux_7750_17;
