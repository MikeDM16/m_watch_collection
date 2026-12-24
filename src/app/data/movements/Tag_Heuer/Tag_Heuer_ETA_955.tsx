import ETA_955_112 from "../ETA/ETA_955_112";

const HEUER_ETA_955 = Object.assign({}, ETA_955_112);

HEUER_ETA_955.title = "Tag Heuer (ETA 955.412)";

HEUER_ETA_955.description =
  "ETA 955.412 is part of ETA's Normflatline range: a 10½ lignes (23.30 mm) quartz movement, 2.50 mm high, with 7 jewels, date at 3 o'clock and an end-of-life indicator. \n\
  It is the smaller version of the ETA 955.112 (25.60 mm)." +
  "\n\nThis movement is used in several Tag Heuer quartz models with different code name brandings. \n\
  - ETA 955.112: Tag Heuer 3.89 and 4.00\n\
  - ETA 955.412: Tag Heuer 1.93/94/97, 4.93/96";

// Own copy: Object.assign above shares the 955.112's details object.
HEUER_ETA_955.details = { ...ETA_955_112.details, modelReference: "955.412" };

HEUER_ETA_955.sliderImages = Object.assign([], ETA_955_112.sliderImages);
HEUER_ETA_955.sliderImages.push(
  "public/assets/Images/Movements/ETA/ETA_955_112/955_112_Heuer_3_89.JPG",
  "public/assets/Images/Movements/ETA/ETA_955_112/955_112_Heuer_4_00.JPG",
);

// Own links: the Object.assign copy above shares the 955.112's links object.
HEUER_ETA_955.usefullLinks = {
  "Ranfft ETA 955.412": "https://ranfft.org/caliber/3733-ETA-ESA-955412",
  "Technical communication from ETA":
    "../Files/612_ETA955.102,955.112,955.122,955.132,955.402,955.412,955.422,955.432.pdf",
};

export default HEUER_ETA_955;
