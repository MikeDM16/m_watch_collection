import type { Caliber } from "../../caliberTypes";
import ETA_Valjoux_7753_27 from "../ETA/ETA_Valjoux_7753_27J";

const CUERVO_Y_SOBRINOS_CYS_8100: Caliber = {
  ...ETA_Valjoux_7753_27,
  title: "Cuervo y Sobrinos CYS 8100 (Valjoux 7753)",
  description:
    "The CYS 8100 is Cuervo y Sobrinos' decorated version of the Valjoux 7753, an automatic chronograph with date.\n" +
    "It keeps the 7753 layout: 30-minute counter at 3, 12-hour counter at 6 and small seconds at 9, with a date corrector pusher at 10 o'clock.\n" +
    "The rotor carries a fan decoration and a CyS engraving.",
  usefullLinks: {
    "WatchBase Cuervo y Sobrinos CYS 8100": "https://watchbase.com/eta/caliber/cys-8100",
    ...ETA_Valjoux_7753_27.usefullLinks,
  },
  details: {
    ...ETA_Valjoux_7753_27.details,
    modelReference: "CYS 8100 (7753)",
    functions:
      "Date, Hours, Minutes, Sub Seconds at 9 o'clock, 30 minute and 12 hour Chronograph, date corrector pusher at 10 o'clock",
  },
};

export default CUERVO_Y_SOBRINOS_CYS_8100;
