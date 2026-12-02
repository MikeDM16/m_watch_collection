import { BezelTypeEnum } from "@/app/enums/bezelTypeEnum";
import { BraceletMaterialEnum } from "@/app/enums/braceletMaterialEnum";
import { BraceletWidthEnum } from "@/app/enums/braceletWidthEnum";
import { BrandsEnum } from "@/app/enums/brandsEnum";
import { BuckleTypeEnum } from "@/app/enums/buckleTypeEnum";
import { CalendarWatchTypeEnum } from "@/app/enums/calendarWatchTypeEnum";
import { CaseBackDetailsEnum } from "@/app/enums/caseBackDetailsEnum";
import { CaseDiameterEnum } from "@/app/enums/caseDiameterEnum";
import { CaseFinishingEnum } from "@/app/enums/caseFinishingEnum";
import { CaseMaterialEnum } from "@/app/enums/caseMaterialEnum";
import { CaseThicknessEnum } from "@/app/enums/caseThicknessEnum";
import { ColorEnum } from "@/app/enums/colorEnum";
import { CrownWatchTypeEnum } from "@/app/enums/crownWatchTypeEnum";
import { CrystalMaterialEnum } from "@/app/enums/crystalMaterialEnum";
import { DialMarketsEnum } from "@/app/enums/dialMarketsEnum";
import { featuresEnum } from "@/app/enums/featuresEnum";
import { FinishingDetailsEnum } from "@/app/enums/finishingDetailsEnum";
import { LuminescentIndexesEnum } from "@/app/enums/luminescentIndexesEnum";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";
import { WatchStyleEnum } from "@/app/enums/watchStyleEnum";
import { WaterResistanceEnum } from "@/app/enums/waterResistanceEnum";

import movement_ORIENT_46D40 from "../../movements/Orient/Orient_46D40";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1998 Orient Multi Year Calendar",
  sliderImages: [
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5730.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5731.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5732.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5733.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5734.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5735.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5736.JPG",

    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5754.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5755.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5756.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5757.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5758.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5759.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5760.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5761.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5762.JPG",

    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5743.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5744.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5745.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5746.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5747.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5748.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5749.JPG",

    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5737.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5738.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5739.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5740.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5741.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5742.JPG",

    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5750.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5751.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5752.JPG",
    "public/assets/Images/Orient/1998_Orient_Multi_Year_Calendar_EU03B0/IMG_5753.JPG",
  ],

  sold: true,

  technicalData: {
    features: [featuresEnum.AUTOMATIC],

    information: {
      brand: BrandsEnum.ORIENT,
      series: "Multi Year Calendar",
      catalogueReference: "EU03-B0 CA",
      productionYear: "1998",
      movementType: MovementWatchTypeEnum.AUTOMATIC,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_42,
      thickness: CaseThicknessEnum.T_13,
      material: CaseMaterialEnum.STAINLESS_STEEL,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.COMPASS,
      crownType: CrownWatchTypeEnum.SCREW_DOWN,
      crystal: CrystalMaterialEnum.MINERAL,
      caseback: CaseBackDetailsEnum.DETAILS_ENGRAVED,
    },

    dial: {
      color: ColorEnum.GREY,
      dialMarkers: DialMarketsEnum.BATTON,
      finishingDetails: FinishingDetailsEnum.METALLIC_COLOR,
      luminiscentIndexes: LuminescentIndexesEnum.HANDS,
      calendar: CalendarWatchTypeEnum.DAY_DATE_SUBDIALS,
    },

    bracelet: {
      material: BraceletMaterialEnum.SS_LINKS,
      buckleType: BuckleTypeEnum.FOLDING_CLASP,
      width: BraceletWidthEnum.W_20,
      color: ColorEnum.GREY,
    },

    movement: movement_ORIENT_46D40,
  },
};

export default details;
