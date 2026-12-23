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

import movement_VENUS_221 from "../../movements/Venus/Venus_221_17J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1956 Cornavin Datocor Big Date",

  sliderImages: [
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9221.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9222.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9223.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9224.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9225.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9226.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9227.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9229.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9231.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9232.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9233.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9234.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9235.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9236.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9237.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9238.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9240.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9241.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9242.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9243.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9244.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9245.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9246.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9247.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9248.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9249.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9250.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9251.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9252.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9253.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9254.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9255.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9256.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9257.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9258.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9259.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9260.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9261.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9262.JPG",
    "public/assets/Images/Cornavin/1956_Cornavin_Datocor_V221/IMG_9263.JPG",
  ],

  technicalData: {
    features: [featuresEnum.MECHANICAL, featuresEnum.DATE, featuresEnum.GOLD_PLATED_30M],

    information: {
      brand: BrandsEnum.CORNAVIN,
      series: "Datocor",
      catalogueReference: "15992",
      productionYear: "1956",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_31,
      thickness: CaseThicknessEnum.T_9,
      material: CaseMaterialEnum.GP_18K_30,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.ACRYLIC,
      caseback: CaseBackDetailsEnum.DETAILS_ENGRAVED,
    },

    dial: {
      color: ColorEnum.BEIGE_PATINA,
      dialMarkers: DialMarketsEnum.ARABIC_STICKS,
      finishingDetails: FinishingDetailsEnum.NONE,
      luminiscentIndexes: LuminescentIndexesEnum.HANDS_AND_MARKERS + LuminescentIndexesEnum.TRITIUM,
      calendar: CalendarWatchTypeEnum.AT_12_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.LIZARD_LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_16,
      color: ColorEnum.BLACK,
    },

    movement: movement_VENUS_221,
  },
};

export default details;
