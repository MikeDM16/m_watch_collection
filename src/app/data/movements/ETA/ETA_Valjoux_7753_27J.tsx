import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const ETA_Valjoux_7753_27: Caliber = {
  // Title
  title: "Valjoux 7753",
  //Description
  description:
    "High quality automatic chronograph from Valjoux. \n\
  Based on the 7750, the 7753 has a 3-6-9 subdial layout and 27 jewels. The date is corrected with a pusher at 10 o'clock, which some brands leave out.",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Valjoux 7753": "https://ranfft.org/caliber/10528-Valjoux-7753",
    "Calibercorner 7753 Caliber": "https://calibercorner.com/eta-caliber-7753/",
    "ETA 7753 product page": "https://portal.eta.ch/fr/7753-7753-3.html",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/ETA/ETA_7753/ETA_7753_3.JPG",
    "public/assets/Images/Movements/ETA/ETA_7753/ETA_7753_4.JPG",
    "public/assets/Images/Movements/ETA/ETA_7753/ETA_7753_5.JPG",
    "public/assets/Images/Movements/ETA/ETA_7753/ETA_7753_6.JPG",
    "public/assets/Images/Movements/ETA/ETA_7753/ETA_7753_1.JPG",
    "public/assets/Images/Movements/ETA/ETA_7753/ETA_7753_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.VALJOUX,
    // ModelReference
    modelReference: "7753",
    // Type
    type: MovementWatchTypeEnum.AUTOMATIC,
    // Frequency
    frequency: FrequencyEnum.F_28800,
    // Jewels
    jewels: JewelsNumberEnum.J_27,
    // Reserve
    reserve: ReserveHoursEnum.R_42,
    // Functions
    functions:
      "Date, Hours, Minutes, Sub Seconds at 9 o'clock, 30-minute and 12-hour Chronograph counters, date corrector pusher at 10 o'clock",
    // Battery
    battery: undefined,
  },
};

export default ETA_Valjoux_7753_27;
