import { CaliberBrandsEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const TAG_HEUER_2_95: Caliber = {
  // Title
  title: "Tag Heuer 2.95 (ETA 251.252)",
  //Description
  description:
    "Tag Heuer superquartz chronograph on the ETA 251.252, the successor of the ETA 251.251. Very rare caliber with 1/100th measurements. \
    Caliber with small seconds subdial at 6 o'clock. \n\
    Chronograph with 1/100 rattrapante seconds using a central chronograph hand. 12 hours subdial at 10 o'clock and split seconds chronograph function up to several laps with memory.\n\
    The month day is displayed on the right LCD screen. The month is displayed on the left LCD screen when the crown is in the second position.",

  // UsefullLinks
  usefullLinks: {
    "ETA 251.252 Parts Catalogue": "../Files/5424_ETA 251.252, 262, 272 New.pdf",
    "TAG Heuer Forums: Senna S/el spotter's guide":
      "https://tagheuerforums.com/threads/the-senna-s-el-watch-spotters-guide-s25-706c-s25-706-cg1123.179668/",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/ETA/ETA_251_251/ETA_251_251_1.JPG",
    "public/assets/Images/Movements/ETA/ETA_251_251/ETA_251_251_2.JPG",
    "public/assets/Images/Movements/ETA/ETA_251_251/ETA_251_251_Tag_Heuer_1.JPG",
    "public/assets/Images/Movements/Omega/cal_1670/cal_1670_1.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.ETA,
    // ModelReference
    modelReference: "251.252",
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
      "Hours, Minutes, 1/100th Chronograph up to 12 hours with split time, Month and date display on the LCD screens.",
    // Battery
    battery: "394",
  },
};

export default TAG_HEUER_2_95;
