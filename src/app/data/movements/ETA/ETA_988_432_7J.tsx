import { CaliberBrandsEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const ETA_988_432: Caliber = {
  // Title
  title: "ETA 988.432",
  //Description
  description:
    "High end quartz caliber with analogue and digital functions. \n\
    Functions are selected by gently turning the crown in slow motions. Functions are adjusted by pressing the crown out and turning it.",

  // UsefullLinks
  usefullLinks: {
    "ETA Quartz Multifunctions catalogue 2017":
      "https://www.eta.ch/sites/default/files/downloads-items/3_ETA_Quartz_2017_multifunctions_EN-CH.pdf",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Omega/cal_1665/cal_1665_1.JPG",
    "public/assets/Images/Movements/Omega/cal_1665/cal_1665_2.JPG",
    "public/assets/Images/Movements/Omega/cal_1665/cal_1665_6.JPG",
    "public/assets/Images/Movements/Omega/cal_1665/cal_1665_3.JPG",
    "public/assets/Images/Movements/Omega/cal_1665/cal_1665_4.JPG",
    "public/assets/Images/Movements/Omega/cal_1665/cal_1665_5.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.ETA,
    // ModelReference
    modelReference: "988.432",
    // Type
    type: MovementWatchTypeEnum.QUARTZ,
    // Frequency
    frequency: undefined,
    // Jewels
    jewels: JewelsNumberEnum.J_7,
    // Reserve
    reserve: undefined,
    // Functions
    functions:
      "Multi-function analog/digital - Hours, Minutes, Seconds, Chronograph, GMT, Count-down Timer, Alarm, Day/Date",
    // Battery
    battery: "370",
  },
};

export default ETA_988_432;
