import { CaliberBrandsEnum, FrequencyEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const TISSOT_27B_621: Caliber = {
  // Title
  title: "Tissot 27B-621",

  //Description
  description:
    "Date version of Tissot's redesigned 27B: 12''' (26.5 mm), 5.75 mm high, with sweep seconds and Incabloc shock protection.",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Tissot 27B-621": "https://ranfft.org/caliber/12180-Tissot-27-B-621",
  },
  // sliderImages
  sliderImages: [],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.TISSOT,
    // ModelReference
    modelReference: "27B-621",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_16,
    // Reserve
    reserve: undefined,
    // Functions
    functions: "Date, Hours, Minutes, Sweep Seconds",
    // Battery
    battery: undefined,
  },
};

export default TISSOT_27B_621;
