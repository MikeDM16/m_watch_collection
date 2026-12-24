import { CaliberBrandsEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const MIYOTA_OS60: Caliber = {
  // Title
  title: "Miyota 0S60",
  //Description
  description: "",
  // UsefullLinks
  usefullLinks: {
    "Instruction Manual from Miyota": "../Files/0s60.pdf",
    "Miyota 0S60 product page": "https://miyotamovement.com/product/0S60",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Miyota/OS60/OS60_1.JPG",
    "public/assets/Images/Movements/Miyota/OS60/OS60_2.JPG",
    "public/assets/Images/Movements/Miyota/OS60/OS60_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.MIYOTA,
    // ModelReference
    modelReference: "0S60",
    // Type
    type: MovementWatchTypeEnum.QUARTZ,
    // Frequency
    frequency: undefined,
    // Jewels
    jewels: JewelsNumberEnum.J_0,
    // Reserve
    reserve: undefined,
    // Functions
    functions:
      "Chrono 1/20 second up to 12 hours (60-minute and 12-hour counters; the small seconds becomes the 1/20 s hand for the first 30 s), Date, Hours, Minutes, Seconds at 6 o'clock",
    // Battery
    battery: "399 / SR927W",
  },
};

export default MIYOTA_OS60;
