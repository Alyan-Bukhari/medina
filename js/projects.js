/**
 * Madina Developers — project data
 * Project details supplied for the Madina portfolio.
 * Do not invent additional stats.
 */
(function (global) {
  /* videos-center-v1 */
  function unitPhotos(folder, label) {
    const out = [];
    for (let i = 1; i <= 8; i++) {
      const n = String(i).padStart(2, "0");
      out.push({
        src: "images/units/" + folder + "/photo-" + n + ".jpg",
        alt: label + " interior " + i
      });
    }
    return out;
  }


  function unitTour(folder, label, hotspots) {
    return {
      plan: "images/units/" + folder + "/floorplan.jpg",
      photos: unitPhotos(folder, label),
      hotspots: hotspots
    };
  }

  const HEIGHTS4_TOURS = [
    { id: "studio", name: "Studio", panoee: "https://tour.panoee.net/6aa34a9c09ac3e7ed6a5dc82" },
    { id: "1bed", name: "1 Bed", panoee: "https://tour.panoee.net/6aa3482f09ac3ea980a5dc3b" },
    { id: "2bed", name: "2 Bed", panoee: "https://tour.panoee.net/6aa1b7b809ac3e094ba5abc9" }
  ];


  const PROJECTS = [
    {
      id: "1",
      name: "La Monte Vista",
      location: "Bahria Town, Lahore",
      address: "166-B Commercial, Bahria Town.",
      status: "SOLD OUT",
      filter: "sold",
      image: "images/la-monte-vista/exterior-card.jpeg",
      shot: "Exterior",
      type: "Commercial + Apartments",
      area: "08 Marla",
      floors: "B+G+5",
      completion: "2021",
      timeline: "Jun 2019 – Jan 2021",
      overview:
        "La Monte Vista at 166-B Commercial, Bahria Town Lahore: explore the completed building, its 20 apartments, three commercial halls and project photographs.",
      facts: [
        { label: "Status", value: "SOLD OUT" },

        { label: "Units", value: "20 apartments, 03 commercial halls" },
        { label: "Area", value: "13,600 sq. ft." }
      ],
      gallery: [
        { src: "images/la-monte-vista/exterior.jpeg", alt: "La Monte Vista exterior, Bahria Town Lahore" },
        { src: "images/la-monte-vista/intro.jpeg", alt: "La Monte Vista project intro" },
        { src: "images/la-monte-vista/location.jpeg", alt: "La Monte Vista location" },
        { src: "images/la-monte-vista/1bedpic_2a_2b.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_2a_2b_1.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_2a_2b_2.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_2c_3c.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_2c_3c_1.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_2c_3c_2.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_2c_3c_3.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_5b.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_5b_1.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_5b_2.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_5c.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_5c_1.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/1bedpic_5c_2.jpeg", alt: "La Monte Vista 1-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_2b_3b.jpeg", alt: "La Monte Vista 2-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_2b_3b_1.jpeg", alt: "La Monte Vista 2-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_2b_3b_2.jpeg", alt: "La Monte Vista 2-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_4a.jpeg", alt: "La Monte Vista 2-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_4a_1.jpeg", alt: "La Monte Vista 2-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_4a_2.jpeg", alt: "La Monte Vista 2-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_4c.jpeg", alt: "La Monte Vista 2-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_4c_1.jpeg", alt: "La Monte Vista 2-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_5a.jpeg", alt: "La Monte Vista 2-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_5a_1.jpeg", alt: "La Monte Vista 2-bed apartment" },
        { src: "images/la-monte-vista/2bedpic_5a_2.jpeg", alt: "La Monte Vista 2-bed apartment" }
      ],
      floorPlanImages: [
        { src: "images/la-monte-vista/location.jpeg", alt: "La Monte Vista location map" }
      ],
      videos: [
        {
          src: "images/la-monte-vista/drone.mp4",
          poster: "images/la-monte-vista/drone-poster.jpg",
          title: "La Monte Vista drone",
          note: "Drone view of the site"
        }
      ],
      dossier: {
        copy:
          "Completed in 2021 at 166-B Commercial, Bahria Town, La Monte Vista's apartments and commercial halls are all sold. Browse photos of the finished interiors below.",
        hero: "images/la-monte-vista/exterior.jpeg",
        locImage: "images/la-monte-vista/location.jpeg",
        caption: "La Monte Vista, 166-B Commercial, Bahria Town",
        imageKind: "Photo",
        stats: [
          { label: "Status", value: "Sold Out" },
          { label: "Completed", value: "2021" },
          { label: "Units", value: "20 apartments + 3 halls" }
        ],
        rate: 0,
        months: 18,
        sample: false,
        units: [
          {
            id: "1bed",
            name: "1 Bed",
            area: 0,
            blurb: "Photos of the finished one-bed apartments at La Monte Vista.",
            hero: "images/la-monte-vista/1bedpic_5b.jpeg",
            plan: "images/la-monte-vista/1bedpic_2a_2b.jpeg",
            gallery: [
              { src: "images/la-monte-vista/1bedpic_2a_2b.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_2a_2b_1.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_2a_2b_2.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_2c_3c.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_2c_3c_1.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_2c_3c_2.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_2c_3c_3.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_5b.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_5b_1.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_5b_2.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_5c.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_5c_1.jpeg", alt: "La Monte Vista 1-bed" },
              { src: "images/la-monte-vista/1bedpic_5c_2.jpeg", alt: "La Monte Vista 1-bed" }
            ]
          },
          {
            id: "2bed",
            name: "2 Bed",
            area: 0,
            blurb: "Photos of the finished two-bed apartments at La Monte Vista.",
            hero: "images/la-monte-vista/2bedpic_5a.jpeg",
            plan: "images/la-monte-vista/2bedpic_4a.jpeg",
            gallery: [
              { src: "images/la-monte-vista/2bedpic_2b_3b.jpeg", alt: "La Monte Vista 2-bed" },
              { src: "images/la-monte-vista/2bedpic_2b_3b_1.jpeg", alt: "La Monte Vista 2-bed" },
              { src: "images/la-monte-vista/2bedpic_2b_3b_2.jpeg", alt: "La Monte Vista 2-bed" },
              { src: "images/la-monte-vista/2bedpic_4a.jpeg", alt: "La Monte Vista 2-bed" },
              { src: "images/la-monte-vista/2bedpic_4a_1.jpeg", alt: "La Monte Vista 2-bed" },
              { src: "images/la-monte-vista/2bedpic_4a_2.jpeg", alt: "La Monte Vista 2-bed" },
              { src: "images/la-monte-vista/2bedpic_4c.jpeg", alt: "La Monte Vista 2-bed" },
              { src: "images/la-monte-vista/2bedpic_4c_1.jpeg", alt: "La Monte Vista 2-bed" },
              { src: "images/la-monte-vista/2bedpic_5a.jpeg", alt: "La Monte Vista 2-bed" },
              { src: "images/la-monte-vista/2bedpic_5a_1.jpeg", alt: "La Monte Vista 2-bed" },
              { src: "images/la-monte-vista/2bedpic_5a_2.jpeg", alt: "La Monte Vista 2-bed" }
            ]
          }
        ],
        floors: [],
        amenityShots: [
          { src: "images/la-monte-vista/intro.jpeg", alt: "La Monte Vista intro" },
          { src: "images/la-monte-vista/exterior.jpeg", alt: "La Monte Vista exterior" },
          { src: "images/la-monte-vista/1bedpic_5b.jpeg", alt: "1-bed interior" },
          { src: "images/la-monte-vista/2bedpic_5a.jpeg", alt: "2-bed interior" },
          { src: "images/la-monte-vista/1bedpic_2c_3c.jpeg", alt: "1-bed interior" },
          { src: "images/la-monte-vista/2bedpic_4a.jpeg", alt: "2-bed interior" },
          { src: "images/la-monte-vista/location.jpeg", alt: "Location" }
        ],
        updates: [
          {
            title: "Sold out",
            note: "Completed 2021",
            body: "Every La Monte Vista unit has been sold. Call or WhatsApp us about Madina projects that are still booking."
          }
        ],
        faqs: [
          {
            q: "Can I still book at La Monte Vista?",
            a: "No, every unit is sold. Units are still available at Madina Heights 4, Madina Heights 5 and Madina Mall & Residency."
          },
          {
            q: "Where is it?",
            a: "166-B Commercial, Bahria Town, Lahore."
          },
          {
            q: "How do I contact Madina Developers?",
            a: "WhatsApp or call 0306 0002111, or email madinaheightspvtlimited@gmail.com."
          }
        ],
        mapsQuery: "166-B Commercial Bahria Town Lahore"
      }
    },
    {
      id: "2",
      name: "Madina Heights 1",
      location: "Canal Bank Road",
      address: "Sector D, Main Canal Bank Road.",
      status: "SOLD OUT",
      filter: "sold",
      image: "images/project-2.jpg",
      shot: "Exterior",
      type: "Commercial + Apartments",
      area: "08 Marla",
      floors: "B+G+5",
      completion: "2021",
      timeline: "Feb 2020 – March 2021",
      overview:
        "Madina Heights 1 on Main Canal Bank Road combines 22 apartments with two commercial halls. Explore the building location and completed project details.",
      facts: [
        { label: "Status", value: "SOLD OUT" },

        { label: "Units", value: "22 apartments, 02 commercial halls" },
        { label: "Area", value: "13,000 sq. ft." }
      ],
      gallery: [{ src: "images/project-2.jpg", alt: "Madina Heights 1 on Canal Bank Road" }],
      videos: [
        {
          src: "images/madina-heights-1/drone.mp4",
          poster: "images/madina-heights-1/drone-poster.jpg",
          title: "Madina Heights 1 drone",
          note: "Drone view of the site"
        }
      ]
    },
    {
      id: "3",
      name: "Madina Heights 2",
      location: "Sector C, Bahria Town",
      address: "189 A Side Commercial, Sector-C.",
      status: "SOLD OUT",
      filter: "sold",
      image: "images/madina-heights-2/photo-06.jpeg",
      shot: "Exterior",
      type: "Commercial + Apartments",
      area: "05 Marla",
      floors: "B+C+5",
      completion: "2023",
      timeline: "Jun 2022 – Jun 2023",
      overview:
        "Explore Madina Heights 2 at 189 A Side Commercial, Sector C, Bahria Town. View photographs and details of its 18 apartments and six commercial halls.",
      facts: [
        { label: "Status", value: "SOLD OUT" },

        { label: "Units", value: "18 apartments, 06 commercial halls" },
        { label: "Area", value: "9,000 sq. ft." }
      ],
      gallery: [
        { src: "images/madina-heights-2/photo-06.jpeg", alt: "Madina Heights 2" },
        { src: "images/madina-heights-2/photo-01.jpeg", alt: "Madina Heights 2" },
        { src: "images/madina-heights-2/photo-02.jpeg", alt: "Madina Heights 2" },
        { src: "images/madina-heights-2/photo-03.jpeg", alt: "Madina Heights 2" },
        { src: "images/madina-heights-2/photo-04.jpeg", alt: "Madina Heights 2" },
        { src: "images/madina-heights-2/photo-05.jpeg", alt: "Madina Heights 2" }
      ],
      videos: [
        {
          src: "images/madina-heights-2/drone.mp4",
          poster: "images/madina-heights-2/drone-poster.jpg",
          title: "Madina Heights 2 drone",
          note: "Drone view of the site"
        }
      ]
    },
    {
      id: "4",
      name: "Madina Heights 3",
      location: "Safari Villas",
      address: "42, Umer block Commercial.",
      status: "SOLD OUT",
      filter: "sold",
      image: "images/project-4.jpg",
      shot: "Exterior",
      type: "Commercial + Residential",
      area: "08 Marla",
      floors: "B+G+5",
      completion: "2025",
      timeline: "Aug 2023 – Aug 2025",
      overview:
        "Madina Heights 3 is located at 42 Umer Block Commercial near Safari Villas. Explore this residential and commercial building and its project details.",
      facts: [
        { label: "Status", value: "SOLD OUT" },

        { label: "Units", value: "22 apartments, 02 commercial halls" },
        { label: "Area", value: "13,000 sq. ft." }
      ],
      gallery: [{ src: "images/project-4.jpg", alt: "Madina Heights 3 at Safari Villas" }]
    },
    {
      id: "5",
      name: "Madina Heights 4",
      location: "Safari Villas",
      address: "11,12 Umer block Commercial.",
      status: "80% SOLD OUT",
      filter: "available",
      image: "images/madina-heights-4/elevation/elevation-01.jpg",
      shot: "Exterior",
      type: "Commercial + Residential",
      area: "16 Marla",
      floors: "B+C+5",
      completion: "2026",
      timeline: "Dec 2023 – June 2026",
      virtualTours: HEIGHTS4_TOURS,
      overview:
        "Explore Madina Heights 4 at plots 11–12 Umer Block Commercial: apartment layouts, shops, photographs and virtual tours. Enquire about current availability.",
      facts: [
        { label: "Status", value: "80% SOLD OUT" },

        { label: "Plan", value: "30 months instalments & possession" },
        { label: "Units", value: "54 apartments, 27 shops" },
        { label: "Area", value: "30,000 sq. ft." }
      ],
      gallery: [
        { src: "images/madina-heights-4/elevation/elevation-01.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/elevation/elevation-02.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/elevation/elevation-03.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/elevation/elevation-04.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-01.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-02.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-03.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-04.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-05.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-06.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-07.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-08.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-09.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-10.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-11.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-12.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-13.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-14.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-15.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-16.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-17.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-18.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-19.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-20.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-21.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-22.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-23.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-24.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-25.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-26.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-27.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-28.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-29.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-30.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-31.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-32.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-33.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-34.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-35.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-36.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-37.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-38.jpg", alt: "Madina Heights 4" },
        { src: "images/madina-heights-4/brochure/page-39.jpg", alt: "Madina Heights 4" }
      ],
      floorPlanImages: [
        { src: "images/madina-heights-4/elevation/elevation-01.jpg", alt: "Madina Heights 4 elevation" }
      ]
    },
    {
      id: "6",
      name: "Madina Heights 5",
      location: "Bahria Town, Lahore",
      address: "166B Commercial, Bahria Town.",
      status: "80% SOLD OUT",
      filter: "available",
      image: "images/madina-heights-5/commercial-view.jpeg",
      shot: "Exterior",
      type: "Commercial + Residential",
      area: "16 Marla",
      floors: "B+C+6",
      completion: "2026",
      timeline: "March 2024 – Dec 2026",
      overview:
        "Discover Madina Heights 5 in Bahria Town Lahore, with 84 apartments and 43 shops. View building photographs and contact the team for current booking details.",
      facts: [
        { label: "Status", value: "80% SOLD OUT" },

        { label: "Plan", value: "30 months instalments & possession" },
        { label: "Units", value: "84 apartments, 43 shops" },
        { label: "Area", value: "45,000 sq. ft." }
      ],
      gallery: [
        { src: "images/madina-heights-5/commercial-view.jpeg", alt: "Madina Heights 5" },
        { src: "images/madina-heights-5/floorplan-1.jpg", alt: "Madina Heights 5" }
      ],
      floorPlanImages: [
        { src: "images/madina-heights-5/floorplan-1.jpg", alt: "Madina Heights 5 floor plan" }
      ]
    },
    {
      id: "7",
      name: "Madina Silver Heights",
      location: "Bahria Town, Lahore",
      address: "166B Commercial, Bahria Town.",
      status: "SOLD OUT",
      filter: "sold",
      image: "images/project-7.jpg",
      shot: "Exterior",
      type: "Mixed Use",
      area: "16 Marla",
      floors: "B+G+6",
      completion: "2025",
      timeline: "March 2024 – March 2025",
      overview:
        "Madina Silver Heights is a completed project at 166B Commercial, Bahria Town Lahore. Explore the building, its 35 apartments and project photographs.",
      facts: [
        { label: "Status", value: "SOLD OUT" },

        { label: "Units", value: "35 apartments, 03 commercial halls" },
        { label: "Area", value: "30,000 sq. ft." }
      ],
      gallery: [{ src: "images/project-7.jpg", alt: "Madina Silver Heights in Bahria Town Lahore" }],
      videos: [
        {
          src: "images/madina-silver-heights/drone.mp4",
          poster: "images/madina-silver-heights/drone-poster.jpg",
          title: "Madina Silver Heights drone",
          note: "Drone view of the site"
        }
      ]
    },
    {
      id: "8",
      name: "Madina Homes",
      location: "Mariam Town",
      address: "Mariam Town (Gated Community).",
      status: "SOLD OUT",
      filter: "sold",
      image: "images/madina-homes/page-1.jpg",
      shot: "Exterior",
      type: "Double-story villas",
      area: "3 Marla",
      floors: "G+1",
      completion: "Ongoing",
      timeline: "Dec 2024 – Ongoing",
      overview:
        "Explore Madina Homes in Mariam Town: a collection of 50 three-bedroom villas. View home photographs and contact the team for project and possession details.",
      facts: [
        { label: "Status", value: "SOLD OUT" },

        { label: "Units", value: "50 three-bedroom units, 03 commercial halls" },
        { label: "Type", value: "3-marla double-storey villas" }
      ],
      gallery: [
        { src: "images/madina-homes/page-1.jpg", alt: "Madina Homes" },
        { src: "images/madina-homes/page-2.jpg", alt: "Madina Homes" },
        { src: "images/madina-homes/page-3.jpg", alt: "Madina Homes" },
        { src: "images/madina-homes/page-4.jpg", alt: "Madina Homes" },
        { src: "images/madina-homes/page-5.jpg", alt: "Madina Homes" },
        { src: "images/madina-homes/page-6.jpg", alt: "Madina Homes" },
        { src: "images/madina-homes/page-7.jpg", alt: "Madina Homes" }
      ],
      floorPlanImages: [
        { src: "images/madina-homes/page-2.jpg", alt: "Madina Homes details" },
        { src: "images/madina-homes/page-3.jpg", alt: "Madina Homes details" },
        { src: "images/madina-homes/page-4.jpg", alt: "Madina Homes details" },
        { src: "images/madina-homes/page-5.jpg", alt: "Madina Homes details" },
        { src: "images/madina-homes/page-6.jpg", alt: "Madina Homes details" },
        { src: "images/madina-homes/page-7.jpg", alt: "Madina Homes details" }
      ]
    },
    {
      id: "upcoming",
      name: "Madina Mall & Residency",
      location: "Plot # 30 Orchard, near Gate # 1, Bahria Orchard Northern District, Bahria Orchard, Lahore",
      address: "Plot # 30 Orchard, near Gate # 1, Bahria Orchard Northern District, Bahria Orchard, Lahore",
      status: "LIVE",
      filter: "available",
      image: "images/madina-mall/elevation-card.jpg",
      shot: "Evening elevation",
      portraitHero: true,
      type: "Shops, Offices & Apartments",
      area: null,
      floors: null,
      completion: null,
      timeline: "Now live",
      overview:
        "Explore Madina Mall & Residency in Bahria Orchard, Lahore. See the new elevation, updated floor plans for every level, apartment layouts and amenities, and enquire about payment plans.",
      facts: [
        { label: "Status", value: "Live" },
        { label: "Installment", value: "36 months" },
        { label: "Residences", value: "Studio, 1 bed, 2 bed, 3 bed" }
      ],
      tags: ["Luxury Suites", "Premium Retail", "Apartment layouts"],
      gallery: [
        { src: "images/madina-mall/elevation-dusk.jpg", alt: "Madina Mall & Residency elevation, night view with both entrances" },
        { src: "images/madina-mall/elevation-card.jpg", alt: "Madina Mall & Residency new elevation at dusk" },
        { src: "images/madina-mall/elevation-entrance.jpg", alt: "Madina Mall & Residency main entrance" },
        { src: "images/mmr-retail.jpg", alt: "Premium retail interiors" },
        { src: "images/mmr-foodcourt.jpg", alt: "Food court" },
        { src: "images/mmr-pool.jpg", alt: "Swimming pool" },
        { src: "images/mmr-gym.jpg", alt: "Fitness centre" },
        { src: "images/mmr-spa.jpg", alt: "Sauna and spa" },
        { src: "images/mmr-lounge.jpg", alt: "Roof lounge" },
        { src: "images/mmr-jacuzzi.jpg", alt: "Sky jacuzzi" },
        { src: "images/units/studio/photo-01.jpg", alt: "Studio apartment render" },
        { src: "images/units/1-bed/photo-04.jpg", alt: "One-bed apartment render" },
        { src: "images/units/2-bed/photo-03.jpg", alt: "Two-bed apartment render" }
      ],
      amenityGroups: [
        {
          id: "lifestyle",
          label: "Lifestyle",
          items: [
            "Roof Lounge",
            "Food Court",
            "Sky Jacuzzi",
            "Rooftop BBQ",
            "Cafeteria",
            "Snooker",
            "Paddle Tennis",
            "Shopping Mall",
            "Kids Day Care",
            "Room Service"
          ]
        },
        {
          id: "wellness",
          label: "Wellness",
          items: [
            "Swimming Pool",
            "Gym",
            "Sauna & Spa",
            "Yoga Platform",
            "Prayer Area"
          ]
        },
        {
          id: "convenience",
          label: "Convenience",
          items: [
            "Smart Entry",
            "Grocery Mart",
            "CCTV",
            "E-Monitoring",
            "Valet Parking",
            "Laundry",
            "Pharmacy",
            "Technical Staff",
            "Trash Chute",
            "Garbage Chute",
            "Fire Fighting",
            "Emergency Exit",
            "24/7 Security",
            "Passenger Lifts",
            "Wifi Access",
            "Reception Area",
            "House Keeping"
          ]
        }
      ],
      floorProgram: [
        { name: "Basement", use: "Parking & Services" },
        { name: "Ground Floor", use: "Premium Retail" },
        { name: "1st Floor", use: "Brands & Commercial" },
        { name: "2nd Floor", use: "Fashion & Lifestyle" },
        { name: "Food Court (3rd Floor)", use: "Culinary Hub" },
        { name: "4th, 5th & 6th Floors", use: "Luxury Residences" }
      ],
      paymentPlans: [
        {
          title: "Commercial 1% Payment Plan",
          note: "36 months installment",
          rows: [
            ["Basement", "17.5%", "17.5%", "1%", "4%", "5%"],
            ["Ground Floor, numbered shops", "15%", "15%", "1%", "6%", "4%"],
            ["Ground Floor, A shops", "15%", "15%", "1%", "4.5%", "7%"],
            ["1st Floor, numbered shops", "15%", "15%", "1%", "6%", "4%"],
            ["1st Floor, A shops", "15%", "15%", "1%", "4.5%", "7%"],
            ["2nd Floor", "15%", "15%", "1%", "6%", "4%"]
          ]
        },
        {
          title: "Residential 1% Payment Plan",
          note: "36 months installment",
          rows: [
            ["Apartments 01-20", "15%", "15%", "1%", "4.5%", "7%"],
            ["Apartments 1A-18A", "17.5%", "17.5%", "1%", "4%", "5%"]
          ]
        }
      ],
      paymentNotes: [
        "Shown as percentages · ask our team for rupee amounts.",
        "Apartments 01-20: 15% booking, 15% confirmation, 1% monthly for 36 months, 4.5% half-yearly, 7% on possession. Apartments 1A-18A: 17.5% booking, 17.5% confirmation, 1% monthly, 4% half-yearly, 5% on possession.",
        "Ground and 1st floor shops split by type: numbered shops 15% booking, 6% half-yearly, 4% possession; A shops 15% booking, 4.5% half-yearly, 7% possession. Some ground shops are full payment only.",
        "Basement pricing is on request.",
        "Front-facing units carry a 15% category charge.",
        "Areas are approximate gross figures.",
        "Applicable category charges will be added."
      ],
      floorPlanImages: [
        { src: "images/madina-mall/plan-ground.jpg", alt: "Ground floor plan" },
        { src: "images/madina-mall/plan-first.jpg", alt: "1st floor plan" },
        { src: "images/madina-mall/plan-second.jpg", alt: "2nd floor plan" },
        { src: "images/madina-mall/plan-food-court.jpg", alt: "Food court plan" },
        { src: "images/madina-mall/plan-apartments.jpg", alt: "4th, 5th and 6th floor apartment plan" },
        { src: "images/madina-mall/plan-amenities.jpg", alt: "Amenities floor plan" }
      ],
      videos: [
        {
          src: "images/madina-mall/elevation-hero.mp4",
          srcMobile: "images/madina-mall/elevation-hero-mobile.mp4",
          poster: "images/madina-mall/elevation-hero-poster.jpg",
          title: "Madina Mall & Residency elevation",
          note: "New elevation walkthrough"
        },
        {
          src: "images/madina-mall/videos/drone.mp4",
          poster: "images/madina-mall/videos/drone-poster.jpg",
          title: "Madina Mall & Residency drone",
          note: "Drone view of the site"
        }
      ],
      dossier: {
        copy:
          "Madina Mall & Residency brings shops, offices and apartments into one building, with two double-height entrances, a food court level and a shared amenity deck, at Plot # 30 Orchard, near Gate # 1, Bahria Orchard Northern District, Bahria Orchard, Lahore. Choose a studio, one-, two- or three-bed home on a 36-month plan, with the schedule given in writing when you book.",
        hero: "images/madina-mall/elevation-dusk.jpg",
        locImage: "images/madina-mall/elevation-entrance.jpg",
        caption: "The new Madina Mall & Residency elevation",
        floorsNav: "Floor plans",
        floorsTitle: "Every floor, level by level.",
        homesNote: "Interior renders for each layout. Apartments are on the 4th, 5th and 6th floors.",
        imageKind: "Render",
        stats: [
          { label: "Installment", value: "36 months" },
          { label: "Unit types", value: "Studio / 1 Bed / 2 Bed / 3 Bed" },
          { label: "Status", value: "Now booking" }
        ],
        rate: null,
        months: 36,
        units: [
          {
            id: "studio",
            name: "Studio",
            area: "305-380",
            blurb: "Studios run 305 to 380 sq. ft. at Rs 15,500 per sq. ft. An open layout with a modern kitchenette, one bathroom, a living area and built-in storage. Nine studios per apartment floor.",
            hero: "images/units/studio/photo-01.jpg",
            plan: "images/units/studio/floorplan.jpg",
            gallery: unitPhotos("studio", "Studio apartment"),
            tour: unitTour("studio", "Studio", [
              { id: "living", label: "Living", top: "58%", left: "38%", start: 0 },
              { id: "kitchen", label: "Kitchen", top: "34%", left: "46%", start: 1 },
              { id: "bath", label: "Bathroom", top: "52%", left: "18%", start: 4 }
            ])
          },
          {
            id: "1bed",
            name: "1 Bed",
            area: "485-590",
            blurb: "One-bed apartments run 485 to 590 sq. ft. at Rs 15,500 to 17,825 per sq. ft. A separate bedroom with an open-plan living and kitchen area. Our most popular layout, with 25 per apartment floor.",
            hero: "images/units/1-bed/photo-04.jpg",
            plan: "images/units/1-bed/floorplan.jpg",
            gallery: unitPhotos("1-bed", "One-bed apartment"),
            tour: unitTour("1-bed", "1 Bed", [
              { id: "living", label: "Living", top: "48%", left: "58%", start: 0 },
              { id: "kitchen", label: "Kitchen", top: "36%", left: "28%", start: 2 },
              { id: "bedroom", label: "Bedroom", top: "62%", left: "72%", start: 4 },
              { id: "bath", label: "Bathroom", top: "30%", left: "72%", start: 6 }
            ])
          },
          {
            id: "2bed",
            name: "2 Bed",
            area: "950-1,100",
            blurb: "Two-bed apartments run 950 to 1,100 sq. ft. at Rs 17,825 per sq. ft. Two bedrooms, a family lounge and a terrace, sized for families in Bahria Orchard. Three per apartment floor.",
            hero: "images/units/2-bed/photo-03.jpg",
            plan: "images/units/2-bed/floorplan.jpg",
            gallery: unitPhotos("2-bed", "Two-bed apartment"),
            tour: unitTour("2-bed", "2 Bed", [
              { id: "living", label: "Living", top: "52%", left: "42%", start: 0 },
              { id: "kitchen", label: "Kitchen", top: "34%", left: "68%", start: 1 },
              { id: "bed-1", label: "Bedroom 1", top: "68%", left: "22%", start: 3 },
              { id: "bed-2", label: "Bedroom 2", top: "68%", left: "78%", start: 5 },
              { id: "bath", label: "Bathroom", top: "28%", left: "22%", start: 7 }
            ])
          }
        ],
        floors: [
          {
            id: "ground",
            name: "Ground",
            desc: "The main retail level. Two double-height entrance lobbies lead to a central seating area, escalators and lifts, with larger shops along the front.",
            units: "34 shops",
            sizes: "250-1,046 sq ft",
            rate: "Rs 55,000-63,250 per sq ft",
            use: "Premium retail",
            image: "images/madina-mall/plan-ground.jpg"
          },
          {
            id: "first",
            name: "1st Floor",
            desc: "Brand outlets and commercial units around the atrium, overlooking the entrance lobbies below.",
            units: "46 shops",
            sizes: "215-745 sq ft",
            rate: "Rs 34,000-39,100 per sq ft",
            use: "Brands & commercial",
            image: "images/madina-mall/plan-first.jpg"
          },
          {
            id: "second",
            name: "2nd Floor",
            desc: "Fashion and lifestyle shops around the same atrium, at a lower rate than the floors below.",
            units: "46 shops",
            sizes: "170-400 sq ft",
            rate: "Rs 28,000-32,200 per sq ft",
            use: "Fashion & lifestyle",
            image: "images/madina-mall/plan-second.jpg"
          },
          {
            id: "food-court",
            name: "Food Court",
            desc: "Fourteen food outlets around shared indoor seating, with an outdoor seating terrace along the front.",
            units: "14 outlets",
            sizes: "321-573 sq ft",
            rate: null,
            use: "Food & dining",
            image: "images/madina-mall/plan-food-court.jpg"
          },
          {
            id: "apartments",
            name: "4th-6th Floors",
            desc: "One apartment layout repeated on the 4th, 5th and 6th floors: 9 studios, 25 one-beds, 3 two-beds and 1 three-bed on each.",
            units: "38 per floor",
            sizes: "305-1,175 sq ft",
            rate: null,
            use: "Apartments",
            image: "images/madina-mall/plan-apartments.jpg"
          },
          {
            id: "amenities",
            name: "Amenities",
            desc: "The amenity level: swimming pool with jacuzzi, paddle court, gym and snooker area.",
            units: "Deck",
            sizes: "Pool · paddle · gym",
            rate: null,
            use: "Residents’ amenities",
            image: "images/madina-mall/plan-amenities.jpg"
          }
        ],
        amenityShots: [
          { src: "images/mmr-pool.jpg", alt: "Swimming pool" },
          { src: "images/mmr-gym.jpg", alt: "Fitness centre" },
          { src: "images/mmr-spa.jpg", alt: "Sauna and spa" },
          { src: "images/mmr-lounge.jpg", alt: "Roof lounge" },
          { src: "images/mmr-jacuzzi.jpg", alt: "Sky jacuzzi" },
          { src: "images/mmr-foodcourt.jpg", alt: "Food court" },
          { src: "images/mmr-retail.jpg", alt: "Premium retail" },
          { src: "images/mmr-paddle.jpg", alt: "Paddle tennis" }
        ],
        updates: [
          {
            title: "New elevation and floor plans",
            note: "December 2026",
            body: "The building's new elevation is out, along with updated plans for the retail floors, food court, apartment floors and amenity level."
          },
          {
            title: "Now live",
            note: "Booking open",
            body: "Bookings are open at Madina Mall & Residency. WhatsApp us for the latest schedule, available units and a site visit."
          }
        ],
        faqs: [
          {
            q: "What is the payment plan duration?",
            a: "36 months. Apartments 01-20: 15% booking, 15% confirmation, 1% monthly for 36 months, 4.5% half-yearly, 7% on possession. Apartments 1A-18A: 17.5% booking, 17.5% confirmation, 1% monthly, 4% half-yearly, 5% on possession. Shops: ground and 1st floor split by shop type, 2nd floor 15% booking, 15% confirmation, 1% monthly, 6% half-yearly, 4% possession. Some ground shops are full payment only."
          },
          {
            q: "Which apartment types are available?",
            a: "Studios 305 to 380 sq. ft., one-beds 485 to 590 sq. ft., two-beds 950 to 1,100 sq. ft. and three-beds 1,175 sq. ft. Layouts and interior images are shown here for the studio, one-bed and two-bed; three-bed drawings are provided at booking."
          },
          {
            q: "Which floors are the shops and apartments on?",
            a: "Shops are on the ground, 1st and 2nd floors, with the food court above them. Apartments are on the 4th, 5th and 6th floors, 38 on each. The basement is for parking and services."
          },
          {
            q: "Is the payment schedule linked to rates?",
            a: "No. Payments follow construction progress and the schedule is given in writing at booking. Front-facing units carry a 15% category charge, and areas are approximate gross figures."
          },
          {
            q: "How do I book?",
            a: "WhatsApp 0306 0002111 or call the same number. Madina will send availability and the written schedule."
          }
        ],
        mapsQuery: "Plot # 30 Orchard, near Gate # 1, Bahria Orchard Northern District, Bahria Orchard, Lahore"
      }
    }
  ];

  function getProject(id) {
    const key = String(id == null ? "" : id);
    return PROJECTS.find((p) => p.id === key) || null;
  }

  function projectHref(id) {
    const slugs = {1:'la-monte-vista',2:'madina-heights-1',3:'madina-heights-2',4:'madina-heights-3',5:'madina-heights-4',6:'madina-heights-5',7:'madina-silver-heights',8:'madina-homes'};
    if (String(id) === 'upcoming') return 'https://www.madinamallandresidency.com/';
    const origin = ['2','3','4','5','6','7'].includes(String(id)) ? 'https://www.madinaheights.com' : 'https://www.madinadevelopers.com.pk';
    return slugs[id] ? origin + '/projects/' + slugs[id] + '/' : origin + '/projects/';
  }

  function whatsappHref(message) {
    const text =
      message || "Hi, I'm interested in a Madina Developers project in Lahore.";
    return "https://wa.me/923060002111?text=" + encodeURIComponent(text);
  }

  global.RT = global.RT || {};
  global.RT.PROJECTS = PROJECTS;
  global.RT.HEIGHTS4_TOURS = HEIGHTS4_TOURS;
  global.RT.getProject = getProject;
  global.RT.projectHref = projectHref;
  global.RT.whatsappHref = whatsappHref;
})(window);
