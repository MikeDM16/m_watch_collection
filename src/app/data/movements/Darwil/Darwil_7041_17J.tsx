import { CaliberBrandsEnum, FrequencyEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const DARWIL_7041: Caliber = {
  // Title
  title: "Darwil 7041",
  //Description
  description:
    "Darwil 7041 is Darwil's own number for the Peseux 7001, an ultra-thin 10½-ligne (23.3 mm, 2.5 mm high) " +
    "hand-wound movement with 17 jewels, 21,600 A/h and small seconds at 6.\n" +
    "Darwil personalised and engraved the movements of its flat watches with its own numbers: the Darwil 7018, for example, is a Unitas 6325.",
  // UsefullLinks
  usefullLinks: {
    "Christopher Ward Forum: Darwil history":
      "https://www.christopherwardforum.com/viewtopic.php?t=38392",
    "Ranfft Peseux 7001": "https://ranfft.org/caliber/8907-Peseux-7001",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Darwil/Darwil_7041/Darwil_7041_1.JPG",
    "public/assets/Images/Movements/Darwil/Darwil_7041/Darwil_7041_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.DARWIL,
    // ModelReference
    modelReference: "7041",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_21600,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: undefined,
    // Functions
    functions: "Hours, Minutes, Sub Seconds at 6 o'clock",
    // Battery
    battery: undefined,
  },
};

export default DARWIL_7041;
