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

import movement_TISSOT_26_9_621 from "../../movements/Tissot/26_9_621_17J";
import { WatchDetails } from "../../watchDetails";
import { TissotBrandSeries } from "./TissotBrandSeries";

const details: WatchDetails = {
  title: "1960 Tissot Nuevo Horizonte Cross-Hair",
  sliderImages: [
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1104.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1105.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1062.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1063.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1064.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1065.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1066.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1067.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1068.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1069.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1070.JPG",

    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1087.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1088.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1082.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1083.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1089.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1090.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1092.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1094.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1096.JPG",

    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1071.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1072.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1073.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1074.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1075.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1076.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1077.JPG",

    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1084.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1085.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1086.JPG",

    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1099.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1100.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1101.JPG",
    "public/assets/Images/Tissot/1960_Tissot_Nuevo_Horizonte/IMG_1102.JPG",
  ],

  saleReport: {
    price: 345,
    date: "30/07/2025",
    url: "https://www.catawiki.com/en/l/96842809",
  },

  technicalData: {
    features: [
      featuresEnum.MECHANICAL,
      featuresEnum.DATE,
      "Movement with production number 4454557, dating the watch back to 1960",
    ],

    information: {
      brand: BrandsEnum.TISSOT,
      series: TissotBrandSeries.NUEVO_HORIZONTE,
      catalogueReference: "76005-1",
      productionYear: "1960",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_35,
      thickness: CaseThicknessEnum.T_7,
      material: CaseMaterialEnum.GP_20_SS_BACK,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.ACRYLIC,
      caseback: CaseBackDetailsEnum.DETAILS_ENGRAVED,
    },

    dial: {
      color: ColorEnum.BEIGE,
      dialMarkers: DialMarketsEnum.DAGGER,
      finishingDetails: FinishingDetailsEnum.APPLIED_INDECES,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.AT_3_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.LIZARD_LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.GREEN,
    },

    movement: movement_TISSOT_26_9_621,
  },
};

export default details;
