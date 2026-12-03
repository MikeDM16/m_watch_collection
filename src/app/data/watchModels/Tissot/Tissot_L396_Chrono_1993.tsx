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

import movement_ETA_251_272 from "../../movements/ETA/ETA_251_272_22J";
import { WatchDetails } from "../../watchDetails";
import { TissotBrandSeries } from "./TissotBrandSeries";

const details: WatchDetails = {
  title: "1993 Tissot L395 Chronograph",

  sliderImages: [
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7482.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7485.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7486.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7487.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7488.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7489.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7491.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7492.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7493.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7494.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7495.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7496.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7497.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7498.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7501.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7502.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7503.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7504.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7505.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7507.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7508.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7509.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7510.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7511.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7512.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7513.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7514.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7515.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7516.JPG",
    "public/assets/Images/Tissot/1993_Tissot_L936_Chrono/IMG_7517.JPG",
  ],
  saleReport: {
    price: 140,
    date: "10/06/2022",
    url: "",
  },
  technicalData: {
    features: [
      featuresEnum.DATE,
      featuresEnum.CHRONOGRAPH,
      featuresEnum.WR_30_METERS,
      featuresEnum.GOLD_PLATED_20M,
    ],

    information: {
      brand: BrandsEnum.TISSOT,
      series: TissotBrandSeries.SEASTAR,
      catalogueReference: "L396 Chronograph",
      productionYear: "1993",
      movementType: MovementWatchTypeEnum.QUARTZ,
      style: WatchStyleEnum.SPORTS,
    },

    case: {
      diameter: CaseDiameterEnum.D_37,
      thickness: CaseThicknessEnum.T_10,
      material: CaseMaterialEnum.GP_20_BEZEL_SS_BACK,
      waterResistance: WaterResistanceEnum.WATERPROOF_30M,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.TACHYMETER,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.SAPPHIRE,
      caseback: CaseBackDetailsEnum.BRAND_DECORATION,
    },

    dial: {
      color: ColorEnum.BLUE,
      dialMarkers: DialMarketsEnum.DAGGER,
      finishingDetails: FinishingDetailsEnum.RADIAL_BRUSHED_EFFECT,
      luminiscentIndexes: LuminescentIndexesEnum.HANDS,
      calendar: CalendarWatchTypeEnum.AT_6_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_20,
      color: ColorEnum.BLUE,
    },

    movement: movement_ETA_251_272,
  },
};

export default details;
