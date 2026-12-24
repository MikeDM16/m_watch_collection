import { CaliberBrandsEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const RONDA_5040D: Caliber = {
  // Title
  title: "Ronda 5040.D",
  //Description
  description: "",

  // UsefullLinks
  usefullLinks: {
    "Ronda 5040.D technical page": "https://www.ronda.ch/en/watch-movement-finder/caliber/5040d/",
    "Relogios.pt Ronda 5040.D": "https://www.relogios.pt/movement/5040-d/",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Ronda/Ronda_5040D/Ronda_5040D_4.JPG",
    "public/assets/Images/Movements/Ronda/Ronda_5040D/Ronda_5040D_1.JPG",
    "public/assets/Images/Movements/Ronda/Ronda_5040D/Ronda_5040D_2.JPG",
    "public/assets/Images/Movements/Ronda/Ronda_5040D/Ronda_5040D_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.RONDA,
    // ModelReference
    modelReference: "5040.D",
    // Type
    type: MovementWatchTypeEnum.QUARTZ,
    // Frequency
    frequency: undefined,
    // Jewels
    jewels: JewelsNumberEnum.J_13,
    // Reserve
    reserve: undefined,
    // Functions
    functions:
      "Date, Hours, Minutes, Seconds at 3 o'clock, Chronograph 1/10 second up to 30 minutes, 30-minute counter, 10-hour counter (shares the 6 o'clock subdial with the 1/10 second)",
    // Battery
    battery: "395 / SR927SW",
  },
};

export default RONDA_5040D;
