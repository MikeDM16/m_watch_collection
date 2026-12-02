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

import { WatchDetails } from "../../watchDetails";

const details: WatchDetails = {
  title: "1998 Camel Trophy M661.2000.2009 Time Date",

  sliderImages: [
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/1.JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/8.JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/9.JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/10.JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/4.JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/5.JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/6.JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/7.JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/2 (1).JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/2 (5).JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/2 (10).JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/3 (4).JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/3 (8).JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/3 (10).JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/1 (4).JPG",
    "public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/clean.JPG",
  ],

  saleReport: {
    price: 52,
    date: "09/08/2017",
  },

  description: {
    text:
      "Camel Trophy Watches presents itself as a currently pursued and relatively collectable brand. \n" +
      "Their first watches dates back to around 1986, when the design of the Camel Trophy Adventure Watches began. \
                    Firstly, they were only used as gifts to the participants of the Camel Trophy Rally. \
                    This annual event was held by the cigarettes brand Camel and arrange between 1980 and 2000. \n \n" +
      "Only around 1990, the brand started selling the watches onto the open market, being sold as mid-range watches. \
                    The Camel Trophy watch range seemed to vary slightly from country to country and the design/manufacture of these firsts watches is very unclear. \n \n" +
      "The price of the watches was in (+/- 1991) the middle to low range with the Multichrono costing between 180- 240EUR. \
                    The Superchrono was priced at around 320EUR (and up) and the cheaper Green belt range was around DM 110. \
                    The team Professional LE cost DM 460-510EUR. \n" +
      "Although the sales strategy of the Camel Trophy watches were inconsistent throughout Europe, the watches managed to set a solid impression, \
                    especially in Italy and Spain, when in 1994 the Camel Trophy watches were the 6th best selling watch in Spain. \
                    These watches were associated to quality and extreme resistance and durability. \n \n" +
      "The Swiss watch giant Mondaine took over all licensing rights for Camel Trophy Adventure Watches in 1993. \
                    Most of the new series used Swiss licensed movements from ETA, RONDA or ISA. Older models also use citizen and Seiko movements, \
                    like the Citizen OS10 and the famous Seiko 7T32. \n \n" +
      "In February 1999 Worldwide Brands Inc. decided the image of the Camel Trophy was no longer compatible with their targeted consumer \
                    group and cancelled their sponsoring. So after 18 years, the Camel Trophy was Finished, and the Camel Trophy watch stopped production.  \n" +
      "The Camel Trophy licence went to Japan and was changed to Camel Active. \n \n" +
      "After being bought by Mondaine, the latest models of the brand present the requirement of construction and quality of many Swiss watches. \n" +
      "Although mostly quartz, there is still a model range with automatic movements. \n" +
      "For these reasons and being a brand currently lacking, the demand for these watches has increased over the last few years. \n \n" +
      'Usefull link to learn more about the brand and the existent models Usefull Links: \
                    <a href="http://www.ct-watches.co.uk/index.html"> Camel Trophy Watchs UK </a> and <a href="https://www.camel-trophy.net/"> Camel Trophy Net </a>, \
                    with a great registry of all models.',

    sliderImages: [],
  },

  technicalData: {
    features: [featuresEnum.DATE, featuresEnum.COMPASS_BEZEL, featuresEnum.WR_50_METERS],

    information: {
      brand: BrandsEnum.CAMEL_TROPHY,
      series: "Time Date",
      catalogueReference: "M 661.2020.2009",
      productionYear: "1998",
      movementType: MovementWatchTypeEnum.QUARTZ,
      style: WatchStyleEnum.CASUAL,
    },

    case: {
      diameter: CaseDiameterEnum.D_35,
      thickness: CaseThicknessEnum.T_9,
      material: CaseMaterialEnum.STAINLESS_STEEL,
      waterResistance: WaterResistanceEnum.WATERPROOF_50M,
      finishingDetails: CaseFinishingEnum.VERTICAL_BRUSHED,
      bezel: BezelTypeEnum.COMPASS_FIXED_BRONZE,
      crownType: CrownWatchTypeEnum.PUSH_PULL,
      crystal: CrystalMaterialEnum.MINERAL,
      caseback: CaseBackDetailsEnum.BRAND_DECORATION,
    },

    dial: {
      color: ColorEnum.BLACK,
      dialMarkers: DialMarketsEnum.ARABIC,
      finishingDetails: FinishingDetailsEnum.NONE,
      luminiscentIndexes: LuminescentIndexesEnum.HANDS_AND_MARKERS,
      calendar: CalendarWatchTypeEnum.AT_3_OCLOCK,
    },

    bracelet: {
      material: BraceletMaterialEnum.LEATHER,
      buckleType: BuckleTypeEnum.STANDARD_BUCKLE,
      width: BraceletWidthEnum.W_18,
      color: ColorEnum.BROWN,
    },

    movement: {
      title: "Ronda 315",
      description: "Entry level Ronda movement. Reliable and made to last through time.",
      usefullLinks: {},
      sliderImages: ["public/assets/Images/Camel/1998_Camel_Trophy_Time_Date/ronda315.PNG"],

      details: {
        manufacturer: "Ronda (swiss Made)",
        modelReference: "315",
        type: "Quartz",
        battery: "371 / SR920W",
        jewels: "0 Jewels (None)",
        functions: "Date, Hours, Minutes, Seconds",
      },
    },
  },
};

export default details;
