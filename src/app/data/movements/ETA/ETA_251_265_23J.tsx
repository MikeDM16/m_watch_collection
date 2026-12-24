import { CaliberBrandsEnum, JewelsNumberEnum } from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const ETA_251_265: Caliber = {
  // Title
  title: "ETA 251.265",
  //Description
  description:
    "ETA superquartz chronograph, an analogue-digital member of ETA's 251 family. Very rare caliber with 1/100th measurements. \
  Caliber with small seconds subdial at 6 o'clock. \n\
  Chronograph with 1/100 rattrapante seconds using a right LCD screen. 12 hours subdial at 10 o'clock. It also has an alarm, shown on the LCD screens.\n\
  The month day is displayed on the right LCD screen. The month is displayed on the left LCD screen when the crown is in the second position.",

  // UsefullLinks
  usefullLinks: {
    "User instructions from ETA":
      "https://www.cousinsuk.com/PDF/categories/4695_ETA%20251.265%20Operate%20Instruction.pdf",
    "Ranfft ETA 251.265": "https://ranfft.org/caliber/11302-ETA-251265",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/ETA/ETA_251_265/ETA_251_265_0.JPG",
    "public/assets/Images/Movements/ETA/ETA_251_265/ETA_251_265_1.JPG",
    "public/assets/Images/Movements/ETA/ETA_251_265/ETA_251_265_2.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.ETA,
    // ModelReference
    modelReference: "251.265",
    // Type
    type: MovementWatchTypeEnum.QUARTZ,
    // Frequency
    frequency: undefined,
    // Jewels
    jewels: JewelsNumberEnum.J_23,
    // Reserve
    reserve: undefined,
    // Functions
    functions:
      "Hours, Minutes, Small Seconds at 6 o'clock, 1/100th Chronograph up to 12 hours with ADD/SPLIT/LAP (1/100 s on the right LCD), Alarm, digital second time zone, Date and month on the LCDs",
    // Battery
    battery: "394",
  },
};

export default ETA_251_265;
