import { CaliberBrandsEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const MIYOTA_OS10: Caliber = {
  // Title
  title: "Miyota 0S10",
  //Description
  description: "",
  // UsefullLinks
  usefullLinks: {
    "Instruction Manual from Miyota": "../Files/JM_MiyotaOS10.pdf",
    "Technical specification from Miyota": "../Files/spec_0S10.pdf",
    "Miyota 0S10 product page": "https://miyotamovement.com/product/0S10/",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Miyota/OS10/OS10_1.JPG",
    "public/assets/Images/Movements/Miyota/OS10/OS10_2.JPG",
    "public/assets/Images/Movements/Miyota/OS10/OS10_3.JPG",
    "public/assets/Images/Movements/Miyota/OS10/OS10_4.JPG",
    "public/assets/Images/Movements/Miyota/OS10/OS10_5.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.MIYOTA,
    // ModelReference
    modelReference: "0S10",
    // Type
    type: MovementWatchTypeEnum.QUARTZ,
    // Frequency
    frequency: undefined,
    // Jewels
    jewels: JewelsNumberEnum.J_0,
    // Reserve
    reserve: undefined,
    // Functions
    functions: "Chrono up to 12 hours 60min, Date, Hours, Minutes, Seconds at 6 o'clock",
    // Battery
    battery: "399 / SR927W",
  },
};

export default MIYOTA_OS10;
