// certificationsData.js
import angularImg from "../../assets/availableimgs/angularimgs/imagesangular.svg";
import infoImg from "../../assets/availableimgs/angularimgs/angularimg1.svg";
import reactLogo from "../../assets/availableimgs/react/reactlogo.svg";
import founder from "../../assets/availableimgs/vueimgs/creater.webp";
import vueLogo from "../../assets/availableimgs/vueimgs/vue.svg";
import java from "../../assets/availableimgs/avijavaimg/java.svg";
import nuxtlogo from "../../assets/availableimgs/Nuxtt/imagesnuxt.svg";
import nuxtfounder from "../../assets/availableimgs/Nuxtt/foundernuxt.webp";
import reactfounder from "../../assets/availableimgs/react/reactfounder.webp";

export const certifications = [
  {
    id: 1,
    name: "Vue.js",

    logo: vueLogo,
    partner: "in partnership with",
    founderimg: founder,
    foundername: "evan you ",
    what_he_ha_devolpo: "creater of vue.js",
    title: "The official certification of competence for Vue.js",
    description:
      "Built with reviews from the Creator of Vue, Evan You, and members of the Vue.js Core Team. Tests competencies necessary for effective use of Vue.js.",
    features: [
      "Partnered with Vue.js",
      "Senior Certificate Available",
      "Preparation Guides",
      "Self-Study Training",
      "Boot Camps",
      "Expert Examiners",
    ],
    buttonText: "Get Vue.js Certified",
    bgColor: "#30454D",
  },
  {
    id: 2,
    name: "javascript",
    partner: "in partnership with",
    

    logo: java,
    title: "Get your JavaScriptdevelopment skillscertified",
    description:
      "Get your JavaScript development skills certified Validate your expertise in modern JavaScript through our rigorous online assessments, designed by top industry experts. Come out ahead for new positions and promotions with two levels of certification designed for Developers and those aspiring to be recognized as Senior Developers..",
    features: ["Partnered with React", "Guides Available", "Boot Camps"],
    buttonText: "Get React Certified",
    bgColor: "#61DAFB",
  },
  {
    id: 3,
    name: "Angular",
    logo: angularImg,
    infoImg: infoImg,
    partner:
      "In partnership with Angular Training and their team of Google Developer Experts",
    foundername: " ",
    what_he_ha_devolpo: angularImg,
    title: "The official certification of competence for Angular",
    description:
      "Get your Angular Development skills certified. Exams are designed by Google Developers Experts to validate your proficiency and expertise.",
    features: [
      "Partnered with Angular",
      "Advanced Certificate",
      "Boot Camps",
      "Certified Junior Angular Developer",
    ],
    buttonText: "Get Angular Certified",
    bgColor: "#DD0031",
  },
  {
    id: 4,
    name: "Nuxt",

    logo: nuxtlogo,
    partner: "in partnership with",
    founderimg: nuxtfounder,
    foundername: "Sébastien Chopin ",
    what_he_ha_devolpo: "creater of Nuxt",
    title: "The official certification of competence for Nuxt framwork",
    description:
      "Validate Your Nuxt Expertise with the Official Certification Developed in collaboration with Nuxt creator, Sébastien Chopin, this certification will assess the skills and best practices needed to be a Nuxt developer. Earn your certification and demonstrate your knowledge of core functionalities like routing, server-side rendering, and code splitting.Our in-depth certification program offers two progressive levels: Nuxt Developer and Senior Nuxt Developer.",
    features: [
      "Partnered with Nuxt",
      "Senior Certificate Available",
      "Preparation Guides",
      "Self-Study Training",
      "Boot Camps",
      "Expert Examiners",
    ],
    buttonText: "Get nuxt Certified",
    bgColor: "#30454D",
  },
  {
    id: 5,
    name: "React",

    logo: reactLogo,
    partner: "in partnership with",
    founderimg: reactfounder,
    foundername: "Aurora Scharff ",

    what_he_ha_devolpo: "React Expert & Microsoft MVP in Web Technologies ",
    title: "Validate Your React Expertise Junior, Mid-Level and Senior",
    description:
      "Validate Your React Expertise Demonstrate your React skills by taking our comprehensive exams curated by the best industry professionals. Take the next step in your career with a certificate for a React Developer and build up to a Senior React Developer distinction..",
    features: [
      "React",
      "Preparation Guides",
      "Self-Study Training",
      "Boot Camps",
      "Expert Examiners",
    ],
    buttonText: "Get React Certified",
    bgColor: "#30454D",
  },
];
