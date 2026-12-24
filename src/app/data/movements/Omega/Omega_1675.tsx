import { CaliberBrandsEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const OMEGA_1675: Caliber = {
  // Title
  title: "Omega 1675",
  //Description
  description:
    "Omega superquartz chronograph based on the ETA 251.262 (251.264 is its later, interchangeable version). \
    Caliber with small seconds subdial at 6 o'clock. \n\
    Chronograph with 1/10 seconds at 2 o'clock, 60 seconds and 60 minutes central chronograph hands, 12 hours subdial at 10 o'clock and split seconds chronograph function.",

  // UsefullLinks
  usefullLinks: {
    "ETA 251.262 Parts Catalogue": "../Files/5424_ETA 251.252, 262, 272 New.pdf",
    "Ranfft ETA 251.262 (base calibre)": "https://ranfft.org/caliber/12891-ETA-251262",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/ETA/ETA_255_264/ETA_255_264_1.JPG",
    "public/assets/Images/Movements/ETA/ETA_255_264/ETA_255_264_2.JPG",
    "public/assets/Images/Movements/Omega/cal_1675/cal_1675_1.JPG",
    "public/assets/Images/Movements/Omega/cal_1675/cal_1675_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.OMEGA,
    // ModelReference
    modelReference: "1675",
    // Type
    type: MovementWatchTypeEnum.QUARTZ,
    // Frequency
    frequency: undefined,
    // Jewels
    jewels: JewelsNumberEnum.J_27,
    // Reserve
    reserve: undefined,
    // Functions
    functions:
      "Hours, Minutes, Small Seconds at 6 o'clock, 1/10th Chronograph up to 12 hours with split time, date at 3 o'clock",
    // Battery
    battery: "394",
  },
};

export default OMEGA_1675;
