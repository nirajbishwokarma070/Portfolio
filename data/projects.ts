export interface Project {
  title: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  image: string;
  imagePosition?: "left" | "center";
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Narayani Hotel Booking System",
    category: "Web application",
    description:
      "A hotel booking web application designed to simplify room reservations and hotel management.",
    features: [
      "Room listing and details",
      "Booking form",
      "Booking management",
      "Admin dashboard",
      "Customer information management",
      "Booking status tracking",
    ],
    technologies: ["Laravel", "PHP", "SQLite", "Tailwind CSS", "JavaScript"],
    image: "/images/projects/narayani-hotel-homepage.jpg",
    imagePosition: "center",
    liveUrl: "https://niraj.softworica.com/",
  },
  {
    title: "CineGo Movie Ticket Booking",
    category: "Web application",
    description:
      "A movie ticket booking platform for exploring movies and booking cinema tickets.",
    features: [
      "Movie listings",
      "Movie details",
      "Booking interface",
      "Showtime presentation",
      "Admin dashboard",
    ],
    technologies: ["Laravel", "PHP", "JavaScript", "Tailwind CSS"],
    image: "/images/projects/cinego-homepage.jpg",
    liveUrl: "https://cinego.softworica.com/",
  },
  {
    title: "Maharaj Bachat Cooperative Website",
    category: "Co-operative website",
    description:
      "A member-focused cooperative website presenting savings plans, accessible credit, and community updates.",
    features: [
      "Savings products and deposit plans",
      "Personal, business, agricultural, and education loan support",
      "Notices and official announcements",
      "Member-focused financial services",
      "Contact information and responsive navigation",
    ],
    technologies: ["Laravel", "PHP", "Blade", "Tailwind CSS", "JavaScript"],
    image: "/images/projects/maharaja-homepage.jpg",
    liveUrl: "https://maharaja.softworica.com/",
  },
  {
    title: "Nova Hospitality Website",
    category: "Hospitality website",
    description:
      "A hospitality website for Nova Hospitality in Kawasoti, showcasing proposed room options and guest experiences. Its photography is illustrative and does not depict Nova properties.",
    features: [
      "Suite, Deluxe, Twin, and Family room options",
      "Booking enquiry links for room categories",
      "About and guest-experience sections",
      "Illustrative gallery with photo credits",
      "Phone, email, and WhatsApp contact links",
    ],
    technologies: ["Laravel", "PHP", "Blade", "Tailwind CSS", "JavaScript"],
    image: "/images/projects/nova-hospitality-homepage.jpg",
    liveUrl: "https://nova.softworica.com/",
  },
];
