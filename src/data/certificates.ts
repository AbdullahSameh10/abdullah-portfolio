import Certificate from "@Types/Certificate.types";
import reactBasicsToAdvancedImage from "@Assets/certificates/reactBasicsToAdvanced.webp";
import javascriptBasicsToAdvancedImage from "@Assets/certificates/javascriptBasicsToAdvanced.webp";
import responsiveWebsitesHtmlCssImage from "@Assets/certificates/responsiveWebsitesHtmlCss.webp";
import programmingBasicsImage from "@Assets/certificates/programmingBasics.webp";
import deciLevel2Image from "@Assets/certificates/deciLevel2.webp";
import digitopiaImage from "@Assets/certificates/digitopia.webp";
import ecpcTeensKickoffImage from "@Assets/certificates/ecpcTeensKickoff.webp";
import pythonProgrammingFundamentalsImage from "@Assets/certificates/pythonProgrammingFundamentals.webp";
import deciLevel1Image from "@Assets/certificates/deciLevel1.webp";
import deciLevel1SummerCampImage from "@Assets/certificates/deciLevel1SummerCamp.webp";
import ecpcTeensImage from "@Assets/certificates/ecpcTeens.webp";

const certificates: Certificate[] = [
  {
    key: "reactBasicsToAdvanced",
    provider: "almdrasa",
    date: "2026-06-04",
    previewUrl: reactBasicsToAdvancedImage,
    previewWidth: 1024,
    previewHeight: 791,
    verificationUrl:
      "https://drive.google.com/file/d/1nD1pDDfIWTXO4XLoTwtEu0G6yZzwxceT/view?usp=drive_link",
  },
  {
    key: "javascriptBasicsToAdvanced",
    provider: "almdrasa",
    date: "2026-02-14",
    previewUrl: javascriptBasicsToAdvancedImage,
    previewWidth: 1024,
    previewHeight: 791,
    verificationUrl:
      "https://drive.google.com/file/d/1sjHUhrQ6U_TnkQEybL5Avt62LO0-GCOg/view?usp=drive_link",
  },
  {
    key: "responsiveWebsitesHtmlCss",
    provider: "almdrasa",
    date: "2025-12-07",
    previewUrl: responsiveWebsitesHtmlCssImage,
    previewWidth: 1024,
    previewHeight: 791,
    verificationUrl:
      "https://drive.google.com/file/d/1wxZImfoIFc5J0ldk6_C2pgJrYjMYZl9t/view?usp=drive_link",
  },
  {
    key: "programmingBasics",
    provider: "almdrasa",
    date: "2025-11-09",
    previewUrl: programmingBasicsImage,
    previewWidth: 1024,
    previewHeight: 791,
    verificationUrl:
      "https://drive.google.com/file/d/13Be-HIgLbSI9n5uIfUDQZb-bTHtCg74H/view?usp=drive_link",
  },
  {
    key: "deciLevel2",
    provider: "mcit",
    date: "2025-09",
    previewUrl: deciLevel2Image,
    previewWidth: 1024,
    previewHeight: 708,
    verificationUrl:
      "https://drive.google.com/file/d/1rUBd8_RiBHLdR5yaCE833_o3a4mA5HZN/view?usp=drive_link",
  },
  {
    key: "digitopia",
    provider: "digitopia",
    date: "2025-09-19",
    previewUrl: digitopiaImage,
    previewWidth: 1024,
    previewHeight: 791,
    verificationUrl:
      "https://drive.google.com/file/d/1uglCZuba6KPtx6Ia-taiW-d_9optgCLL/view?usp=drive_link",
  },
  {
    key: "ecpcTeensKickoff",
    provider: "icpc",
    date: "2025-04-25",
    previewUrl: ecpcTeensKickoffImage,
    previewWidth: 1024,
    previewHeight: 723,
    verificationUrl:
      "https://drive.google.com/file/d/127bsgdMGNVs5csiV9LYyK0TXnKKMK4HR/view?usp=drive_link",
  },
  {
    key: "pythonProgrammingFundamentals",
    provider: "yat",
    date: "2025-03-18",
    certificateId: "YT498469",
    previewUrl: pythonProgrammingFundamentalsImage,
    previewWidth: 1024,
    previewHeight: 724,
    verificationUrl:
      "https://drive.google.com/file/d/1-DfG9VMmKdt6ojrPxFkLiOM76VrACUwd/view?usp=drive_link",
  },
  {
    key: "deciLevel1",
    provider: "mcit",
    date: "2024-10",
    previewUrl: deciLevel1Image,
    previewWidth: 1024,
    previewHeight: 576,
    verificationUrl:
      "https://drive.google.com/file/d/1-2y6w1-swVhxqOYVpEOME86yQJeW3r7U/view?usp=drive_link",
  },
  {
    key: "deciLevel1SummerCamp",
    provider: "mcit",
    date: "2024-08",
    previewUrl: deciLevel1SummerCampImage,
    previewWidth: 1024,
    previewHeight: 724,
    verificationUrl:
      "https://drive.google.com/file/d/1-6war3oVSWnTN9wzpOg2WpJ8BLOAq5Fa/view?usp=drive_link",
  },
  {
    key: "ecpcTeens",
    provider: "icpc",
    date: "2024-05-31",
    previewUrl: ecpcTeensImage,
    previewWidth: 1024,
    previewHeight: 724,
    verificationUrl:
      "https://drive.google.com/file/d/129uwnu7fBJ-bqVYFyw5zscqD_yKsd04Z/view?usp=sharing",
  },
];

export default certificates;
