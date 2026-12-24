import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const Duromat_7522: Caliber = {
  title: "Durowe 7522/3 (Duromat)",
  description: "",
  usefullLinks: {
    "Ranfft Duromat 7522": "https://ranfft.org/caliber/3008-Durowe-7522-INT",
  },

  sliderImages: [
    "public/assets/Images/Movements/Duromat/Duromat_7522_21J/Duromat_7522_21J_1.JPG",
    "public/assets/Images/Movements/Duromat/Duromat_7522_21J/Duromat_7522_21J_2.JPG",
  ],
  details: {
    manufacturer: CaliberBrandsEnum.DUROWE,
    modelReference: "7522/3",
    type: MovementWatchTypeEnum.AUTOMATIC,
    frequency: FrequencyEnum.F_21600,
    jewels: JewelsNumberEnum.J_21,
    reserve: ReserveHoursEnum.R_38,
    functions: "Date, Hours, Minutes, Sweep Seconds",
    battery: undefined,
  },
};

export default Duromat_7522;
