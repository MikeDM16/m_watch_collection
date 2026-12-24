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
import { FinishingDetailsEnum } from "@/app/enums/finishingDetailsEnum";
import { LuminescentIndexesEnum } from "@/app/enums/luminescentIndexesEnum";
import { MovementWatchTypeEnum } from "@/app/enums/movementWatchTypeEnum";
import { WatchStyleEnum } from "@/app/enums/watchStyleEnum";
import { WaterResistanceEnum } from "@/app/enums/waterResistanceEnum";

import movement_ETA_902_101 from "../../movements/ETA/ETA_902_101";
import { WatchDetails } from "../../watchDetails";
import { TissotBrandSeries } from "./TissotBrandSeries";

const details: WatchDetails = {
  title: "2019 Tissot Fetes Des Vignerons Limited Edition",
  sliderImages: [
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7557.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7558.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7559.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7560.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7561.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7562.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7563.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7564.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7565.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7566.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7567.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7568.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7569.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7570.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7571.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7572.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7573.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7574.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7575.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7576.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7577.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7578.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7579.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7580.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7581.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7582.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7583.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7584.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7585.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7586.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7587.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7589.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7590.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7591.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7592.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7593.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons_2/IMG_7594.JPG",
  ],

  sold: true,

  technicalData: {
    features: [
      "Limited edition made by Tissot for the prestigious wine festival Fête des Vignerons.",
      "The Fête des Vignerons is held only once each generation, roughly every 20 years. The first was in 1797, in the 18th century; the last was in 2019, and the one before in 1999. The festival is part of UNESCO's Intangible Cultural Heritage.",
    ],

    information: {
      brand: BrandsEnum.TISSOT,
      series: TissotBrandSeries.T_CLASSIC,
      catalogueReference: "Fetes Des Vignerons Ltd. Ed.",
      productionYear: "2019",
      movementType: MovementWatchTypeEnum.QUARTZ,
      style: WatchStyleEnum.DRESS,
    },

    case: {
      diameter: CaseDiameterEnum.D_39,
      thickness: CaseThicknessEnum.T_7,
      material: CaseMaterialEnum.SS_ROSE_GOLD_PLATED,
      waterResistance: WaterResistanceEnum.WATERPROOF_30M,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.SAPPHIRE,
      caseback: CaseBackDetailsEnum.BRAND_DECORATION,
    },

    dial: {
      color: ColorEnum.DARK_BLUE,
      dialMarkers: DialMarketsEnum.DAGGER,
      finishingDetails: FinishingDetailsEnum.GOLD_DETAILS,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.WITHOUT,
    },

    bracelet: {
      material: BraceletMaterialEnum.LEATHER,
      buckleType: BuckleTypeEnum.BUTTERFLY_DEPLOY_CLASP,
      width: BraceletWidthEnum.W_19,
      color: ColorEnum.CUSTOM_FABRIC,
    },

    movement: movement_ETA_902_101,
  },
};

export default details;
