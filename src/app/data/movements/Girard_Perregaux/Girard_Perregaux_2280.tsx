import {
  CaliberBrandsEnum,
  FrequencyEnum,
  JewelsNumberEnum,
  ReserveHoursEnum,
} from "@/app/enums/caliberEnums";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";

import type { Caliber } from "../../caliberTypes";

const Girard_Perregaux_2280: Caliber = {
  title: "Girard-Perregaux 2280",
  description:
    "Girard-Perregaux 2280 movements use a combination of an ETA automatic base movement with a Chronograph module from Dubois Depraz. \n" +
    "The GP2280 is an automatic chronograph with 45 jewels, using a 24 jewels Dubois Depraz 2021 chronograph powered by a 21 jewels ETA 2892 base movement.",
  usefullLinks: {
    "Ranfft ETA 2892-A2 (base calibre)": "https://ranfft.org/caliber/4229-ETA-2892A2",
  },
  sliderImages: [
    "public/assets/Images/Movements/Girard_Perregaux/Girard_Perregaux_2280/Girard_Perregaux_2280_1.JPG",
    "public/assets/Images/Movements/Girard_Perregaux/Girard_Perregaux_2280/Girard_Perregaux_2280_2.JPG",
  ],
  details: {
    manufacturer: CaliberBrandsEnum.GIRARD_PERREGAUX,
    modelReference: "2280",
    type: MovementWatchTypeEnum.AUTOMATIC,
    frequency: FrequencyEnum.F_28800,
    jewels: JewelsNumberEnum.J_45,
    reserve: ReserveHoursEnum.R_42,
    functions: "Chronograph, Date, Hours, Minutes, Sub Seconds at 3 o'clock",
    battery: undefined,
  },
};

export default Girard_Perregaux_2280;
