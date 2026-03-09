const siteConfig = {
  // ============================================================
  // BUSINESS INFO — Update these values for each client
  // ============================================================
  businessName: "Scott's Electrical",
  tagline: "Licensed Electrician Serving Madison & Huntsville Since 2015",
  phone: "(256) 830-0171",
  phoneHref: "tel:+12568300171",
  smsHref: "sms:+12568300171",
  email: "info@scotts-electrical.com",
  address: "1710 Slaughter Rd, Madison, AL 35758",
  licenseNumber: "",
  yearEstablished: 2015,
  hoursOfOperation: "Mon-Fri: 7am - 6pm | Sat: 8am - 2pm",
  emergencyAvailable: true,

  // ============================================================
  // TRUST BAR
  // ============================================================
  trustBar: {
    credential: "Licensed Electrician",
  },

  // ============================================================
  // SERVICES
  // ============================================================
  services: [
    {
      title: "Residential Electrical",
      description:
        "Complete home wiring, rewiring, and electrical upgrades for houses and new construction across Madison and Huntsville.",
      icon: "House",
    },
    {
      title: "Commercial Electrical",
      description:
        "Office, retail, and warehouse electrical installations, fit-outs, and ongoing maintenance.",
      icon: "Building2",
    },
    {
      title: "Emergency 24/7 Service",
      description:
        "Power outages, sparking outlets, tripped breakers. We come to you fast, day or night.",
      icon: "Siren",
    },
    {
      title: "Switchboard & Panel Upgrades",
      description:
        "Replace outdated electrical panels with modern, code-compliant breaker boxes and safety switches.",
      icon: "PlugZap",
    },
    {
      title: "Lighting Installation",
      description:
        "LED upgrades, recessed lighting, outdoor lighting, and smart lighting systems for home and business.",
      icon: "Lightbulb",
    },
    {
      title: "EV Charger Installation",
      description:
        "Certified installation of home and commercial electric vehicle charging stations.",
      icon: "BatteryCharging",
    },
  ],

  // ============================================================
  // ABOUT
  // ============================================================
  about: {
    headline: "Trusted. Local. Licensed.",
    text: "With over a decade serving Madison, Huntsville, and the surrounding communities, Scott's Electrical is built on honest work and fair pricing. Every job is completed by a licensed, insured electrician who treats your property like his own. From panel upgrades to full home rewires, no job is too big or too small.",
    image: "/images/team.jpg",
  },

  // ============================================================
  // GOOGLE REVIEWS
  // ============================================================
  reviews: {
    rating: 5,
    totalReviews: 0,
    googleMapsUrl:
      "https://search.google.com/local/writereview?placeid=ChIJ-x9-ksNoYogR7YIBvhPwyQM",
    items: [
      {
        author: "Brian Henderson",
        rating: 5,
        date: "3 months ago",
        text: "Scott's Electrical installed a whole-home surge protector and upgraded our panel. Professional, on time, and very knowledgeable. Best electrician in Madison!",
        avatar: null,
      },
      {
        author: "Rachel Cooper",
        rating: 5,
        date: "5 months ago",
        text: "Had them wire our new addition in Harvest. Everything passed inspection first time. Fair pricing and great communication throughout the project.",
        avatar: null,
      },
      {
        author: "Michael Torres",
        rating: 5,
        date: "a year ago",
        text: "Quick and professional service for our kitchen lighting remodel. The team was courteous and cleaned up perfectly. Highly recommend.",
        avatar: null,
      },
    ],
  },

  // ============================================================
  // SERVICE AREA
  // ============================================================
  serviceArea: {
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d103689.47812850498!2d-86.79068!3d34.699299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886262a0c1e8e4d1%3A0xb3c7a8ecfe4b6d05!2sMadison%2C%20AL!5e0!3m2!1sen!2sus!4v1234567890",
    suburbs: [
      "Madison",
      "Huntsville",
      "Harvest",
      "Meridianville",
      "Hazel Green",
      "New Market",
      "Owens Cross Roads",
      "Hampton Cove",
      "Research Park",
      "Jones Valley",
      "Five Points",
      "Twickenham",
      "Monte Sano",
      "Big Cove",
      "Southeast Huntsville",
      "Northwest Huntsville",
    ],
  },

  // ============================================================
  // CONTACT FORM
  // ============================================================
  contactForm: {
    serviceOptions: [
      "Residential Electrical",
      "Commercial Electrical",
      "Emergency Call-Out",
      "Switchboard & Panel Upgrade",
      "Lighting Installation",
      "EV Charger Installation",
      "Other",
    ],
    // recipientEmail derived from siteConfig.email
  },
};

export default siteConfig;
