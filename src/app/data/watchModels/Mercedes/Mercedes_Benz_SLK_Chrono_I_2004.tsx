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

import movement_MIYOTA_OS60 from "../../movements/Miyota/OS60";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "2004 Mercedes Benz SLK Limited Edition Nº 1469 of 2004",
  sliderImages: [
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1714.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1715.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1716.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1717.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1718.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1719.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1720.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1721.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1722.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1723.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1724.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1725.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1726.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1727.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1728.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1729.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1730.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1731.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1732.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1651.JPG",
    "public/assets/Images/Mercedes/2004_Mercedes_SLK_Chrono_I/IMG_1652.JPG",
  ],
  saleReport: {
    price: 350,
    date: "08/07/2020",
    url: "https://www.catawiki.com/l/38771563-watch-mercedes-benz-slk-limited-ed-n-1469-2004-mercedes-benz-after-2000",
  },
  technicalData: {
    features: [featuresEnum.DATE, featuresEnum.CHRONOGRAPH, featuresEnum.WR_50_METERS],

    information: {
      brand: BrandsEnum.MERCEDES_BENZ,
      series: "SLK Design",
      catalogueReference: "Limited Edition Nº 1469 of 2004",
      productionYear: "2004",
      movementType: MovementWatchTypeEnum.QUARTZ,
      style: WatchStyleEnum.SPORTS,
    },

    case: {
      diameter: CaseDiameterEnum.D_37,
      thickness: CaseThicknessEnum.T_10,
      material: CaseMaterialEnum.STAINLESS_STEEL,
      waterResistance: WaterResistanceEnum.WATERPROOF_30M,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.SAPPHIRE,
      caseback: CaseBackDetailsEnum.BRAND_DECORATION,
    },

    dial: {
      color: ColorEnum.WHITE,
      dialMarkers: DialMarketsEnum.ARABIC,
      finishingDetails: FinishingDetailsEnum.CARBON_FIBER,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.AT_3_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.LEATHER_RACING,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_22,
      color: ColorEnum.RED,
    },

    movement: movement_MIYOTA_OS60,
  },
};

export default details;
