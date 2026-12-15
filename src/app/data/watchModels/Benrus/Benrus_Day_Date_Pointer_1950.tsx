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

import movement_BENRUS_CE13 from "../../movements/Benrus/Benrus_CE13_17J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1950 Benrus Day-Date Pointer",

  sliderImages: [
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8719.JPG",

    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8673.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8674.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8676.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8677.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8678.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8680.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8681.JPG",

    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8685.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8686.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8687.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8689.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8690.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8692.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8693.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8694.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8695.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8696.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8697.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8698.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8699.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8700.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8701.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8702.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8703.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8704.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8705.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8706.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8707.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8708.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8709.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8710.JPG",

    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8682.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8683.JPG",

    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8711.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8712.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8713.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8714.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8715.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8716.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8717.JPG",
    "public/assets/Images/Benrus/1950_Benrus_Day_Date_Pointer_CE13/IMG_8718.JPG",
  ],

  technicalData: {
    features: [
      featuresEnum.MECHANICAL,
      featuresEnum.SMALL_SECONDS,
      featuresEnum.DATE,
      featuresEnum.INCABLOC,
    ],

    information: {
      brand: BrandsEnum.BENRUS,
      series: "Day-Date",
      catalogueReference: "-",
      productionYear: "1950",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_29,
      thickness: CaseThicknessEnum.T_9,
      material: CaseMaterialEnum.GP_10K,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.ACRYLIC,
      caseback: CaseBackDetailsEnum.DETAILS_ENGRAVED,
    },

    dial: {
      color: ColorEnum.GREY,
      dialMarkers: DialMarketsEnum.BATTON,
      finishingDetails: FinishingDetailsEnum.APPLIED_INDECES,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.DAY_AT_12_DATE_POINTER,
    },

    bracelet: {
      material: BraceletMaterialEnum.LIZARD_LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_16,
      color: ColorEnum.LIGHT_BROWN,
    },

    movement: movement_BENRUS_CE13,
  },
};

export default details;
