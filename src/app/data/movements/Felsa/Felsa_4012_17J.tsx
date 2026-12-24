import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const FELSA_4012: Caliber = {
  // Title
  title: "Felsa 4012",
  //Description
  description:
    'Felsa automatic of the 4000 family (Bidynator line), with a central rotor, here signed "Cauny Prima, 30 Jewels", centre seconds and 18,000 A/h. ' +
    'The plate is stamped "4012" beside the Felsa mark. In Felsa\'s numbering the 400x calibres are automatic and the 401x hand-wound. ' +
    "The family is 11½''' (26.3 mm) and was made with 17, 21, 25 or 30 jewels.",
  // UsefullLinks
  usefullLinks: {
    "EmmyWatch Felsa 4012": "https://www.emmywatch.com/db/movement/felsa--4012",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Felsa/Felsa_4012/Felsa_4012_1.JPG",
    "public/assets/Images/Movements/Felsa/Felsa_4012/Felsa_4012_2.JPG",
    "public/assets/Images/Movements/Felsa/Felsa_4012/Felsa_4012_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.FELSA,
    // ModelReference
    modelReference: "4012",
    // Type
    type: MovementWatchTypeEnum.AUTOMATIC,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_30,
    // Reserve
    reserve: ReserveHoursEnum.R_44,
    // Functions
    functions: "Hours, Minutes, Sweep Seconds",
    // Battery
    battery: undefined,
  },
};

export default FELSA_4012;
