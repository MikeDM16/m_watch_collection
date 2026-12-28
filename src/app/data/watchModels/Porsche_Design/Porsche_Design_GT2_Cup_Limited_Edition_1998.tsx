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

import movement_ETA_251_251 from "../../movements/ETA/ETA_251_251_27J";
import { WatchDetails } from "../../watchDetails";
import { PorscheDesignBrandSeries } from "./PorscheDesignBrandSeries";

const details: WatchDetails = {
  title: "1998 Eterna - Porsche Design 911 - GT2 Cup Limited Edition",

  sliderImages: [
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9486.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9487.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9489.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9490.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9491.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9492.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9493.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9494.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9495.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9498.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9500.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9501.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9505.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9506.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9507.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9508.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9509.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9510.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9511.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9512.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9513.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9514.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9515.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9516.JPG",

    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9536.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9537.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9538.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9539.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9540.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9541.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9542.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9543.JPG",

    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9517.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9518.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9519.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9520.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9521.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9522.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9523.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9524.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9525.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9526.JPG",

    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9548.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9549.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9550.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9551.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9552.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9553.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9554.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9555.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9556.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9557.JPG",

    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9528.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9529.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9530.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9531.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9532.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9533.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9534.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9535.JPG",

    "public/assets/Images/Porsche_Design/1998_Porsche_Design_911_GT2_Limited_Edition/IMG_9546.JPG",

    "public/assets/Images/Porsche_Design/1998_Porsche_Design_Eterna_911_GT2_Cup/IMG_0776.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_Eterna_911_GT2_Cup/IMG_0780.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_Eterna_911_GT2_Cup/IMG_0781.JPG",
    "public/assets/Images/Porsche_Design/1998_Porsche_Design_Eterna_911_GT2_Cup/IMG_0784.JPG",
  ],

  technicalData: {
    features: [
      featuresEnum.DATE,
      featuresEnum.CHRONOGRAPH,
      "This exclusive Porsche Design was commissioned to Eterna as a victory prize for the 1998 FIA GT Championship.",
    ],

    information: {
      brand: BrandsEnum.PORSCHE_DESIGN,
      series: PorscheDesignBrandSeries.PORSCHE_DESIGN_911,
      catalogueReference: "FIA GT - Porsche 911 - GT2 Cup",
      productionYear: "1998",
      movementType: MovementWatchTypeEnum.QUARTZ,
      style: WatchStyleEnum.SPORTS,
    },

    case: {
      diameter: CaseDiameterEnum.D_39,
      thickness: CaseThicknessEnum.T_12,
      material: CaseMaterialEnum.STAINLESS_STEEL,
      waterResistance: WaterResistanceEnum.WATERPROOF_100M,
      finishingDetails: CaseFinishingEnum.SANDBLASTED,
      bezel: BezelTypeEnum.TACHYMETER,
      crownType: CrownWatchTypeEnum.SCREW_DOWN,
      crystal: CrystalMaterialEnum.SAPPHIRE,
      caseback: CaseBackDetailsEnum.DETAILS_ENGRAVED,
    },

    dial: {
      color: ColorEnum.BLACK,
      dialMarkers: DialMarketsEnum.BATTON,
      finishingDetails: FinishingDetailsEnum.DETAILED_SUB_DIALS,
      luminiscentIndexes: LuminescentIndexesEnum.HANDS_AND_MARKERS,
      calendar: CalendarWatchTypeEnum.AT_4_5_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.SS_LINKS,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_20,
      color: ColorEnum.SS_SANDBLASTED,
    },

    movement: movement_ETA_251_251,
  },
};

export default details;
