import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const FHF_97: Caliber = {
  // Title
  title: "FHF 97",
  //Description
  description:
    "FHF 97 is an 11½-ligne (25.6 mm) hand-wound movement from Fabrique d'Horlogerie de Fontainemelon, 4.5 mm high, with 17 jewels and 21,600 A/h. " +
    "It is also signed Standard 97 or ST 97.",
  // UsefullLinks
  usefullLinks: {
    "Ranfft FHF 97": "https://ranfft.org/caliber/5800-FHF-97",
    "CaliberCorner FHF 97":
      "https://calibercorner.com/fabriques-dhorlogerie-de-fontainemelon-caliber-97/",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/FHF/FHF_97/FHF_97_1.JPG",
    "public/assets/Images/Movements/FHF/FHF_97/FHF_97_2.JPG",
    "public/assets/Images/Movements/FHF/FHF_97/FHF_97_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.FHF,
    // ModelReference
    modelReference: "97",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_21600,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_46,
    // Functions
    functions: "Date, Hours, Minutes, Sweep Seconds",
    // Battery
    battery: undefined,
  },
};

export default FHF_97;
