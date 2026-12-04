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

import movement_FORSTER_197 from "../../movements/Forster/Forster_197_25J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1965 Anker Classic Automatic",

  sliderImages: [
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8101.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8103.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8104.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8106.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8107.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8108.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8109.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8110.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8111.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8112.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8113.JPG",

    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8141.JPG",

    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8114.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8115.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8116.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8117.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8118.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8119.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8120.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8121.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8122.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8123.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8514.JPG",

    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8124.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8125.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8126.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8127.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8128.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8129.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8130.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8131.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8132.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8133.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8134.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8136.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8137.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8138.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8139.JPG",
    "public/assets/Images/Anker/1965_Anker_Classic_Automatic_197/IMG_8140.JPG",
  ],

  technicalData: {
    features: [featuresEnum.AUTOMATIC, featuresEnum.DATE],

    information: {
      brand: BrandsEnum.ANKER,
      series: "Classic",
      catalogueReference: "-",
      productionYear: "1965",
      movementType: MovementWatchTypeEnum.AUTOMATIC,
      style: WatchStyleEnum.DRESS,
    },

    case: {
      diameter: CaseDiameterEnum.D_34,
      thickness: CaseThicknessEnum.T_9,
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
      dialMarkers: DialMarketsEnum.ARABIC_STICKS,
      finishingDetails: FinishingDetailsEnum.RADIAL_BRUSHED_EFFECT,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.AT_3_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.OSTRICH_LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.BLACK,
    },

    movement: movement_FORSTER_197,
  },
};

export default details;
