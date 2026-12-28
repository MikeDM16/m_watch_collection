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

import movement_ETA_2894_2 from "../../movements/ETA/ETA_2894_2_37J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1999 Bvlgari Diagono Chronograph CH35S",

  sliderImages: [
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9482.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9483.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9484.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9485.JPG",

    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9440.JPG",

    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9479.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9480.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9481.JPG",

    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9423.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9425.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9426.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9427.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9428.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9429.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9432.JPG",

    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_5607.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_5608.JPG",

    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9433.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9434.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9435.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9436.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9437.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9438.JPG",

    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9442.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9443.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9444.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9445.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9446.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9447.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9448.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9450.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9451.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9452.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9453.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9454.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9456.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9457.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9458.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9459.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9460.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9461.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9462.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9463.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9464.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9465.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9466.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9468.JPG",

    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_3628.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_3629.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_3632.JPG",

    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9470.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9471.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9472.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9473.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9474.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9475.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9476.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9477.JPG",
    "public/assets/Images/Bvlgari/1999_Bvlgari_Diagono_CH35S_2984/IMG_9478.JPG",
  ],

  technicalData: {
    features: [featuresEnum.AUTOMATIC_CHRONOGRAPH, featuresEnum.DATE],

    information: {
      brand: BrandsEnum.BVLGARI,
      series: "Diagono",
      catalogueReference: "CH35S",
      productionYear: "1999",
      movementType: MovementWatchTypeEnum.AUTOMATIC,
      style: WatchStyleEnum.SPORTS,
    },

    case: {
      diameter: CaseDiameterEnum.D_35,
      thickness: CaseThicknessEnum.T_12,
      material: CaseMaterialEnum.STAINLESS_STEEL,
      waterResistance: WaterResistanceEnum.WATERPROOF_30M,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.DETAILED,
      crownType: CrownWatchTypeEnum.SCREW_DOWN,
      crystal: CrystalMaterialEnum.SAPPHIRE,
      caseback: CaseBackDetailsEnum.DETAILS_ENGRAVED,
    },

    dial: {
      color: ColorEnum.WHITE,
      dialMarkers: DialMarketsEnum.BATTON,
      finishingDetails: FinishingDetailsEnum.DETAILED_SUB_DIALS,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.AT_4_5_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.SS_INTEGRATED,
      buckleType: BuckleTypeEnum.BUTTERFLY_DEPLOY_CLASP,
      width: BraceletWidthEnum.W_22,
      color: ColorEnum.GREY,
    },

    movement: movement_ETA_2894_2,
  },
};

export default details;
