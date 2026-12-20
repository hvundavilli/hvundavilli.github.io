/* =====================================================================
   content.js 
   =====================================================================
   PHOTOS live in subfolders:
     images/home/      homepage art (optional word-cloud image)
     images/team/      PI portrait + student headshots
     images/research/  one photo per project
     images/join/      photos for the Lab Life gallery
   ===================================================================== */

window.SITE = {

  /* ---------------- SITE IDENTITY (header, footer, tab) ------------- */
  meta: {
    siteName: "The CoastalTIDES Lab",          // used for browser tabs and the footer
    // the big line inside the header band on the HOME page:
    headerTitle: "Welcome to the CoastalTIDES Lab at Coastal Carolina University",
    // ...and on every other page (no "Welcome to" repeated everywhere):
    innerHeaderTitle: "The CoastalTIDES Lab",
    // height of that header band, in pixels — raise or lower this number
    headerHeight: 320,
    siteSub: "Coastal Oceanography || Coastal Carolina University",
    footerName: "The CoastalTIDES Lab · Department of Marine Science, Coastal Carolina University",
    email: "vvundavil@coastal.edu",
    scholar: "http://scholar.google.com/citations?user=FMsnJtsAAAAJ&hl=en&oi=ao",

    // THE MENU. Order here = order on the site. The menu is built from
    // this list, so adding a tab later = one line here + a copy of any
    // .html file with data-page changed to match.
   
     
     nav: [
      { page: "home",          label: "Home",          href: "index.html" },
      { page: "research",      label: "Research",      href: "research.html" },
      { page: "life",          label: "Lab Life",      href: "life.html" },
      { page: "team",          label: "Team",  href: "team.html" },
      { page: "collaborators", label: "Collaborations", href: "collaborators.html" },
      { page: "publications",  label: "Publications",  href: "publications.html" },
      { page: "outreach",      label: "News",          href: "outreach.html" },
      { page: "join",          label: "Join Us",       href: "join.html" }
    ]
  },

        
  /* ---------------- HOME PAGE ---------------------------------------
     Just the welcome and the word cloud.
     The acronym below is rendered as: Transport, Inundation, and
     Dynamics in Emerging Shorelines — with the T, I, D, E, S underlined.
     ------------------------------------------------------------------ */
  home: {
    welcomeSmall: "Welcome to",
    welcomeBig: "CoastalTIDES",

    // each entry underlines its first letter; "plain" parts are joined as-is
    acronym: [
      { word: "Transport" },
      { plain: ", " },
      { word: "Inundation" },
      { plain: ", and " },
      { word: "Dynamics" },
      { plain: " in " },
      { word: "Emerging" },
      { plain: " " },
      { word: "Shorelines" }
    ],

    intro: "The CoastalTIDES Lab studies how water and sediment move through the coastal zone, and how deltas, marshes, and estuaries are built, held together, or worn away. Our research interests include coastal oceanography, particularly using numerical and field experiments, the interaction of flows with vegetation, mixing processes, biophysical interactions, and geophysical fluid dynamics.",
    cloudLead: "Our research, in a word cloud",

    wordcloud: {
      // Prefer your own image? Upload it to images/home/ and set:
      //   image: "images/home/wordcloud.png"
      image: null,
      caption: "",
      // weight 1–5 sets the size. Add or remove terms freely.
      terms: [
        // --- core themes (biggest) ---
        { t: "sediment transport", w: 5 },
        { t: "river deltas", w: 5 },
        { t: "morphodynamics", w: 5 },
        { t: "river plumes", w: 5 },
        // --- major topics ---
        { t: "Delft3D", w: 4 },
        { t: "estuaries", w: 4 },
        { t: "floodplain connectivity", w: 4 },
        { t: "numerical modeling", w: 4 },
        { t: "mangroves", w: 4 },
        { t: "remote sensing", w: 4 },
        { t: "water quality", w: 4 },
        { t: "salt marshes", w: 4 },
        { t: "buoyant plumes", w: 4 },
        { t: "coastal engineering", w: 4 },
        { t: "living shorelines", w: 3 },
        { t: "Nature-based Solutions", w: 3 },
        { t: "breakwaters", w: 2 },
        //{ t: "revetments", w: 2 },
        //{ t: "scour", w: 2 },
        { t: "dredging", w: 2 },
        { t: "coastal protection", w: 3 },
        { t: "shoreline stabilization", w: 2 },
        { t: "sediment management", w: 2 },
        // --- processes ---
        { t: "estuarine circulation", w: 3 },
        { t: "backwater dynamics", w: 3 },
        { t: "saltwater intrusion", w: 3 },
        { t: "salt wedge", w: 3 },
        { t: "stratification", w: 3 },
        { t: "buoyancy-driven flow", w: 3 },
        { t: "plume fronts", w: 3 },
        { t: "tidal asymmetry", w: 3 },
        { t: "wave–current interaction", w: 3 },
        { t: "storm surge", w: 3 },
        { t: "coastal flooding", w: 3 },
        { t: "coastal erosion", w: 3 },
        { t: "sea-level rise", w: 3 },
        { t: "channel avulsion", w: 3 },
        { t: "delta lobes", w: 3 },
        { t: "marsh accretion", w: 3 },
        { t: "vegetation drag", w: 3 },
        { t: "suspended sediment", w: 3 },
        { t: "cohesive sediment", w: 3 },
        { t: "tides", w: 3 },
        { t: "hydrodynamics", w: 3 },
        { t: "field observations", w: 3 },
        // --- tools and data ---
        { t: "ADCP", w: 2 },
        { t: "CTD profiling", w: 2 },
        { t: "tide gauges", w: 2 },
        { t: "moorings", w: 2 },
        { t: "ROMS", w: 2 },
        { t: "Sentinel-2", w: 2 },
        { t: "Landsat", w: 2 },
        { t: "SAR imagery", w: 2 },
        { t: "satellite imagery", w: 2 },
        { t: "bathymetry", w: 2 },
        { t: "MATLAB", w: 2 },
        { t: "Python", w: 2 },
        { t: "high-performance computing", w: 2 },
        { t: "model calibration", w: 2 },
        // --- settings and applications ---
        { t: "tidal flats", w: 2 },
        { t: "tidal inlets", w: 2 },
        { t: "mangrove forests", w: 2 },
        { t: "flocculation", w: 2 },
        { t: "bed shear stress", w: 2 },
        { t: "sediment flux", w: 2 },
        { t: "sediment budgets", w: 2 },
        { t: "grain size", w: 2 },
        { t: "deposition", w: 2 },
        { t: "shoreline change", w: 2 },
        { t: "turbidity", w: 2 },
        { t: "mixing", w: 2 },
        { t: "turbulence", w: 2 },
        { t: "hydrology", w: 2 },
        { t: "Nature-based Solutions", w: 2 },
        { t: "coastal resilience", w: 3 },
        { t: "restoration", w: 2 },
        { t: "wetlands", w: 2 },
        { t: "tropical cyclones", w: 2 },
        { t: "Wax Lake Delta", w: 2 },
        { t: "Winyah Bay", w: 2 },
        { t: "Port Royal Sound", w: 2 }
      ]
    }
  },

  /* ---------------- RESEARCH ----------------------------------------
     Each project shows as: photo, then TITLE, then the funding line,
     then the text. Photo: upload to images/research/ and set
     image: "images/research/filename.jpg". Leave null for a placeholder.
     ------------------------------------------------------------------ */
  research: {
    intro: "At the CoastalTIDES Lab, our work sits where physical oceanography, hydrology, and geomorphology meet. We study how water and sediment move through coastal systems and how those movements build, sustain, or erode the landscapes that protect communities and support ecosystems. Our research combines process-based numerical modeling, field observations, and remote sensing to uncover the processes driving coastal change.",

    currentTitle: "Current projects",
    current: [
            
      {
        image: "images/research/waties.png",
        funding: "Funding agency: Horry County Higher Education Commission",
        title: "WATER: WAties Technology, Education, and Research",
        text: "Building an integrated coastal observing system at Waties Island using LiDAR, acoustic mapping, environmental sensors, and numerical modeling to understand circulation, flooding, sediment transport, and ecosystem change while creating a living laboratory for students and community engagement."
      },
            
      //{
       // image: null,   // images/research/backwater.jpg
       // funding: "U.S. Army Corps of Engineers",
       // title: "River–floodplain connectivity in the backwater reach",
       // text: "Idealized numerical experiments on how floodplain vegetation configuration influences flow exchange and channel dynamics where the river first feels the sea."
      //},
     // {
       // image: null,   // images/research/thin-layer.jpg
       // funding: "",   // <-- add the funder here
       // title: "Thin-layer sediment placement on salt marshes",
        //text: "Can adding a thin layer of sediment help an existing salt marsh keep pace with sea-level rise and improve endangered species habitat? We test this with idealized morphodynamic modeling."
      //},
      {
        image: "images/research/winyah_bay.jpg",
        funding: "Funding agency: Burroughs and Chapin Center for Marine and Wetland Studies (BCCMWS)",   // <-- add the funder here
        title: "The freshwater-to-saltwater transition in Winyah Bay",
        text: "An interdisciplinary exploratory project (co-PI, 2025) on the structure of the fresh–salt transition in Winyah Bay, South Carolina."
      },
      
       {
        image: "images/research/Parris_island.png",
        funding: "Funding agency: South Carolina Department of Natural Resources",
        title: "Optimizing living shoreline designs",
        text: "Using high-resolution bathymetric and topographic surveys coupled with Delft3D, we investigate how different structure configurations modify waves, currents, and sediment transport across the nearshore, with the aim of identifying designs that enhance sediment retention while minimizing unintended impacts on adjacent shorelines."
        }, 
      
      {
        image: "images/research/test_delta.png",
        funding: "Funding agency: U.S. Army Engineer Research and Development Center (ERDC)",
        title: "Floodplain activation and delta building",
        text: "What happens to a growing delta when its river is reconnected or cut off from its floodplain? Using morphodynamic simulations inspired by the Wax Lake Delta, we track sediment delivery from distinct sources (such as floodplain, riverbed,  etc) under river and tidal forcing."
      }
   
          
      //{
        //image: null,   // images/research/salt-intrusion.jpg
        //funding: "",   // <-- add the funder here
        //title: "Grain size and saltwater intrusion",
        //text: "How the size of the sediment on the bed changes where salt penetrates a river-dominated delta, and what that means for deposition patterns."
      //}
    ],

    pastTitle: "Completed Projects",
    past: [
      //{
        //image: null,   // images/research/winyah-bay.jpg
        //funding: "U.S. Army ERDC · LSU, 2023–2025",
        //title: "Engineering practices for ecosystem design (DEEDS)",
        //text: "Developed a Collaborative Ecosystem Design tool to inform the U.S. Army on enhancing coastal resiliency through Nature and Nature-based Solutions."
      //},
      {
        image: "images/research/Buoyant_river_plumes.png",
        scale: 0.98,
        funding: "Funding agency: American Chemical Society & University of Waikato",
        title: "Buoyant river plumes and mangrove vegetation",
        text: "Three-dimensional Delft3D modeling to investigate the interaction of buoyant river plumes with mangrove forests and consequences for sediment transport, deposition, and erosion in tidal environments"
      },
      {
        image: "images/research/Lake_tarawera.png",
        funding: "Funding agency: Bay of Plenty Regional Council, New Zealand",
        title: "Mixing in a deep temperate lake",
        text: "Idealized three-dimensional numerical simulations of Lake Tarawera, New Zealand, were used to investigate basin-scale circulation, mixing, and transport processes, with a focus on the influence of Coriolis forcing on water quality."
      }
    ]
  },

  /* ---------------- COLLABORATORS -----------------------------------
     The map is drawn automatically. Each site below becomes a marker —
     lat/lon are decimal degrees (negative = south / west). "side" puts
     the label to the left ("l") or right ("r") of the dot.
     ------------------------------------------------------------------ */
  collaborators: {
    title: "Collaborations (Past and Present)",
    intro: "The CoastalTIDES Lab has been shaped by a research journey across four continents — from the wave basin in Madras, to the mangrove estuaries of Aotearoa New Zealand, with collaborations across Europe and the Baltic region along the way, before reaching the deltas of the U.S. Gulf and South Atlantic coasts.",
    sites: [
      { name: "Conway, South Carolina", lat: 33.84, lon: -79.05, side: "r" },
      { name: "Baton Rouge, Louisiana", lat: 30.45, lon: -91.19, side: "l" },
      //{ name: "Hannover, Germany", lat: 51.16, lon: 10.45, side: "l" },
      { name: "Tallinn, Estonia", lat: 59.44, lon: 24.75, side: "r" },
      { name: "Delhi, India", lat: 28.61, lon: 77.21, side: "l" },
      { name: "Hyderabad, India", lat: 17.38, lon: 78.49, side: "l" },
      { name: "Madras, India", lat: 13.08, lon: 80.27, side: "r" },
      { name: "Hamilton, New Zealand", lat: -37.79, lon: 175.28, side: "l" }
    ],
    groups: [
      {
        place: "United States",
        items: [
          "Burroughs and Chapin Center for Marine and Wetland Studies",
          "Louisiana State University: Civil & Environmental Engineering and Department of Oceanography & Coastal Sciences",
          "U.S. Army Engineer Research and Development Center (ERDC)",
          "South Carolina Department of Natural Resources"
        ]
      },
      {
        place: "New Zealand",
        items: [
          "University of Waikato — coastal and estuarine physical processes",
          "National Institute of Water and Atmospheric Research (NIWA)",
          "Bay of Plenty Regional Council"
        ]
      },
      {
        place: "India",
        items: [
          "Indian Institute of Technology, Madras",
          "Ministry of Earth Sciences, India"
        ]
      },
      {
        place: "The Baltic",
        items: [
          "Tallinn University of Technology, Estonia"
        ]
      }
    ]
  },

  /* ---------------- TEAM ---------------------------------------------
     Everyone uses the same row: details left, photo right, same size.
     Photos live in images/team/ — set the photo: field to the exact
     filename, including .jpg vs .jpeg and lowercase.
     ------------------------------------------------------------------ */
  team: {
    labels: {
      education: "Education",
      //education: "", 
      topic: "Research Topic",
      after: "Position post-CoastalTIDES Lab"
    },

    piTitle: "Principal Investigator",
    pi: {
      photo: "images/team/hemanth_vundavilli.jpg",
      name: "Hemanth Vundavilli, Ph.D.",
      role: "Assistant Professor of Coastal Oceanography and System Science",
      dept: "Department of Marine Science, Coastal Carolina University",
      //education: "Ph.D. Earth Sciences, University of Waikato, New Zealand (2023)<br>B.Tech + M.Tech Naval Architecture and Ocean Engineering, IIT Madras (2016)",
      education: "• Ph.D. Earth Sciences, University of Waikato, New Zealand (2023)<br>• B.Tech + M.Tech Naval Architecture and Ocean Engineering, IIT Madras (2016)",
      //topic: "Coastal morphodynamics, river deltas, sediment transport, Delft3D modeling",
      links: [
        { label: "Google Scholar", href: "http://scholar.google.com/citations?user=FMsnJtsAAAAJ&hl=en&oi=ao" },
        { label: "vvundavil@coastal.edu", href: "mailto:vvundavil@coastal.edu" }
      ]
    },

    currentTitle: "Current Students",
    current: [
      {
        photo: "images/team/abigail_belcher.png",
        name: "Abigail Belcher",
        role: "Ph.D. student | Summer 2026 - current",
        education: "• B.S. Elmira College, New York (2026)",
        topic: "Living shorelines as nature-based solutions: Performance, Transferability, and Resilience under extreme weather events"
       }, 
      {
        photo: "images/team/jonathon-riley.jpeg",
        name: "Jonathon A. Riley",
        role: "Undergraduate researcher | Spring 2026 - current",
        education: "B.S. Marine Science, Coastal Carolina University (current)",
        topic: "The Influence of External Forcing in a Shallow Carolina Lake System"
      },     
       {
        photo: "images/team/luke-dykema.jpeg",
        name: "Luke Dykema",
        role: "Undergraduate researcher | Spring 2026 - current",
        education: "B.S. Marine Science, Coastal Carolina University (current)",
        topic: "Eco-Hydro-Morphodynamic Interactions within an Estuarine System"
      }
    ],

    pastTitle: "Past Students",
    past: [
      {
        photo: "images/team/nicole-elder.jpeg",
        name: "Nicole E. Elder",
        role: "Undergraduate researcher | Spring and Summer 2026",
        education: "B.S. Marine Science, Coastal Carolina University (2026)",
        topic: "Water Quality analysis within Waties Island, SC",
        after: "BCCMWS (CCU)" 
      },
      {
        photo: "images/team/isabella-hicks.jpeg",
        name: "Cameron A. Marshall",
        role: "Undergraduate researcher | Spring 2026",
        education: "B.S. Marine Science, Coastal Carolina University (current)",
        topic: "Addressing the chronic silting issue in the Belle-Isle Marina",
        after: "Research at Geosystem Lab (CCU)" 
      },
      {
        photo: "images/team/isabella-hicks.jpeg",
        name: "Isabella Hicks",
        role: "Undergraduate researcher | Fall 2025",
        education: "B.S. Marine Science, Coastal Carolina University (current)",
        topic: "Coastal delta dynamics and numerical modeling",
        after: "Current student (CCU)"
      },
      {
        photo: "images/team/frank-bussott.jpeg",
        name: "Frank Bussott",
        role: "Undergraduate researcher | Summer 2024 (LSU)",
        education: "",
        topic: 'Gulf Scholars program (Co-supervised in <a href="https://matthewhiatt.wixsite.com/coastalhydrolsu">Hiatt Lab</a>)',
        after: "Associate Professional at Team Royal"
      },
      {
        photo: "images/team/tyria-zanders.jpeg",
        name: "Tyria M. Zanders",
        role: "Undergraduate researcher | Summer 2023 (LSU)",
        education: "",
        topic: 'USGS CAST program (Co-supervised in <a href="https://matthewhiatt.wixsite.com/coastalhydrolsu">Hiatt Lab</a>)',
        after: "Ph.D. at North Carolina State University (NCSU)"
      }
    ]
  },

      publications: {
    accessNote: "If you can't access one of these articles, please email me at <a href='mailto:vvundavil@coastal.edu'>vvundavil@coastal.edu</a> and I'll send you a copy.",
    key: "<sup>†</sup> undergraduate mentee &nbsp;·&nbsp; <sup>‡</sup> graduate mentee &nbsp;·&nbsp; <sup>★</sup> CERF Pritchard Award paper",

    underReview: [
      {
        authors: "<strong>Vundavilli, H.</strong>, Hiatt, M.R., Willson, C.S.",
        title: "Tidal incision reorganizes channel-floodplain exchange along a delta feeder channel",
        status: "Under review"
      },
      {
        authors: "<strong>Vundavilli, H.</strong>, Zanders, T.M.<sup>†</sup>, Hiatt, M.R., Willson, C.S.",
        title: "Floodplain connectivity reshapes sediment pathways to river deltas",
        status: "Under review"
      },
      {
        authors: "<strong>Vundavilli, H.</strong>, Pietrafesa, L.J., Belcher, A.<sup>‡</sup>, George, J., Christiansen, C.",
        title: "Contrasting controls on water levels and channel transport in a shelf-coupled sound",
        status: "Under review"
      },
      {
        authors: "Thomas, J., <strong>Vundavilli, H.</strong>, van Proosdij, D., Ellis, K., George, J., Provan, M.",
        title: "Sand-engine-driven sediment pathways and morphodynamic evolution at Shippagan, Canada: Implications for coastal Nature-based Solutions",
        status: "Under review"
      },
      {
        authors: "Islam, M.M., <strong>Vundavilli, H.</strong>, Hiatt, M.R. (2025)",
        title: "Assessing the impact of vegetation on water transport times in a prograding river delta",
        status: "Preprint, EarthArXiv"
      }
    ],

    published: [
      {
        authors: "<strong>Vundavilli, H.</strong>, Prentice, M., Özkundakci, D. (in press)",
        title: "Effects of Earth's rotation on circulation in an idealised model of a deep, intermediate-sized lake (Lake Tarawera, New Zealand)",
        venue: "<em>New Zealand Journal of Marine and Freshwater Research</em>."
      },
      {
        authors: "<strong>Vundavilli, H.</strong>, Mullarney, J.C., MacDonald, I.T. (2024)",
        title: "The coalescence of two mangrove-lined river plumes and consequences for sediment transport and deposition in a coastal environment",
        venue: "<em>Continental Shelf Research</em>, 279, 105280.",
        doiURL: "https://doi.org/10.1016/j.csr.2024.105280",
        doiText: "doi:10.1016/j.csr.2024.105280"
      },
      {
        authors: "<sup>★</sup><strong>Vundavilli, H.</strong>, Mullarney, J.C., MacDonald, I.T. (2024)",
        title: "The influence of river plume discharge and winds on sediment transport into a coastal mangrove environment",
        venue: "<em>Estuaries and Coasts</em>, 47(5), 1236-1254.",
        doiURL: "https://doi.org/10.1007/s12237-024-01367-2",
        doiText: "doi:10.1007/s12237-024-01367-2"
      },
      {
        authors: "<strong>Vundavilli, H.</strong>, Mullarney, J.C., MacDonald, I.T., Bryan, K.R. (2021)",
        title: "The interaction of buoyant coastal river plumes with mangrove vegetation and consequences for sediment deposition and erosion in a tidal environment",
        venue: "<em>Continental Shelf Research</em>, 222, 104417.",
        doiURL: "https://doi.org/10.1016/j.csr.2021.104417",
        doiText: "doi:10.1016/j.csr.2021.104417"
      }
    ]
  },

  // ================= TEACHING TAB: HIDDEN =========================
  // The Teaching page is switched off (not in the menu; teaching.html
  // redirects to the homepage). To bring it back, ask and it takes a
  // moment to re-enable.

  /* ---------------- OUTREACH & UPDATES -------------------------------
     Newest first. Each item shows as:  Date | Title
     Add a new item by copying one { } block.
     ------------------------------------------------------------------ */
    outreach: [
    {
      date: "December 2026",
      icon: "paper",
      title: "New Paper Accepted",
      text: "CoastalTIDES Lab's study on how Earth's rotation shapes circulation in Lake Tarawera, New Zealand, has been accepted in the <em>New Zealand Journal of Marine and Freshwater Research</em>."
    },
    {
      date: "Dec 2026",
      icon: "grant",
      title: "New Grant Alert",
      text: "CoastalTIDES Lab awarded the Burroughs & Chapin Center grant to investigate tidal-creek development and sediment delivery to relict rice-field marshes near Winyah Bay, South Carolina."
    },
    {
      date: "October 2026",
      icon: "outreach",
      title: "Gupta College of Science and Engineering STEM Day",
      text: "The CoastalTIDES Lab engaged 120 students in the GCOSE Stem Day through hands-on demonstrations exploring sediment transport, coastal change, and Nature-based Solutions."
    },
    {
      // TODO: add the two project titles here
      date: "July 2026",
      icon: "grant",
      title: "New Grant(s) Alert",
      text: "CoastalTIDES Lab secured two Horry County Higher Education Commission (HCHEC) grants: (1) Expanding Interdisciplinary Baselines at Waties Island and Smart Reef (PI); and (2) Negatively Buoyant Plastics in Estuarine Environments (Co-PI)."
    },
    {
      date: "June 2026",
      icon: "outreach",
      title: "CCU and Colby College Coastal Field Workshop, Maine",
      text: "Dr. Vundavilli co-instructed the CCU and Colby College coastal field workshop in Maine, in partnership with NxMAR, delivering lectures on coastal engineering and nature-based management of coastal hazards and co-leading ADCP current-profiling instruction. He also mentored South Carolina and Maine students in comparing drivers of coastal change between the two coasts and in designing field deployments, and gave an invited seminar at Colby College, <em>Nature as a solution? Processes, Connectivity, and Resilience</em>."
    },
    {
      date: "March 2026",
      icon: "outreach",
      title: "Teal and Tech",
      text: "CoastalTIDES Lab participated in Coastal Carolina University's Teal and Tech recruiting day, engaging 400–500 eighth-grade students in hands-on stream-table experiments exploring sediment transport, river processes, and coastal change."
    },
    {
      date: "December 2025",
      icon: "grant",
      title: "New Grant Alert",
      text: "CoastalTIDES Lab awarded funding, with Dr. Vundavilli serving as Co-PI, for an interdisciplinary study of the freshwater-to-saltwater transition in Winyah Bay, South Carolina."
    },
    {
      date: "August 2025",
      icon: "outreach",
      title: "Gupta College of Science and Engineering STEM Day",
      text: "Demonstrated coastal erosion with a stream table for school students from across Georgetown–Horry County, South Carolina."
    },
    {
      date: "July 2025",
      icon: "award",
      title: "Pritchard Award, Coastal & Estuarine Research Federation (CERF)",
      text: 'Dr. Vundavilli receives the CERF <a href="https://www.cerf.science/2025-achievement-award-recipients" target="_blank" rel="noopener noreferrer">Pritchard Award</a>, recognizing the best physical oceanography paper published in <em>Estuaries and Coasts</em> between CERF conferences.'
    }
  ],

  /* ---------------- JOIN US ------------------------------------------ */
  join: {
    intro: "The CoastalTIDES Lab provides opportunities for students to investigate coastal processes through numerical modeling, field observations, and analysis of environmental datasets. We welcome students interested in developing research skills while contributing to ongoing coastal science projects.",
    prospective: [
      {
        metaTop: "Graduate",
        metaSub: "M.S. / Ph.D.",
        text: "I recruit students interested in coastal physical oceanography, coastal engineering, delta and estuary dynamics, sediment transport, and Nature-based Solutions (NbS). Backgrounds in oceanography, engineering, environmental science, physics, or math are preferred. Email me a CV, a short statement of research interests, and unofficial transcripts."
      },
      {
        metaTop: "Undergrad",
        metaSub: "Research",
        text: "Undergraduates in the lab learn numerical modeling, MATLAB/Python data analysis, and fieldwork, with chances to present at conferences. Email me to talk about projects and availability."
      }
    ],
    contactHeading: "Contact",
    rows: [
      { k: "Email", v: "<a href='mailto:vvundavil@coastal.edu'>vvundavil@coastal.edu</a>" },
      { k: "Office", v: "207H Smith Science" },
      { k: "Phone", v: "+1 (843) 349-2860" },
      { k: "Address", v: "Department of Marine Science,<br>Coastal Carolina University,<br>Conway, <br>South Carolina" }
    ]
  },

  /* ---------------- LAB LIFE (photo gallery) -------------------------
     The "Lab Life" tab. Photos sit in a tidy grid — order here = order
     on the page. Comment a line out with // to hide that photo.
     ------------------------------------------------------------------ */
  life: {
    title: "Life in the CoastalTIDES Lab",
    intro: "Fieldwork, instruments, students, and the occasional new friend... what our work looks like.",
    photos: [
      { src: "images/join/Abby_sediment_core.png", caption: "Abby, standing tall and proud... just like her impressive sediment core<br>(Winyah Bay, SC)" },
      { src: "images/join/Stream_table_2026.jpeg", caption: "A little posing, a whole lot of coastal science, and plenty of Nature-based Solutions!<br>(CoastalTIDES at STEM Day 2026)" },
      { src: "images/join/bird_pic.png", caption: "Sharing the shoreline<br>(Gulf of Mexico)" },
      { src: "images/join/Hemanth_talk.JPG", caption: "From decoding data to telling stories behind Nature-based Solutions<br>(CCU, SC)"},
      { src: "images/join/adcp_deployment.png", caption: "Taking science offshore with an ADCP deployment (Gulf of Mexico)" },
      { src: "images/join/friends.jpg", caption: "Making friends during fieldwork<br>(Winyah Bay, SC)<br>(Photo credit: <a href='https://aprilabbott.wordpress.com/' target='_blank' rel='noopener noreferrer'>Dr. April Abbott</a>)" },
      { src: "images/join/stream_table_test.png", caption: "Making waves with hands-on science!<br>(GCOSE Stem Day, 2025)" },
      { src: "images/join/mangroves.jpg", caption: "Vundavilli in the middle of a Nature-based Solutions (NbS)<br>(Firth of Thames, New Zealand)" },
      { src: "images/join/water_level_sensor.png", caption: "Teamwork + Coastal Science = CoastalTIDES!<br>(Colby College collaboration | Allen Island, Maine)" },
      { src: "images/join/groundwater_well.png", caption: "Below the surface, beyond the shoreline!<br>(Groundwater monitoring, Waties Island, SC)" },
      { src: "images/join/coastal_supervisors.png", caption: "Our fieldwork often comes with an audience<br>(Gulf of Mexico)" },
      { src: "images/join/student_vibracoring.png", caption: "MSCI 304L students admiring 1 m long sediment vibracore<br>(Garden City, Myrtle Beach)" },
    ]
  }
};
