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
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6290.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6291.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6292.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6293.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6294.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6295.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6296.JPG",

    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6255.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6256.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6257.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6258.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6259.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6260.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6261.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6262.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6263.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6264.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6265.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6266.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6267.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6268.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6269.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6270.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6272.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6277.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6278.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6281.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6282.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6284.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6285.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6287.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6288.JPG",

    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6214.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6215.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6216.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6217.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6218.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6219.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6230.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6231.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6232.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6233.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6234.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6243.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6245.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6247.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6249.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6251.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6252.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6253.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6254.JPG",

    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6199.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6200.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6202.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6203.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6204.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6205.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6206.JPG",
    "public/assets/Images/Tissot/2019_Tissot_Fetes_Des_Vignerons/IMG_6208.JPG",
  ],
  saleReport: {
    price: 380,
    date: "26/06/2024",
    url: "https://www.catawiki.com/en/l/85435053-tissot-fetes-des-vignerons-limited-edition-no-reserve-price-men-2019",
  },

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
