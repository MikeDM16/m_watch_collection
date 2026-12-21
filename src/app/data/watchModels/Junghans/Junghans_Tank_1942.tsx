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

import movement_JUNGHANS_J86 from "../../movements/Junghans/Junghans_J86_15J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1942 Junghans Tank",

  sliderImages: [
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8630.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8631.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8634.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8635.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8638.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8639.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8640.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8641.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8642.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8644.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8645.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8646.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8647.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8648.JPG",

    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8659.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8660.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8663.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8665.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8666.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8667.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8668.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8669.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8670.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8671.JPG",

    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8649.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8650.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8651.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8652.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8653.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8654.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8655.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8656.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8657.JPG",

    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8672.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8721.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8722.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8724.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8725.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8726.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8727.JPG",
    "public/assets/Images/Junghans/1942_Junghans_Tank_J86/IMG_8729.JPG",
  ],

  saleReport: {
    price: 110,
    date: "18/12/2026",
    url: "https://www.catawiki.com/en/l/109346071",
  },

  technicalData: {
    features: [featuresEnum.MECHANICAL, featuresEnum.SMALL_SECONDS, featuresEnum.TRITIUM_DIAL],

    information: {
      brand: BrandsEnum.JUNGHANS,
      series: "Tank",
      catalogueReference: "-",
      productionYear: "1942",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_22,
      thickness: CaseThicknessEnum.T_8,
      material: CaseMaterialEnum.CHROMIUM_SS_BACK,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.ACRYLIC,
      caseback: CaseBackDetailsEnum.WITHOUT_DECORATION,
    },

    dial: {
      color: ColorEnum.LIGHT_GREY,
      dialMarkers: DialMarketsEnum.ARABIC,
      finishingDetails: FinishingDetailsEnum.TRITIUM_MARKERS,
      luminiscentIndexes: LuminescentIndexesEnum.TRITIUM,
      calendar: CalendarWatchTypeEnum.WITHOUT,
    },

    bracelet: {
      material: BraceletMaterialEnum.NYLON_FIXED_LUGS,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_14,
      color: ColorEnum.BROWN,
    },

    movement: movement_JUNGHANS_J86,
  },
};

export default details;
