import ETA_Valjoux_7750_25 from "./ETA_Valjoux_7750_25J";

const ETA_Valjoux_7751_25 = Object.assign({}, ETA_Valjoux_7750_25);

ETA_Valjoux_7751_25.title = "Valjoux 7751";

ETA_Valjoux_7751_25.description =
  "Full-calendar chronograph movement based on ETA / Valjoux 7750, introduced around 1986. \n\
  The date is displayed through an additional centrally-mounted hand; day and month is displayed with two discs at 12:00.";

ETA_Valjoux_7751_25.sliderImages = Object.assign([], ETA_Valjoux_7750_25.sliderImages);
ETA_Valjoux_7751_25.sliderImages.push("public/assets/Images/Movements/Omega/cal_1151/1151_2.JPG");

ETA_Valjoux_7751_25.details = Object.assign({}, ETA_Valjoux_7750_25.details);
ETA_Valjoux_7751_25.details.modelReference = "7751";
ETA_Valjoux_7751_25.details.functions =
  "Day, Date by central hand, Month, Moon phase, 24-hour hand, Hours, Minutes, Sub Seconds at 9 o'clock, 12h 30M 60s Chronograph";

/*ETA_Valjoux_7751_25.details = {
  // Manufacturer
manufacturer:
  CaliberBrandsEnum.VALJOUX,
  // ModelReference
modelReference:
  "7750",
  // Type
type:
  MovementWatchTypeEnum.AUTOMATIC,
  // Frequency
frequency:
  FrequencyEnum.F_28800,
  // Jewels
jewels:
  JewelsNumberEnum.J_25,
  // Reserve
reserve:
  ReserveHoursEnum.R_44,
  // Functions
functions:
  "Day, Date, Hours, Minutes, Sub Seconds at 9 o'clock, 12h 30M 60s Chronograph",
  // Battery
battery:
  undefined,
);*/

// Own links: the Object.assign copy above shares the 7750's links object.
ETA_Valjoux_7751_25.usefullLinks = {
  "Ranfft Valjoux 7751": "https://ranfft.org/caliber/10535-Valjoux-7751",
  "ETA 7751 product page": "https://portal.eta.ch/en/mecaline/phased-out/7751-7751-5.html",
};

export default ETA_Valjoux_7751_25;
