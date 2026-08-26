export const PROJECTS_CATEGORIES = [
  "All",
  "Web",
  "Mobile",
  "WordPress",
  "Desktop",
];

export const CATEGORY_ICONS = {
  Web: "fa fa-solid fa-globe w-3.5 h-3.5",
  Mobile: "fa fa-solid fa-mobile w-3.5 h-3.5",
  WordPress: "fa fa-solid fa-wordpress w-3.5 h-3.5",
  Desktop: "fa fa-solid fa-desktop w-3.5 h-3.5",
};

export const PROJECTS = [
  {
    id: 1,
    title: "Kodego Portfolio 1",
    description:
      "A portfolio website built during the KodeGo bootcamp to apply the frontend technologies and development practices learned throughout the course.",
    category: "Web",
    tech: ["HTML", "CSS", "Javascript"],
    image: "/projects/portfolio1.png",
    year: "2022",
    url: "https://jhdlc12.github.io/portfolio1/",
  },
  {
    id: 2,
    title: "The PH Magazine",
    description:
      "An e-magazine featuring notable places and destinations across the Philippines, built as the first mini-project during the KodeGo bootcamp.",
    category: "Web",
    tech: ["HTML", "CSS", "Bootstrap"],
    image: "/projects/mini-project1.png",
    year: "2022",
    url: "https://jhdlc12.github.io/mini_project1.github.io/",
  },
  {
    id: 3,
    title: "Hello Work",
    description:
      "A frontend-only job hunting website developed as a group project for the second KodeGo mini-project.",
    category: "Web",
    tech: ["ReactJs", "Bootstrap", "LocalStorage"],
    image: "/projects/mini-project2.png",
    year: "2022",
    url: "https://kyuru2425.github.io/helloWork.github.io/",
  },
  {
    id: 4,
    title: "Retro Fantasy",
    description:
      "An e-commerce website for buying and browsing retro games, developed as our full-stack capstone project during the KodeGo bootcamp.",
    category: "Web",
    tech: ["HTML", "CSS", "Javascript", "Bootstrap", "PHP", "MySQL"],
    image: "/projects/mini-project3.png",
    year: "2022",
    url: "https://github.com/kyuru2425/retrofantasy",
  },
  {
    id: 5,
    title: "Digital Clock",
    description:
      "A simple digital clock built as a JavaScript practice project to work with time, dates, and dynamic DOM updates.",
    category: "Web",
    tech: ["HTML", "CSS", "Javascript"],
    image: "/projects/digitalclock.png",
    year: "2023",
    url: "https://jhdlc12.github.io/digitalclock/",
  },
  {
    id: 6,
    title: "OrthoLine PH Admin",
    description:
      "An internal web application for managing dental supply orders, including order information and administrative workflows.",
    category: "Web",
    tech: ["HTML", "CSS", "Javascript", "Google Apps Script"],
    image: "/projects/dental-admin.PNG",
    year: "2026",
    url: "https://script.google.com/macros/s/AKfycbygjIlFuB9bOFe6l2O2jSgK1ZLCeNe9gLEpc5vq9lC5A8crlKER8gr4n_7NziyGEuAY/exec",
  },
  {
    id: 7,
    title: "OrthoLine PH Order",
    description:
      "A customer-facing web application that allows customers to place dental supply orders and track their order status.",
    category: "Web",
    tech: ["HTML", "CSS", "Javascript", "Google Apps Script"],
    image: "/projects/dental-order.PNG",
    year: "2026",
    url: "https://script.google.com/macros/s/AKfycbykKGYD4vSv2zFZzpJDABHKsj1cO1H-gmye3hs4v6y6TeqPNdvnav24yEJl3Z3ogv4Zag/exec",
  },
  {
    id: 8,
    title: "AniTrack",
    description:
      "An anime tracking application for managing your watchlist and keeping track of anime by status, such as watching, completed, or planning to watch.",
    category: "Web",
    tech: ["VueJS", "Appwrite", "Pinia", "Vite", "TailwindCSS"],
    image: "/projects/AniTrack.PNG",
    year: "2026",
    url: "https://ani-track-orcin.vercel.app/",
  },
];
