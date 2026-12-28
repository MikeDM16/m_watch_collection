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

import movement_ETA_811 from "../../movements/ETA/ETA_811_15J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1935 Regines Deluxe Tank",

  sliderImages: [
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9264.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9266.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9267.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9268.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9270.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9271.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9272.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9273.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9274.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9275.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9276.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9277.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9278.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9279.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9280.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9415.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9416.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9417.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9418.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9419.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9420.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9297.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9298.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9299.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9300.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9301.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9302.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9303.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9305.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9306.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9307.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9308.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9309.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9310.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9311.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9312.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9313.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9315.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9316.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9317.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9318.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9319.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9320.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9321.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9322.JPG",
    "public/assets/Images/Regines/1935_Regines_Deluxe_Tank_eta_811/IMG_9324.JPG",
  ],

  technicalData: {
    features: [featuresEnum.MECHANICAL, featuresEnum.SMALL_SECONDS],

    information: {
      brand: BrandsEnum.REGINES,
      series: "Tank",
      catalogueReference: "-",
      productionYear: "1935",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_26,
      thickness: CaseThicknessEnum.T_8,
      material: CaseMaterialEnum.SS_CHROMED,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.ACRYLIC,
      caseback: CaseBackDetailsEnum.WITHOUT_DECORATION,
    },

    dial: {
      color: ColorEnum.WHITE,
      dialMarkers: DialMarketsEnum.ARABIC,
      finishingDetails: FinishingDetailsEnum.WAFFLE,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.WITHOUT,
    },

    bracelet: {
      material: BraceletMaterialEnum.NYLON_FIXED_LUGS,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.BROWN,
    },

    movement: movement_ETA_811,
  },
};

export default details;
