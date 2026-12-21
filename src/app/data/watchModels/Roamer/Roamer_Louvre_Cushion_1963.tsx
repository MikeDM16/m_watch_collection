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

import movement_MST_450 from "../../movements/MST/MST_450_15J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1963 Roamer Louvre Cushion",

  sliderImages: [
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8195.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8197.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8198.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8199.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8200.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8202.JPG",

    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8234.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8235.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8236.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8237.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8238.JPG",

    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8203.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8204.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8205.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8206.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8207.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8208.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8212.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8213.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8214.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8215.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8216.JPG",

    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8518.JPG",

    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8217.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8218.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8219.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8220.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8221.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8222.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8223.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8224.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8225.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8226.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8227.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8228.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8229.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8230.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8231.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8232.JPG",
    "public/assets/Images/Roamer/1963_Roamer_Louvre_Cushion_450/IMG_8233.JPG",
  ],

  saleReport: {
    price: 221,
    date: "16/12/2026",
    url: "https://www.catawiki.com/en/l/109232225",
  },

  technicalData: {
    features: [featuresEnum.MECHANICAL, featuresEnum.SMALL_SECONDS, "Crosshair dial"],

    information: {
      brand: BrandsEnum.ROAMER,
      series: "Louvre",
      catalogueReference: "-",
      productionYear: "1963",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.DRESS,
    },

    case: {
      diameter: CaseDiameterEnum.D_27,
      thickness: CaseThicknessEnum.T_6,
      material: CaseMaterialEnum.GP,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.ACRYLIC,
      caseback: CaseBackDetailsEnum.DETAILS_ENGRAVED,
    },

    dial: {
      color: ColorEnum.CHAMPAGNE,
      dialMarkers: DialMarketsEnum.BATTON,
      finishingDetails: FinishingDetailsEnum.RADIAL_BRUSHED_EFFECT,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.WITHOUT,
    },

    bracelet: {
      material: BraceletMaterialEnum.LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.BROWN,
    },

    movement: movement_MST_450,
  },
};

export default details;
