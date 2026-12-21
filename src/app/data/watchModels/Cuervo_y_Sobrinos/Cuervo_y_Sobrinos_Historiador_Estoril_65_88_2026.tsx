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

import movement_CUERVO_Y_SOBRINOS_CYS_8100 from "../../movements/Cuervo_y_Sobrinos/Cuervo_y_Sobrinos_CYS_8100";
import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "2026 Cuervo y Sobrinos Historiador Estoril Limited Edition Nº 65 of 88",

  sliderImages: [
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8432.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8433.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8434.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8437.JPG",

    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8497.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8498.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8499.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8500.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8502.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8503.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8504.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8505.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8507.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8509.JPG",

    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8443.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8444.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8445.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8446.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8448.JPG",

    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8438.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8439.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8440.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8441.JPG",

    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8487.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8480.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8483.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8484.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8485.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8486.JPG",

    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8449.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8450.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8451.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8452.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8453.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8454.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8455.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8456.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8457.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8458.JPG",

    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8462.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8463.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8464.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8465.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8466.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8467.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8468.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8469.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8470.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8471.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8472.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8473.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8474.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8475.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8476.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8477.JPG",

    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8478.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8479.JPG",

    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8459.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8460.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8461.JPG",

    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8488.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8489.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8490.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8491.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8492.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8493.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8494.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8495.JPG",
    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8496.JPG",

    "public/assets/Images/Cuervo_y_Sobrinos/2026_Cuervo_y_Sobrinos_Historiador_Estoril_65_88/IMG_8511.JPG",
  ],

  technicalData: {
    features: [
      featuresEnum.AUTOMATIC_CHRONOGRAPH,
      featuresEnum.DATE,
      featuresEnum.TACHYMETER,
      "Limited Edition Nº 65 of 88",
      {
        name: "Senna and the Lotus 97T JPS",
        description:
          "Inspired by the black and gold John Player Special Lotus 97T in which Ayrton Senna won his first Formula 1 race, the 1985 Portuguese Grand Prix at Estoril. The sapphire case back carries the Estoril circuit.",
      },
    ],

    information: {
      brand: BrandsEnum.CUERVO_Y_SOBRINOS,
      series: "Historiador",
      catalogueReference: "3142.1E - Limited Edition Nº 65 of 88",
      productionYear: "2026",
      movementType: MovementWatchTypeEnum.AUTOMATIC,
      style: WatchStyleEnum.SPORTS,
    },

    case: {
      diameter: CaseDiameterEnum.D_42,
      thickness: CaseThicknessEnum.T_13,
      material: CaseMaterialEnum.STAINLESS_STEEL,
      waterResistance: WaterResistanceEnum.WATERPROOF_30M,
      finishingDetails: CaseFinishingEnum.POLISHED,
      bezel: BezelTypeEnum.WITHOUT,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.SAPPHIRE,
      caseback: CaseBackDetailsEnum.OPEN_CASE_BACK,
    },

    dial: {
      color: ColorEnum.BLACK_ENAMEL,
      dialMarkers: DialMarketsEnum.ARABIC,
      finishingDetails: FinishingDetailsEnum.GOLD_DETAILS,
      luminiscentIndexes: LuminescentIndexesEnum.HANDS,
      calendar: CalendarWatchTypeEnum.AT_6_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.LEATHER_RACING,
      buckleType: BuckleTypeEnum.BUTTERFLY_DEPLOY_CLASP,
      width: BraceletWidthEnum.W_21,
      color: ColorEnum.BLACK,
    },

    movement: movement_CUERVO_Y_SOBRINOS_CYS_8100,
  },
};

export default details;
