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

import movement_FHF_97 from "../../movements/FHF/FHF_97_17J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1976 Lancia Cushion Incabloc",

  sliderImages: [
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9182.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9183.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9185.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9186.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9187.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9189.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9190.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9191.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9192.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9193.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9194.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9195.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9196.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9197.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9198.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9199.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9200.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9201.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9202.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9203.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9204.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9205.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9206.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9207.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9208.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9209.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9210.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9211.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9212.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9213.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9214.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9215.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9216.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9217.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9218.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9219.JPG",
    "public/assets/Images/Lancia/1976_Lancia_Cushion_Incabloc_FHF97/IMG_9220.JPG",
  ],

  technicalData: {
    features: [featuresEnum.MECHANICAL, featuresEnum.DATE, featuresEnum.INCABLOC],

    information: {
      brand: BrandsEnum.LANCIA,
      series: "Cushion",
      catalogueReference: "5808",
      productionYear: "1976",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_37,
      thickness: CaseThicknessEnum.T_8,
      material: CaseMaterialEnum.SS_CHROMED,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.ACRYLIC,
      caseback: CaseBackDetailsEnum.DETAILS_ENGRAVED,
    },

    dial: {
      color: ColorEnum.BEIGE_PATINA,
      dialMarkers: DialMarketsEnum.ARABIC,
      finishingDetails: FinishingDetailsEnum.NONE,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.AT_3_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.BLACK,
    },

    movement: movement_FHF_97,
  },
};

export default details;
