import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const ETA_2892_2_21J: Caliber = {
  // Title
  title: "ETA 2892-2",
  //Description
  description:
    "High quality, extremely compact ETA automatic movement with Bi-directional winding. \n \n" +
    "It was in production from 1983 until around 2000; its successor, the 2892A2, appeared in the mid-1990s. \n\n" +
    "The 2892A2 has been widely used in the watch industry for many years as a base for brand specific caliber references. For example: \n" +
    "- Omega used this movement on calibers 1120, 1128 (GMT), and 2500\n" +
    "- Longines L619.2 and L888.4\n" +
    "- IWC 37524, 30110, and 30120\n" +
    "- TAG Heuer Calibre 7\n" +
    "- Maurice Lacroix Calibre ML-129\n" +
    "- Ball Watch Company: RR1101, RR1201 and RR1801\n" +
    "- Breitling Automatic calibers\n" +
    "- Sellita caliber SW300-1",

  // UsefullLinks
  usefullLinks: {
    "Technical Information from ETA": "../Files/774_ETA 2892-2NEWSmaller.pdf",
    "Grail Watch ETA 2890 family": "https://reference.grail-watch.com/family/eta-2890/",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/ETA/ETA_2892/ETA_2892_2_3.JPG",
    "public/assets/Images/Movements/ETA/ETA_2892/ETA_2892_2_4.JPG",
    "public/assets/Images/Movements/ETA/ETA_2892/ETA_2892_2_1.JPG",
    "public/assets/Images/Movements/ETA/ETA_2892/ETA_2892_2_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.ETA,
    // ModelReference
    modelReference: "2892-2",
    // Type
    type: MovementWatchTypeEnum.AUTOMATIC,
    // Frequency
    frequency: FrequencyEnum.F_28800,
    // Jewels
    jewels: JewelsNumberEnum.J_21,
    // Reserve
    reserve: ReserveHoursEnum.R_42,
    // Functions
    functions: "Date, Hours, Minutes, Sweep Seconds",
    // Battery
    battery: undefined,
  },
};

export default ETA_2892_2_21J;
