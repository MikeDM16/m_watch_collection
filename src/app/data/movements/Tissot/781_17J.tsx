import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const TISSOT_781: Caliber = {
  // Title
  title: "Tissot 781",

  //Description
  description:
    "In-house Tissot movement produced around 1959 until 1965; the 781-1 version from 1965 until 1972. \n",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Tissot 781": "https://ranfft.org/caliber/10020-Tissot-781",
    "Vintage technical Information from Tissot": "../Files/2789_Tissot 781,782,783,784.pdf",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Tissot/781/781_1.JPG",
    "public/assets/Images/Movements/Tissot/781/781_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.TISSOT,
    // ModelReference
    modelReference: "781",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_49,
    // Functions
    functions: "Hours, Minutes, Sweep Seconds",
    // Battery
    battery: undefined,
  },
};

export default TISSOT_781;
