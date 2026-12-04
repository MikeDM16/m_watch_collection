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

import movement_DARWIL_7041 from "../../movements/Darwil/Darwil_7041_17J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1968 Darwil Special Flat Lux 66",

  sliderImages: [
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8142.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8143.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8145.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8146.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8147.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8148.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8149.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8150.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8151.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8152.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8154.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8155.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8156.JPG",

    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8193.JPG",

    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8157.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8158.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8159.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8160.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8162.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8164.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8165.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8167.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8168.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8169.JPG",

    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8517.JPG",

    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8170.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8171.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8172.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8173.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8174.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8175.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8176.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8177.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8178.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8179.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8180.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8181.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8182.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8183.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8184.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8185.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8186.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8187.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8188.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8189.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8190.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8191.JPG",
    "public/assets/Images/Darwil/1968_Darwil_Special_Flat_Lux_66_7041/IMG_8192.JPG",
  ],

  technicalData: {
    features: [featuresEnum.MECHANICAL, featuresEnum.SMALL_SECONDS],

    information: {
      brand: BrandsEnum.DARWIL,
      series: "Special Flat",
      catalogueReference: "-",
      productionYear: "1968",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_35,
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
      color: ColorEnum.BLACK,
      dialMarkers: DialMarketsEnum.BATTON,
      finishingDetails: FinishingDetailsEnum.APPLIED_INDECES,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.WITHOUT,
    },

    bracelet: {
      material: BraceletMaterialEnum.SNAKE_LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.LIGHT_BROWN,
    },

    movement: movement_DARWIL_7041,
  },
};

export default details;
