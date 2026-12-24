import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const VOSTOK_2605_17J: Caliber = {
  // Title
  title: "Vostok 2605",
  //Description
  description:
    "The Vostok 2605 watch movement, introduced in 1957, is a manual wind movement with several functions, including sub seconds, date display, shock protection, and a calendar feature. \n\
  The caliber also features a Breguet hairspring.\n\
  \n\
  Catalogue references:\n\
  - 2602: sub second, without shock protection\n\
  - 2603: sub second\n\
  - 2605: sub second, date\n",

  // UsefullLinks
  usefullLinks: {
    "Ranfft Vostok 2605": "https://ranfft.org/caliber/10748-Wostok-2605",
    "Emmy Watch Vostok 2605": "https://www.emmywatch.com/db/movement/vostok--2605/",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Vostok/Vostok_2605/Vostok_2605_1.JPG",
    "public/assets/Images/Movements/Vostok/Vostok_2605/Vostok_2605_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.VOSTOK,
    // ModelReference
    modelReference: "2605",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_37,
    // Functions
    functions: "Date, Hours, Minutes, Sub Seconds at 6 o'clock",
    // Battery
    battery: undefined,
  },
};

export default VOSTOK_2605_17J;
