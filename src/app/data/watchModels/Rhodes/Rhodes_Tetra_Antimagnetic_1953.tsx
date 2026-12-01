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

import movement_ETA_811 from "../../movements/ETA/ETA_811_15J";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1953 Rhodes Tetra Antimagnetic",

  sliderImages: [
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8342.JPG",

    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8296.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8297.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8298.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8300.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8301.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8302.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8303.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8306.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8307.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8308.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8309.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8311.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8312.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8313.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8314.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8315.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8316.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8317.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8318.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8319.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8320.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8321.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8322.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8323.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8324.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8325.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8326.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8327.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8328.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8329.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8330.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8331.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8332.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8333.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8334.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8335.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8336.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8337.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8338.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8339.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8340.JPG",
    "public/assets/Images/Rhodes/1953_Rhodes_Tetra_Antimagnetic_811/IMG_8341.JPG",
  ],

  technicalData: {
    features: [
      featuresEnum.MECHANICAL,
      featuresEnum.SMALL_SECONDS,
      featuresEnum.ANTI_MAGNETIC,
      featuresEnum.FANCY_LUGS,
    ],

    information: {
      brand: BrandsEnum.RHODES,
      series: "Tetra",
      catalogueReference: "-",
      productionYear: "1953",
      movementType: MovementWatchTypeEnum.MECHANIQUE,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_27,
      thickness: CaseThicknessEnum.T_9,
      material: CaseMaterialEnum.STAINLESS_STEEL,
      waterResistance: WaterResistanceEnum.WATER_RESISTANT,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.ACRYLIC,
      caseback: CaseBackDetailsEnum.DETAILS_ENGRAVED,
    },

    dial: {
      color: ColorEnum.GREY,
      dialMarkers: DialMarketsEnum.ARABIC,
      finishingDetails: FinishingDetailsEnum.VERTICAL_BRUSHED,
      luminiscentIndexes: LuminescentIndexesEnum.NONE,
      calendar: CalendarWatchTypeEnum.WITHOUT,
    },

    bracelet: {
      material: BraceletMaterialEnum.LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.LIGHT_GREY,
    },

    movement: movement_ETA_811,
  },
};

export default details;
