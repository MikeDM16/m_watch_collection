import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const EBERHARD_16000_17J: Caliber = {
  // Title
  title: "Eberhard 16000",
  //Description
  description:
    "The Eberhard 16000 was produced exclusively for Eberhard by Valjoux. \
  \nBased on the Valjoux 65 chronograph caliber, the 16000 is a single pusher chronograph. \
  \n-The upper pusher controls the chronograph in a single pusher style (Start - Stop - Reset) \
  \n-The lower pusher, is not a button but rather a slider, that allows to lock the chronograph and perform the Stop - Continue operations without resetting the chronograph. \
  \n\nProduced from around 1935 until 1950. Later replaced by the Eberhard 14000 caliber.",
  // UsefullLinks
  usefullLinks: {
    "Italian Watch Spotter: Eberhard & the Pre-Extra Fort":
      "https://italianwatchspotter.com/eberhard-pre-extra-fort/?lang=en",
  },

  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Landeron/Landeron_48_17J/Landeron_48_17J_3.JPG",
    "public/assets/Images/Movements/Eberhard/Eberhard_16000/Eberhard_16000_3.JPG",
    "public/assets/Images/Movements/Eberhard/Eberhard_16000/Eberhard_16000.JPG",
    "public/assets/Images/Movements/Eberhard/Eberhard_16000/Eberhard_16000_1.JPG",
    "public/assets/Images/Movements/Eberhard/Eberhard_16000/Eberhard_16000_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.EBERHARD,
    // ModelReference
    modelReference: "16000",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_41,
    // Functions
    functions: "Hours, Minutes, Sub Seconds at 9 o'clock, 30 minutes Chronograph",
    // Battery
    battery: undefined,
  },
};

export default EBERHARD_16000_17J;
