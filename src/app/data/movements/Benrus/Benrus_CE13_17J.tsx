import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const BENRUS_CE13: Caliber = {
  // Title
  title: "Benrus CE13",
  //Description
  description:
    "The Benrus CE13 is an 11½''' (26 mm) manual-wind movement built on the ETA 930, with small seconds.",
  // UsefullLinks
  usefullLinks: {
    "Ranfft Benrus CE13": "https://ranfft.org/caliber/1204-Benrus-CE13",
    "EmmyWatch Benrus CE13": "https://www.emmywatch.com/db/movement/benrus--ce13/",
    "EmmyWatch ETA 930": "https://www.emmywatch.com/db/movement/eta--930/",
  },
  // sliderImages
  sliderImages: [
    "public/assets/Images/Movements/Benrus/Benrus_CE13/Benrus_CE13_1.JPG",
    "public/assets/Images/Movements/Benrus/Benrus_CE13/Benrus_CE13_2.JPG",
    "public/assets/Images/Movements/Benrus/Benrus_CE13/Benrus_CE13_3.JPG",
  ],
  // Details
  details: {
    // Manufacturer
    manufacturer: CaliberBrandsEnum.BENRUS,
    // ModelReference
    modelReference: "CE13",
    // Type
    type: MovementWatchTypeEnum.MECHANIQUE,
    // Frequency
    frequency: FrequencyEnum.F_18000,
    // Jewels
    jewels: JewelsNumberEnum.J_17,
    // Reserve
    reserve: ReserveHoursEnum.R_41,
    // Functions
    functions: "Hours, Minutes, Sub Seconds at 6 o'clock, Day at 12 o'clock, Date by pointer",
    // Battery
    battery: undefined,
  },
};

export default BENRUS_CE13;
