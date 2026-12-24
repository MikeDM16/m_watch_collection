import { ReserveHoursEnum } from "@/app/enums/caliberEnums";

import ETA_Valjoux_7750_25 from "../ETA/ETA_Valjoux_7750_25J";

const TAG_HEUER_CALIBER_16 = Object.assign({}, ETA_Valjoux_7750_25);

TAG_HEUER_CALIBER_16.title = "Tag Heuer Calibre 16 (ETA 7750)";
TAG_HEUER_CALIBER_16.description =
  "Calibre 16 is an automatic chronograph with date, based on either the ETA 7750 or the Sellita SW500.\n Some variants offer the Chronometer level certificate";

TAG_HEUER_CALIBER_16.sliderImages = [
  "public/assets/Images/Movements/Tag_Heuer/Tag_Heuer_Caliber_16/Tag_Heuer_Caliber_16_2.JPG",
  "public/assets/Images/Movements/Tag_Heuer/Tag_Heuer_Caliber_16/Tag_Heuer_Caliber_16_1.JPG",
].concat(TAG_HEUER_CALIBER_16.sliderImages.slice(0, 2));

// Own copy: Object.assign above shares the 7750's details object.
TAG_HEUER_CALIBER_16.details = {
  ...ETA_Valjoux_7750_25.details,
  functions: "Date, Hours, Minutes, Sub Seconds at 9 o'clock, 12h 30M 60s Chronograph",
  reserve: ReserveHoursEnum.R_42,
};

export default TAG_HEUER_CALIBER_16;
