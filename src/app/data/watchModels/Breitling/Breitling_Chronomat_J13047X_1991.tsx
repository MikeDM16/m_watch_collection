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

import movement_ETA_Valjoux_7750_17J from "../../movements/ETA/ETA_Valjoux_7750_17J";
import { WatchDetails } from "../../watchDetails";
import { BreitlingBrandSeries } from "./BreitlingBrandSeries";

const details: WatchDetails = {
  title: "1991 Breitling Chronomat J13047x 18K White Gold Limited Edition Nº 18 of 100",
  sliderImages: [
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2978.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2980.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2982.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2979.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2983.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2973.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2976.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2977.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2984.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2985.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2986.JPG",

    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_0486.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_0485.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_0487.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_0484.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_0483.JPG",

    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3003.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3004.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3005.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3006.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3007.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3008.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3009.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3011.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3012.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3013.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3014.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3015.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3016.JPG",

    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2987.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2988.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2990.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2991.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2994.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2996.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3001.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_1538.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_1540.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3002.JPG",

    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3017.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3019.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3020.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3021.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3022.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3023.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3024.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3025.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3026.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3027.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3030.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3031.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3032.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3033.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3034.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3035.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3036.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3037.JPG",

    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2967.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2971.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2970.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_2972.JPG",

    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3043.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3044.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3045.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3046.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3047.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3048.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3049.JPG",
    "public/assets/Images/Breitling/1991_Breitling_J13047X_018/IMG_3050.JPG",

    "public/assets/Images/Breitling/1993_Breitling_Chronomat_D13047/IMG_0514.JPG",
    "public/assets/Images/Breitling/1993_Breitling_Chronomat_D13047/IMG_0517.JPG",
  ],

  technicalData: {
    features: [
      featuresEnum.SOLID_GOLD,
      featuresEnum.AUTOMATIC_CHRONOGRAPH,
      featuresEnum.SCREWED_IN_CROWN,
      featuresEnum.TACHYMETER,
    ],

    information: {
      brand: BrandsEnum.BREITLING,
      series: BreitlingBrandSeries.CHRONOMAT.CHRONOMAT_EARLY,
      catalogueReference: "J13047X - Limited Edition Nº 18 of 100",
      productionYear: "1991",
      movementType: MovementWatchTypeEnum.AUTOMATIC,
      style: WatchStyleEnum.SPORTS,
    },

    case: {
      diameter: CaseDiameterEnum.D_39,
      thickness: CaseThicknessEnum.T_13,
      material: CaseMaterialEnum.SOLID_WHITE_GOLD_18K_76G,
      waterResistance: WaterResistanceEnum.WATERPROOF_50M,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.RIDERS_TABS_MINUTE,
      crownType: CrownWatchTypeEnum.SCREW_DOWN,
      crystal: CrystalMaterialEnum.SAPPHIRE,
      caseback: CaseBackDetailsEnum.BRAND_DECORATION,
    },

    dial: {
      color: ColorEnum.BEIGE,
      dialMarkers: DialMarketsEnum.DAGGER,
      finishingDetails: FinishingDetailsEnum.DETAILED_SUB_DIALS,
      luminiscentIndexes: LuminescentIndexesEnum.HANDS_AND_MARKERS + LuminescentIndexesEnum.TRITIUM,
      calendar: CalendarWatchTypeEnum.AT_3_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.CROCODILE_BREITLING,
      buckleType: BuckleTypeEnum.FOLDING_CLASP,
      width: BraceletWidthEnum.W_20,
      color: ColorEnum.BORDEAUX,
    },

    movement: movement_ETA_Valjoux_7750_17J,
  },
};

export default details;
