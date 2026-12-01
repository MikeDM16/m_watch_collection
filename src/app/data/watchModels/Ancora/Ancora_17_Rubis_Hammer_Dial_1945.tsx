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

import movement_AS_1130 from "../../movements/AS/AS_1130_17J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1945 Ancora 17 Rubis Hammer Dial",

  sliderImages: [
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8241.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8243.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8244.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8245.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8246.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8247.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8248.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8249.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8250.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8251.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8252.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8254.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8256.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8257.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8258.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8259.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8260.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8261.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8263.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8264.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8265.JPG",

    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8292.JPG",

    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8273.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8274.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8275.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8276.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8277.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8278.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8279.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8280.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8281.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8282.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8283.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8284.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8285.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8286.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8287.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8288.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8289.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8290.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8291.JPG",

    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8294.JPG",
    "public/assets/Images/Ancora/1945_Ancora_17_Rubis_Hammer_Dial_1130/IMG_8295.JPG",
  ],

  technicalData: {
    features: [
      featuresEnum.MECHANICAL,
      featuresEnum.SMALL_SECONDS,
      featuresEnum.BLUE_HEATED_COPPER_HANDS,
    ],

    information: {
      brand: BrandsEnum.ANCORA,
      series: "17 Rubis",
      catalogueReference: "-",
      productionYear: "1945",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_34,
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
      color: ColorEnum.BROWN,
      dialMarkers: DialMarketsEnum.ARABIC_STICKS,
      finishingDetails: FinishingDetailsEnum.HAMMERED,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.WITHOUT,
    },

    bracelet: {
      material: BraceletMaterialEnum.LEATHER_FIXED_LUGS,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.LIGHT_BROWN,
    },

    movement: movement_AS_1130,
  },
};

export default details;
