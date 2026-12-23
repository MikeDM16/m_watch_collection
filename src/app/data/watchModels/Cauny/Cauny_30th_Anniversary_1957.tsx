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

import movement_FELSA_4012 from "../../movements/Felsa/Felsa_4012_17J";
import { WatchDetails } from "../../watchDetails";
import { CaunyBrandSeries } from "./CaunyBrandSeries";

const details: WatchDetails = {
  title: "1957 Cauny 30th Anniversary",

  sliderImages: [
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9144.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9145.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9146.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9147.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9148.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9149.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9150.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9153.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9154.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9155.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9156.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9157.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9158.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9159.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9160.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9161.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9162.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9163.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9164.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9165.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9166.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9167.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9168.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9169.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9170.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9171.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9172.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9173.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9174.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9175.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9176.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9177.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9178.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9179.JPG",
    "public/assets/Images/Cauny/1957_Cauny_30th_anniversary_Felsa4012/IMG_9180.JPG",
  ],

  technicalData: {
    features: [featuresEnum.MECHANICAL],

    information: {
      brand: BrandsEnum.CAUNY,
      series: CaunyBrandSeries.ANNIVERSARY,
      catalogueReference: "911-762",
      productionYear: "1957",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_34,
      thickness: CaseThicknessEnum.T_9,
      material: CaseMaterialEnum.GP,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.ACRYLIC,
      caseback: CaseBackDetailsEnum.DETAILS_ENGRAVED,
    },

    dial: {
      color: ColorEnum.WHITE,
      dialMarkers: DialMarketsEnum.ARABIC_STICKS,
      finishingDetails: FinishingDetailsEnum.APPLIED_INDECES,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.WITHOUT,
    },

    bracelet: {
      material: BraceletMaterialEnum.CROCODILE_LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.BROWN,
    },

    movement: movement_FELSA_4012,
  },
};

export default details;
