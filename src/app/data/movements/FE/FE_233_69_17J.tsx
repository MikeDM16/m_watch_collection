import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const FE_233_69: Caliber = {
  // Title
  title: "FE (France Ebauche) 233-69",
  //Description
  description:
    "Previously known as Cupillard 233-69, before the brand joined France Ebauche.\n\
  Caliber Family\n\
  - 233-68: No Date\n\
  - 233-69: Date\n\
  - 233-70: Day and Date\n",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Cupillard 233-69": "https://ranfft.org/caliber/2079-Cupillard-233-69",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/FE/FE_233_69/FE_233_69_1.JPG",
    "public/assets/Images/Movements/FE/FE_233_69/FE_233_69_2.JPG",
    "public/assets/Images/Movements/FE/FE_233_69/FE_233_69_3.JPG",
    "public/assets/Images/Movements/FE/FE_233_69/FE_233_69_4.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.FE,
    // ModelReference
    modelReference: "233-69",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_41,
    // Functions
    functions: "Date, Hours, Minutes, Sub Seconds at 6 o'clock",
    // Battery
    battery: undefined,
  },
};

export default FE_233_69;
