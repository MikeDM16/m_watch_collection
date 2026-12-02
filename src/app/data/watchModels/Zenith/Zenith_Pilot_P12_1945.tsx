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

import movement_ZENITH_P_12_4_50 from "../../movements/Zenith/P_12_4_50";
import { WatchDetails } from "../../watchDetails";
import { ZenithBrandSeries } from "./ZenithBrandSeries";

const details: WatchDetails = {
  title: "1945 Zenith Pilot P12",
  sliderImages: [
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4670.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4671.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4672.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4673.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4674.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4675.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4676.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4677.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4678.JPG",

    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4668.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4669.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4666.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4667.JPG",

    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4658.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4659.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4660.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4665.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4662.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4663.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4664.JPG",

    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4684.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4685.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4686.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4687.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4688.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4689.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4690.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4691.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4692.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4694.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4695.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4696.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4697.JPG",

    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4679.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4680.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4681.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4682.JPG",
    "public/assets/Images/Zenith/1945_Zenith_Pilot_P12_4_50/IMG_4683.JPG",
  ],

  sold: true,

  technicalData: {
    features: [featuresEnum.MECHANICAL],

    information: {
      brand: BrandsEnum.ZENITH,
      series: ZenithBrandSeries.VINTAGE_PILOT,
      catalogueReference: "Pilot P12",
      productionYear: "1945",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.DRESS,
    },

    case: {
      diameter: CaseDiameterEnum.D_39,
      thickness: CaseThicknessEnum.T_9,
      material: CaseMaterialEnum.GP,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.ACRYLIC,
      caseback: CaseBackDetailsEnum.WITHOUT_DECORATION,
    },

    dial: {
      color: ColorEnum.SALMON,
      dialMarkers: DialMarketsEnum.ARABIC,
      finishingDetails: FinishingDetailsEnum.METALLIC_COLOR,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.WITHOUT,
    },

    bracelet: {
      material: BraceletMaterialEnum.CROCODILE_LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.BROWN,
    },

    movement: movement_ZENITH_P_12_4_50,
  },
};

export default details;
