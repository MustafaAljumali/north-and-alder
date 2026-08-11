import { Service } from '../types';
import { projectAssets } from './assets';

export const servicesData: Service[] = [
  {
    id: 'kitchen-remodeling',
    slug: 'kitchen-remodeling',
    title: 'Kitchen Remodeling',
    subtitle: 'Culinary Havens Built for Entertaining & Everyday Ease',
    shortDescription: 'Custom cabinetry, chef-inspired islands, quartz surfaces, and integrated lighting designed to elevate the heart of your home.',
    fullDescription: 'Your kitchen is more than a place to cook — it is the social center of your modern lifestyle. NORTH & ALDER re-engineers kitchen layouts for optimal workflow, installing hand-milled cabinetry, premium stone worktops, hidden pantry solutions, and bespoke architectural lighting.',
    iconName: 'ChefHat',
    heroImage: projectAssets['rosedale-heritage-kitchen'].after,
    beforeAfter: {
      beforeImage: projectAssets['rosedale-heritage-kitchen'].before,
      afterImage: projectAssets['rosedale-heritage-kitchen'].after,
      caption: 'Dated 1990s enclosed kitchen reimagined into a light-filled open chef kitchen with waterfall quartzite island.'
    },
    painPoints: [
      'Cramped or closed-off floor plan restricting movement during meals and gatherings',
      'Outdated laminate or worn countertops with inadequate prep space',
      'Insufficient storage causing clutter on visible surfaces',
      'Dim lighting that makes prep work difficult and atmosphere cold'
    ],
    benefits: [
      'Increases overall home resale value by up to 18-24%',
      'Optimizes traffic flow with open-concept dining transitions',
      'Maximizes vertical storage with customized pantry pull-outs and deep drawers',
      'Integrates energy-efficient appliances with seamless custom millwork panels'
    ],
    includes: [
      'Structural wall removal & engineered beam insertion',
      'Custom inset or frameless cabinetry with soft-close hardware',
      'Quartzite, Marble, or Taj Mahal Quartz slab installation',
      'Architectural task, under-cabinet, and ambient LED layout',
      'High-end gas or induction plumbing and electrical upgrades'
    ],
    processSteps: [
      { title: '1. In-Home Spatial Audit', description: 'We analyze your current kitchen footprint, plumbing locations, and natural light vectors.' },
      { title: '2. 3D Architectural Design', description: 'Experience high-fidelity 3D renderings showcasing cabinetry finishes, stone slabs, and appliance layouts.' },
      { title: '3. Material Curation', description: 'Hand-select your slabs, cabinet hardware, tile backsplashes, and plumbing fixtures at our design studio.' },
      { title: '4. Clean & Dust-Shielded Build', description: 'Our master carpenters build with negative-pressure air filtration to protect the rest of your home.' },
      { title: '5. White-Glove Handover', description: 'Final walk-through, detailed stone sealing, appliance testing, and 10-year warranty delivery.' }
    ],
    priceRange: '$35,000 – $120,000+',
    popularAddons: ['Built-in Wine Vault', 'Appliance Garage', 'Walk-in Butler Pantry', 'Heated Flooring'],
    faqs: [
      { question: 'How long does a full kitchen remodel typically take?', answer: 'Most kitchen renovations take between 6 to 10 weeks from demolition to final walk-through, depending on custom cabinet lead times.' },
      { question: 'Can I stay in my home during the kitchen remodel?', answer: 'Yes. We establish a dust-shield containment zone and set up a temporary temporary kitchenette with refrigeration and microwave.' }
    ]
  },
  {
    id: 'bathroom-renovation',
    slug: 'bathroom-renovation',
    title: 'Bathroom Renovation',
    subtitle: 'Spa-Inspired Sanctuaries & Precision Tile Craftsmanship',
    shortDescription: 'Freestanding soaking tubs, curbless zero-entry showers, radiant heated tile floors, and custom floating vanities.',
    fullDescription: 'Transform morning routines into restorative ritual. We design and craft master ensuites and guest baths with zero-threshold glass showers, floor-to-ceiling porcelain or marble tile, thermostatic rain showers, and floating hardwood vanities.',
    iconName: 'Bath',
    heroImage: projectAssets['calgary-custom-spa-ensuite'].after,
    beforeAfter: {
      beforeImage: projectAssets['calgary-custom-spa-ensuite'].before,
      afterImage: projectAssets['calgary-custom-spa-ensuite'].after,
      caption: 'Ensuite bath expansion with curbless rain shower, backlit mirrors, and teak floating vanity.'
    },
    painPoints: [
      'Mold-prone grout lines and leaking tub enclosures',
      'Cold tile floors during winter mornings',
      'Lack of storage for linens and personal care items',
      'Outdated brass or chrome fixtures that look worn'
    ],
    benefits: [
      'Daily retreat atmosphere right inside your master bedroom suite',
      'Schluter-KERDI waterproofing systems backed by 25-year structural seal guarantee',
      'Infrared floor heating for quiet, uniform warmth underfoot',
      'Smart water conservation fixtures without sacrificing shower pressure'
    ],
    includes: [
      'Complete strip down to studs & structural leveling',
      '100% waterproof membrane installation (Schluter/Laticrete)',
      'Curbless walk-in shower with linear drain system',
      'Custom frameless glass doors & thermostatic valve assemblies',
      'Custom vanity cabinetry, stone tops, and backlit LED mirrors'
    ],
    processSteps: [
      { title: '1. Moisture & Layout Assessment', description: 'We inspect existing subfloors, plumbing stacks, and ventilation capacities.' },
      { title: '2. Tile & Sanctuary Design', description: 'Selecting large-format tiles, niche placements, and fixture metal finishes.' },
      { title: '3. Waterproofing & Rough-In', description: 'Precision plumbing rough-ins and flood-tested waterproofing membranes.' },
      { title: '4. Master Tile Installation', description: 'Hand-mitered tile edges, epoxy grouting, and custom shower benches.' },
      { title: '5. Glass & Trim Polish', description: 'Fitting heavy tempered glass, mirrors, and final thermostatic calibration.' }
    ],
    priceRange: '$22,000 – $75,000+',
    popularAddons: ['Radiant Floor Heating', 'Aromatherapy Steam Shower', 'Freestanding Soaker Tub', 'Towel Warmers'],
    faqs: [
      { question: 'What is a curbless shower and why is it popular?', answer: 'A curbless shower transitions seamlessly from room floor to shower floor without a step, creating a sleek spa aesthetic and accessible entry.' },
      { question: 'Do you handle electrical and plumbing permits?', answer: 'Yes, NORTH & ALDER handles all municipal architectural permits and trade inspections.' }
    ]
  },
  {
    id: 'outdoor-living',
    slug: 'outdoor-living',
    title: 'Outdoor Living',
    subtitle: 'Luxury Outdoor Kitchens, Fire Features & Covered Pavilions',
    shortDescription: 'Seamlessly extend your interior lifestyle outside with weather-resistant kitchens, stone hearths, and cedar pergolas.',
    fullDescription: 'Experience four-season outdoor living in North America. We create covered outdoor pavilions, stone fire pits, stainless steel outdoor kitchens, integrated audio-visual entertainment systems, and ambient landscape lighting.',
    iconName: 'Flame',
    heroImage: projectAssets['hill-country-outdoor-pavilion'].after,
    beforeAfter: {
      beforeImage: projectAssets['hill-country-outdoor-pavilion'].before,
      afterImage: projectAssets['hill-country-outdoor-pavilion'].after,
      caption: 'Sloping unkept yard converted into luxury outdoor living pavilion with kitchen and gas fire table.'
    },
    painPoints: [
      'Unusable backyard space during hot sun or inclement weather',
      'Constant trips back and forth to interior kitchen during barbecues',
      'Lack of evening ambience or comfortable outdoor seating',
      'Unprotected wood decks that warp or rot in rainy seasons'
    ],
    benefits: [
      'Dramatically doubles your usable entertaining footprint during spring through autumn',
      'Heavy timber cedar or steel frame structures designed to withstand snow loads & wind',
      'Marine-grade stainless cabinetry built to resist corrosion and weather',
      'Integrated infrared heaters extend patio enjoyment into late autumn and early winter'
    ],
    includes: [
      'Architectural timber frame or louvered aluminum pergolas',
      'Outdoor grill islands with ceramic smokers and under-counter refrigeration',
      'Natural gas or wood-burning stone fire tables and fireplaces',
      'Built-in low-voltage LED landscape lighting arrays',
      'All gas line, electric, and drainage infrastructure'
    ],
    processSteps: [
      { title: '1. Site & Sun Angle Analysis', description: 'Mapping wind flow, natural sunlight patterns, and view corridors.' },
      { title: '2. Master Outdoor Plan', description: 'Integrating kitchen zones, fire lounges, dining areas, and shade structures.' },
      { title: '3. Excavation & Hardscaping', description: 'Pouring reinforced foundations, running gas/electric underground lines.' },
      { title: '4. Timber & Masonry Craft', description: 'Erecting timber frames and installing natural stone or paver surfaces.' },
      { title: '5. Appliance Setup & Lighting', description: 'Connecting grills, ambient fixtures, and outdoor audio systems.' }
    ],
    priceRange: '$30,000 – $150,000+',
    popularAddons: ['Infratech Overhead Heaters', 'Motorized Retractable Screens', 'Pizza Oven Unit', 'Outdoor Sound Systems'],
    faqs: [
      { question: 'Can outdoor kitchens survive freezing winter weather?', answer: 'Yes. We use marine-grade 304 stainless steel, granite tops, and winterization drain valves designed specifically for North American winters.' }
    ]
  },
  {
    id: 'decks-and-patios',
    slug: 'decks-and-patios',
    title: 'Decks & Patios',
    subtitle: 'Low-Maintenance Composite Decking & Architectural Stonework',
    shortDescription: 'Trex & TimberTech composite decking, cedar craftsman structures, and custom natural stone paver patios.',
    fullDescription: 'Ground your living space with enduring, beautiful surfaces underfoot. Whether engineering high-elevation multi-tier composite decks or laying bluestone patio slabs with hidden drainage, NORTH & ALDER delivers flawless execution.',
    iconName: 'Layers',
    heroImage: projectAssets['whistler-cliffside-timber-deck'].after,
    beforeAfter: {
      beforeImage: projectAssets['whistler-cliffside-timber-deck'].before,
      afterImage: projectAssets['whistler-cliffside-timber-deck'].after,
      caption: 'Aged splintering wood deck replaced with low-maintenance composite decking and frameless glass railings.'
    },
    painPoints: [
      'Splintering old pressure-treated wood deck needing constant staining',
      'Uneven patio stones collecting pooling water after rain',
      'Unsafe railings with loose posts and code compliance issues'
    ],
    benefits: [
      'Composite materials with 25 to 50-year fade and stain manufacturer warranties',
      'Helical pile steel foundation footing preventing deck shifting or ground settling',
      'Custom cable or glass railing options preserving pristine backyard views',
      'Integrated stair riser lights for night safety'
    ],
    includes: [
      'Structural helical pile or concrete pier footing engineering',
      'Trex / TimberTech composite decking with hidden fastener clips',
      'Black aluminum, cable, or frameless glass railing systems',
      'Permeable stone paver patios with compacted aggregate bases',
      'Custom perimeter step aprons and LED accent lights'
    ],
    processSteps: [
      { title: '1. Structural Engineering', description: 'Calculating deck load capacities and soil stability.' },
      { title: '2. Footing Installation', description: 'Driving deep helical steel piles below frost line levels.' },
      { title: '3. Framing & Joist Shielding', description: 'Building joist grids covered in protective joist tape.' },
      { title: '4. Decking & Railing Fit', description: 'Precision clip installation for seamless, screw-free deck boards.' },
      { title: '5. Perimeter Illumination', description: 'Setting up low-voltage LED step lights and post caps.' }
    ],
    priceRange: '$18,000 – $65,000+',
    popularAddons: ['Under-Deck Water Management', 'Hidden Storage Trapdoors', 'Integrated Bench Seating', 'Glass Railings'],
    faqs: [
      { question: 'How long does composite decking last compared to real wood?', answer: 'Quality composite decking lasts 30+ years with virtually zero maintenance, unlike wood which requires annual sealing and staining.' }
    ]
  },
  {
    id: 'landscaping',
    slug: 'landscaping',
    title: 'Architectural Landscaping',
    subtitle: 'Curated Plantings, Retaining Walls & Smart Irrigation',
    shortDescription: 'Custom horticultural design, boulder retaining walls, softscape plant selection, and subtle landscape lighting.',
    fullDescription: 'Blend structure with natural beauty. Our landscape architects select native North American flora, design stone retaining terraces, install automated water-wise drip irrigation, and create organic transitions between built structures and living gardens.',
    iconName: 'Trees',
    heroImage: projectAssets['highland-park-botanical-estate'].after,
    beforeAfter: {
      beforeImage: projectAssets['highland-park-botanical-estate'].before,
      afterImage: projectAssets['highland-park-botanical-estate'].after,
      caption: 'Eroding unkept yard transformed into structured limestone retaining terraces with native plantings.'
    },
    painPoints: [
      'Overgrown or dying lawn with patchy weed coverage',
      'Erosion issues washing away topsoil during heavy storms',
      'High maintenance yards that require hours of weekly mowing and watering'
    ],
    benefits: [
      'Native drought-tolerant plant selections requiring minimal chemical care',
      'Tiered retaining walls turn sloped unusable terrain into functional garden terraces',
      'Smart WiFi irrigation controllers save up to 40% on summer water bills',
      'Cohesive exterior curb appeal that creates lasting first impressions'
    ],
    includes: [
      'Soil enrichment and grading for positive site drainage',
      'Armor stone or natural limestone retaining walls',
      'Curated specimen trees, perennial gardens, and shrub beds',
      'Automated multi-zone smart drip irrigation systems',
      'Architectural low-voltage brass LED spot and path lighting'
    ],
    processSteps: [
      { title: '1. Botanical & Drainage Survey', description: 'Testing soil pH, elevation contours, and plant sun exposure.' },
      { title: '2. 3D Landscape Masterplan', description: 'Visualizing mature plant canopy sizes, stone walls, and pathways.' },
      { title: '3. Grading & Hardscape Prep', description: 'Setting drainage swales and installing armor stone retainers.' },
      { title: '4. Planting & Soil Conditioning', description: 'Planting hand-picked nursery specimens in organic soil blends.' },
      { title: '5. Irrigation & Lighting Setup', description: 'Calibrating smart WiFi timers and aiming brass spotlight arrays.' }
    ],
    priceRange: '$15,000 – $80,000+',
    popularAddons: ['Decorative Water Features', 'Artificial Turf Zones', 'Outdoor Garden Pathways', 'Fruit & Herb Gardens'],
    faqs: [
      { question: 'Do you offer low-maintenance landscaping options?', answer: 'Yes. We specialize in xeriscaping and native perennial plant palettes that thrive naturally in your local climate zone.' }
    ]
  },
  {
    id: 'basement-remodeling',
    slug: 'basement-remodeling',
    title: 'Basement Remodeling',
    subtitle: 'Subterranean Luxury: Home Theaters, Gyms & Guest Suites',
    shortDescription: 'Turn unused square footage into custom home theaters, acoustic music studios, climate-controlled wine cellars, and guest suites.',
    fullDescription: 'Unlock your home’s hidden full story. We convert cold, dark basement foundations into warm, high-ceiling luxury living environments featuring subfloor moisture barriers, sound-insulated theater rooms, wet bars, and legal egress bedrooms.',
    iconName: 'Home',
    heroImage: projectAssets['cedar-park-subterranean-theater'].after,
    beforeAfter: {
      beforeImage: projectAssets['cedar-park-subterranean-theater'].before,
      afterImage: projectAssets['cedar-park-subterranean-theater'].after,
      caption: 'Unfinished raw subterranean space converted into climate-controlled home theater and wet bar.'
    },
    painPoints: [
      'Damp, cold floor concrete and musty smells',
      'Low ceiling feeling with exposed ductwork and pipes',
      'Unfinished storage space collecting clutter and waste'
    ],
    benefits: [
      'Adds 30-50% more usable climate-controlled living square footage to your existing footprint',
      'Thermal subflooring systems ensure cozy warm floors year-round',
      'Acoustic insulation prevents sound transmission to upper floors',
      'Adds valuable guest bedroom suite and full luxury bath'
    ],
    includes: [
      'Comprehensive moisture remediation & subfloor insulation',
      'Steel stud framing and soffit duct enclosures',
      'Wet bar buildouts with quartz tops and draft taps',
      'Egress window cutting & escape well installation',
      'Acoustic drywalling, recessed lighting, and HVAC extensions'
    ],
    processSteps: [
      { title: '1. Foundation & Moisture Check', description: 'Ensuring zero groundwater intrusion before any wall is closed.' },
      { title: '2. Subfloor Thermal Barrier', description: 'Installing insulated subfloor panels for temperature and moisture isolation.' },
      { title: '3. Framing & Mechanical Rough-In', description: 'Maximizing ceiling height around plumbing and HVAC runs.' },
      { title: '4. Drywall & Custom Millwork', description: 'Building custom wet bar cabinets, media walls, and doors.' },
      { title: '5. Flooring & Finishes', description: 'Luxury vinyl plank or plush carpeting, paint, and trim details.' }
    ],
    priceRange: '$40,000 – $130,000+',
    popularAddons: ['Climate-Controlled Wine Cellar', 'Acoustic Cinema Room', 'Private Home Gym', 'In-Law Suite Kitchenette'],
    faqs: [
      { question: 'Do I need an egress window in a finished basement?', answer: 'Yes, if you plan to include a bedroom or living area, local building codes require an egress window for emergency escape.' }
    ]
  },
  {
    id: 'exterior-renovation',
    slug: 'exterior-renovation',
    title: 'Exterior Renovation',
    subtitle: 'Architectural Siding, Stone Veneer & Entryway Statement Design',
    shortDescription: 'James Hardie fiber cement siding, natural stone veneer accents, timber gables, and high-performance architectural windows.',
    fullDescription: 'Reframe your home’s street presence. We replace dated siding with architectural James Hardie plank, natural stone veneer accents, modern black-framed energy windows, custom timber entry porticos, and designer garage doors.',
    iconName: 'Building',
    heroImage: projectAssets['oakville-modern-architectural-facade'].after,
    beforeAfter: {
      beforeImage: projectAssets['oakville-modern-architectural-facade'].before,
      afterImage: projectAssets['oakville-modern-architectural-facade'].after,
      caption: 'Beige brick ranch exterior modernized with James Hardie board-and-batten siding and cedar timber portico.'
    },
    painPoints: [
      'Faded, rotting, or hail-damaged vinyl and wood siding',
      'High heating and cooling utility bills due to leaky old windows',
      'Outdated curb appeal that fails to reflect the luxury inside'
    ],
    benefits: [
      'James Hardie fiber cement resists fire, insects, rot, and severe weather',
      'Continuous exterior insulation (rigid foam) reduces thermal bridging dramatically',
      'Increases immediate curb appeal and market valuation',
      'Lowers annual exterior maintenance costs to near zero'
    ],
    includes: [
      'Removal of existing siding down to exterior wall sheathing',
      'HydroGap water resistive house wrap barrier system',
      'James Hardie lap siding, vertical board & batten, or shingle profiles',
      'Real thin-cut stone veneer accent pillars and foundations',
      'Triple-pane high-efficiency window and grand entry door replacements'
    ],
    processSteps: [
      { title: '1. Digital Facade Modeling', description: 'Test different siding colors, stone trims, and window casing combinations in 3D.' },
      { title: '2. Sheathing & Vapor Barrier', description: 'Stripping old facade and installing high-performance weather protection.' },
      { title: '3. Masonry & Window Flashing', description: 'Setting stone veneer and sealing window perimeters against water intrusion.' },
      { title: '4. Siding & Trim Fitting', description: 'Installing color-matched James Hardie lap or vertical siding panels.' },
      { title: '5. Exterior Soffit & Accent Lights', description: 'Setting up recessed soffit downlighting and grand entrance lanterns.' }
    ],
    priceRange: '$28,000 – $95,000+',
    popularAddons: ['Custom Timber Portico Gables', 'Black Framed Triple Pane Windows', 'Architectural Garage Doors', 'Soffit LED Accent Lights'],
    faqs: [
      { question: 'Why is James Hardie fiber cement preferred over vinyl siding?', answer: 'Fiber cement is non-combustible, vastly thicker, resists warping in summer heat, and provides authentic wood-grain architectural shadow lines.' }
    ]
  }
];

