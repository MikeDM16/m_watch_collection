import { JewelsNumberEnum } from "@/app/enums/caliberEnums";

import OMEGA_265 from "./Omega_265_15J";

const OMEGA_267 = Object.assign({}, OMEGA_265);
OMEGA_267.title = "Omega 267";
OMEGA_267.sliderImages = [
  "public/assets/Images/Movements/Omega/Omega_cal_267/cal_267_1.JPG",
  "public/assets/Images/Movements/Omega/Omega_cal_267/cal_267_2.JPG",
  "public/assets/Images/Movements/Omega/Omega_cal_267/cal_267_3.JPG",
];

OMEGA_267.details = Object.assign({}, OMEGA_265.details);

OMEGA_267.details.jewels = JewelsNumberEnum.J_17;
OMEGA_267.details.modelReference = "Cal. 267";

// Own links: the Object.assign copy above shares the 265's links object.
OMEGA_267.usefullLinks = {
  "Ranfft Omega 267": "https://ranfft.org/caliber/8374-Omega-267",
};

export default OMEGA_267;
