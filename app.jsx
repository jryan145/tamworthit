import React, { useState, useMemo } from 'react';
import { 
  Beer, Wine, Coffee, Baby, Compass, 
  ChevronRight, Clock, Sparkles, Heart, Bookmark, 
  Map, CheckCircle, Search, Calendar, 
  Info, AlertCircle, RefreshCw, Navigation, ArrowRight, Home
} from 'lucide-react';

// Comprehensive high-quality dataset containing Primary, Alternative, and Coastal Multi-Night towns
const locationsData = {
  // --- PRIMARY ROUTE TOWNS ---
  brisbane: {
    id: "brisbane",
    type: "primary",
    name: "Brisbane",
    state: "QLD",
    tagline: "The Subtropical Launchpad",
    vibe: "Riverside culture, world-class parks, open-air craft breweries",
    duration: "Start and Finish",
    introduction: "Your grand family loop commences in the Sunshine State's capital. Blessed with beautiful weather year-round, Brisbane provides a relaxed subtropical setting to ease your 1-year-old into travel mode, complete with waterfront strolls and stunning urban green zones.",
    stats: { distToNext: 275, timeToNext: "3.2h", restStops: 2, vibe: "Subtropical and Vibrant" },
    coordinates: { x: 420, y: 50 },
    accommodation: {
      name: "The Calile Hotel (James St)",
      desc: "Ultra-stylish, resort-style luxury with a breathtaking pool area, spacious cabanas perfect for feeding, and incredible walking proximity to Brisbane's finest toddler-friendly cafes and boutique shopping."
    },
    pubs: [
      {
        name: "Felons Brewing Co. (Howard Smith Wharves)",
        highlight: "Stellar river views and giant waterfront lawns",
        desc: "Set right underneath the Story Bridge. Grab a crisp pale ale and find a spot on the massive lawn where your toddler can safely crawl. Extremely family-equipped with parents' changing rooms, wide pram paths, and superb woodfired pizzas.",
        kidRating: "10/10"
      },
      {
        name: "Stone & Wood Brewery (Fortitude Valley)",
        highlight: "Expansive heritage warehouse with laid-back vibes",
        desc: "A stunningly converted historic space featuring massive concrete corridors (highly stroller friendly), outstanding limited releases on tap, and a highly welcoming family environment.",
        kidRating: "8.5/10"
      }
    ],
    wineries: [
      {
        name: "City Winery (Fortitude Valley)",
        highlight: "Urban micro-winery with upscale rustic cellar door",
        desc: "Sourcing exquisite grapes from regional Australia to craft outstanding artisan wines right in the city center. Highly hospitable staff who warmly accommodate strollers and young toddlers for lunch.",
        kidRating: "7.5/10"
      }
    ],
    cafes: [
      {
        name: "The Farmhouse (Kedron)",
        highlight: "Charming rustic barn with premium farm-to-table breakfast",
        desc: "Famous for direct-from-farm produce, specialty coffee, and child-safe outdoor seating. Indulge in their famous crispy potato hash cakes while your 1yo enjoys a babycino.",
        kidRating: "9.5/10"
      }
    ],
    entertainment: [
      {
        name: "Lone Pine Koala Sanctuary (Fig Tree Pocket)",
        highlight: "World's oldest koala sanctuary with rolling lawns",
        desc: "Stroller-friendly paved pathways beneath towering eucalyptus trees. Feed free-roaming kangaroos on giant lawns and view sleepy koalas up close—a perfect gentle sensory experience for a toddler.",
        kidRating: "10/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Sutton's Juice Factory (Stanthorpe)",
        desc: "Indulge in legendary, warm apple pie (with spiced ice cream) and try their award-winning non-alcoholic apple juices (perfect for 1yo) and dry cider for the parents."
      },
      spot2: {
        name: "Balancing Heart Vineyard (Wyberba)",
        desc: "A gorgeous, family-friendly vineyard famous for the natural heart-shaped balancing rock on-site. Grab a woodfired pizza, sit out on the expansive grassy lawns, and let the baby stretch their legs."
      }
    }
  },
  tenterfield: {
    id: "tenterfield",
    type: "primary",
    name: "Tenterfield",
    state: "NSW",
    tagline: "The Birthplace of Australia",
    vibe: "Historic high-country, grand stone architecture, cozy fireplaces",
    duration: "1-2 Nights",
    introduction: "Stepping into Tenterfield feels like opening a historic picture book. Rich in alpine charm, beautiful deciduous trees (stunning gold and red hues in autumn), and cozy firesides. It is an amazing gateway into the NSW high country.",
    stats: { distToNext: 225, timeToNext: "2.8h", restStops: 2, vibe: "Historic Stone and Crisp Air" },
    coordinates: { x: 370, y: 130 },
    accommodation: {
      name: "The Commercial Boutique Hotel Lodges",
      desc: "Beautifully styled boutique rooms featuring cozy high-end finishes, right beside the town's most celebrated restaurant and fireside pub."
    },
    pubs: [
      {
        name: "The Commercial Boutique Hotel",
        highlight: "Restored 1940s Art Deco masterpiece",
        desc: "Features beautiful open fireplaces, stellar local craft beer selections, and a fully enclosed rear garden courtyard where your toddler can explore safely while you sip cool-climate Shiraz.",
        kidRating: "9.0/10"
      }
    ],
    wineries: [
      {
        name: "Kurrajong Downs Vineyard",
        highlight: "Scenic high-altitude vineyard with stunning vistas",
        desc: "A highly welcoming boutique cellar door with rolling hillsides and sweeping mountain views. Sip pristine, elegant cool-climate Pinot Noir and enjoy local tasting platters.",
        kidRating: "8.0/10"
      }
    ],
    cafes: [
      {
        name: "Our Place Tenterfield",
        highlight: "Gourmet country deli in a gorgeous historic cottage",
        desc: "Sensational specialty coffee, authentic house-baked country treats, and a lovely local atmosphere. Space for strollers and plenty of highchairs.",
        kidRating: "8.5/10"
      }
    ],
    entertainment: [
      {
        name: "Aloomba Lavender Farm (Liston)",
        highlight: "Fragrant purple fields and miniature farm animal meets",
        desc: "Just a short drive away. Let your toddler experience the gentle sensory delight of blooming lavender fields and meet friendly resident farm animals.",
        kidRating: "9.5/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Deepwater Brewing (Deepwater)",
        desc: "A wonderfully quirky, kid-friendly craft brewery in a tiny town. It has a huge grassy backyard with toys, perfect for breaking up the drive with a tasting paddle and a stretch."
      },
      spot2: {
        name: "The Goldfish Bowl (Armidale)",
        desc: "An incredible woodfired bakery and specialty cafe in Armidale. The open-plan kitchen lets your 1-year-old watch the bakers work, and the outdoor area is perfect for a quick break."
      }
    }
  },
  tamworth: {
    id: "tamworth",
    type: "primary",
    name: "Tamworth",
    state: "NSW",
    tagline: "The Country Capital and Culinary Hub",
    vibe: "Rich agricultural valleys, world-class parklands, historic sheep stations",
    duration: "1-2 Nights",
    introduction: "Famous for its rich musical roots, Tamworth has transformed into a major culinary and family-friendly destination. Home to one of Australia's premier adventure playgrounds and spectacular local farming experiences.",
    stats: { distToNext: 310, timeToNext: "3.5h", restStops: 3, vibe: "Vibrant Agricultural Hub" },
    coordinates: { x: 340, y: 220 },
    accommodation: {
      name: "Goonoo Goonoo Station",
      desc: "An incredible, beautifully restored 19th-century sheep station just outside town. Stay in high-end, luxury stone cottage conversions surrounded by rolling pastures."
    },
    pubs: [
      {
        name: "Nemingha Tavern",
        highlight: "Voted NSW's best family-friendly tavern",
        desc: "An absolute goldmine for parents. Features a massive, enclosed outdoor grassy beer garden with an impressive toddler-safe playground. Amazing country hospitality and rich pub classics.",
        kidRating: "10/10"
      },
      {
        name: "The Welders Dog",
        highlight: "Chic independent craft beer bar with local spirits",
        desc: "A highly relaxed taproom in the center of town. Highly welcoming of families—you can even bring in local takeout or pizzas to pair with their unique house-brewed ginger beers.",
        kidRating: "8.0/10"
      }
    ],
    wineries: [
      {
        name: "Dobson's Distillery & Eastview Estate (Uralla)",
        highlight: "Artistic estate with premium wines and award-winning gins",
        desc: "Located on the scenic drive into the region. A highly eccentric and beautiful estate featuring manicured garden walks and an exceptionally cozy indoor tasting room.",
        kidRating: "7.5/10"
      }
    ],
    cafes: [
      {
        name: "The Glasshouse at Goonoo Goonoo",
        highlight: "Award-winning restaurant with floor-to-ceiling glass",
        desc: "Stunning modern dining that overlooks the historic station. Spacious layout, perfect stroller pathways, highchairs, and gourmet breakfast options for the family.",
        kidRating: "9.0/10"
      }
    ],
    entertainment: [
      {
        name: "Tamworth Marsupial Park & Adventure Playground",
        highlight: "Free native wildlife sanctuary and massive wooden park",
        desc: "An absolute highlight. Hand-feed kangaroos, spot sleepy emus, and let your 1-year-old play in the 'Incredible Park' - a massive wooden playground designed for all ages.",
        kidRating: "10/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Gunnedah Koala Trail (Gunnedah)",
        desc: "Known as the koala capital of the world. Stop at the tourist information center, which is surrounded by beautiful green parks and wild koala habitats in the trees."
      },
      spot2: {
        name: "Willow Tree Inn (Willow Tree)",
        desc: "A beautiful, premium historic gastro-pub surrounded by grand gardens and manicured grass, perfect for a peaceful driver swap and toddler leg-stretch."
      }
    }
  },
  dubbo: {
    id: "dubbo",
    type: "primary",
    name: "Dubbo",
    state: "NSW",
    tagline: "The Safari Heartland of NSW",
    vibe: "Open-range wildlife safaris, river trails, craft breweries",
    duration: "2 Nights",
    introduction: "Welcome to the ultimate family holiday capital. Dubbo is home to Australia's premier open-range zoo, incredible riverside sensory gardens, and a rising craft brewery and artisan dining scene.",
    stats: { distToNext: 145, timeToNext: "1.8h", restStops: 1, vibe: "Safari and Family Adventure" },
    coordinates: { x: 230, y: 280 },
    accommodation: {
      name: "Zoofari Lodge or Savannah Cabins",
      desc: "Stay right on the edge of the savannah at Taronga Western Plains Zoo! Watch giraffes, rhinos, and antelopes graze outside your private family deck."
    },
    pubs: [
      {
        name: "Devil's Elbow Brewing",
        highlight: "Expansive craft brewery beside the Macquarie River",
        desc: "Highly spacious, modern microbrewery with massive indoor/outdoor seating. Perfect for families with prams, featuring woodfired pizzas, delicious lagers, and excellent change facilities.",
        kidRating: "9.5/10"
      }
    ],
    wineries: [
      {
        name: "Red Earth Estate",
        highlight: "Premium local vineyard with massive grass tasting lawn",
        desc: "Dubbo's premier cellar door. Sip their delicious cool-climate Verdelho on a picnic rug under the trees while your toddler crawls safely on the expansive, chemical-free lawn.",
        kidRating: "9.0/10"
      }
    ],
    cafes: [
      {
        name: "Press Cafe",
        highlight: "Gorgeous garden sanctuary in a historic building",
        desc: "An amazing brick-lined courtyard shaded by towering trees. Features a beautiful, safe outdoor area, toy chests, baby books, and world-class specialty coffee.",
        kidRating: "10/10"
      }
    ],
    entertainment: [
      {
        name: "Taronga Western Plains Zoo",
        highlight: "World-class open-range animal safari",
        desc: "Hire an electric golf cart equipped with a baby seat and drive the 6km loop. Get up close with giraffes, lions, and elephants. It is the absolute peak experience for a 1-year-old.",
        kidRating: "10/10"
      },
      {
        name: "Dubbo Regional Botanic Gardens & Playground",
        highlight: "Stunning Japanese garden and fenced adventure park",
        desc: "Features a beautiful Japanese garden with running streams, sensory garden walkways, and a completely fenced playground with safe toddler-friendly rubber flooring.",
        kidRating: "9.5/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Wellington Caves & Phosphate Mine (Wellington)",
        desc: "A spectacular stop. Take a guided, easy-access tour through majestic caves, or walk the lush green grounds. Grab a delicious coffee at the adjacent cafe."
      },
      spot2: {
        name: "Molong Historic Village",
        desc: "A beautiful, heritage-listed town. Walk the main street with a stroller, browse local boutique shops, and get delicious, fresh-baked treats from the country bakeries."
      }
    }
  },
  orange: {
    id: "orange",
    type: "primary",
    name: "Orange",
    state: "NSW",
    tagline: "The Gourmet Cool-Climate Capital",
    vibe: "Premium vineyards, volcanic soils, historic orchards, tree-lined streets",
    duration: "2 Nights",
    introduction: "Orange is a culinary paradise built on the slopes of ancient Mount Canobolas. Famous for its pristine cool-climate wines, boutique cideries, farm gates, and highly sophisticated local design, it is a magnificent stopover.",
    stats: { distToNext: 280, timeToNext: "3.3h", restStops: 3, vibe: "Volcanic Hills and Elite Dining" },
    coordinates: { x: 250, y: 340 },
    accommodation: {
      name: "Byng Street Boutique Hotel",
      desc: "A gorgeous, colorful heritage building combined with striking modern design, located in the absolute heart of Orange's leafy historic precinct."
    },
    pubs: [
      {
        name: "The Ophir Hotel",
        highlight: "The ultimate family-friendly pub in regional NSW",
        desc: "Features a massive, secure, fully-fenced outdoor adventure playground with striped umbrellas and soft lawns. Parents can enjoy high-end bistro dining and local Pinot Noir within clear eyesight.",
        kidRating: "10/10"
      }
    ],
    wineries: [
      {
        name: "Heifer Station Wines",
        highlight: "Historic shearing shed cellar door with petting farm",
        desc: "An absolute MUST-VISIT. Features a boutique farm with miniature goats, alpacas, sheep, and 'Tilly' the highland cow. Grab a picnic rug, a premium Pinot Gris, and sit under the old trees.",
        kidRating: "10/10"
      },
      {
        name: "Philip Shaw Wines",
        highlight: "Stunning bluestone cellar door with sweeping lawns",
        desc: "Taste award-winning elegant cool-climate wines in a historic bluestone barn, surrounded by incredibly manicured grass lawns perfect for a toddler's sensory play.",
        kidRating: "9.0/10"
      }
    ],
    cafes: [
      {
        name: "The Agrestic Grocer",
        highlight: "Rustic barn, gourmet market and kid-friendly courtyard",
        desc: "A magnificent venue celebrating regional food. Includes a cute indoor toy-kitchen for kids, incredible local coffee, house-baked treats, and a fantastic organic shop.",
        kidRating: "9.5/10"
      }
    ],
    entertainment: [
      {
        name: "Cook Park",
        highlight: "Historic Victorian park with duck ponds and aviary",
        desc: "Stunning 4-hectare heritage park. Features wide, perfectly flat stroller-friendly pathways, a beautiful historic aviary full of colorful native birds, and beautiful duck ponds.",
        kidRating: "9.0/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Millthorpe Heritage Village",
        desc: "Stroll through a completely preserved 19th-century village with gorgeous, flat, pram-friendly bluestone walkways and charming boutique delis."
      },
      spot2: {
        name: "Bathurst Adventure Playground",
        desc: "An enormous, award-winning playground complex featuring specialized toddler swings, musical elements, and safe double-gate fencing."
      }
    }
  },
  wagga: {
    id: "wagga",
    type: "primary",
    name: "Wagga Wagga",
    state: "NSW",
    tagline: "The Riverina Capital",
    vibe: "Beautiful Murrumbidgee river beach, gardens, craft gin and beer",
    duration: "1-2 Nights",
    introduction: "Located in the heart of NSW's agricultural powerhouse, Wagga Wagga (usually called Wagga) is a grand river city boasting a sandy inland river beach, vibrant cultural lanes, and a fantastic culinary scene.",
    stats: { distToNext: 290, timeToNext: "3.4h", restStops: 3, vibe: "River Life and Green Parklands" },
    coordinates: { x: 180, y: 440 },
    accommodation: {
      name: "The Houston Wagga",
      desc: "Ultra-luxury, bespoke self-contained apartments inside a stunning 1868 neo-gothic brick building, featuring large open spaces and full family kitchen facilities."
    },
    pubs: [
      {
        name: "Thirsty Crow Brewing Co.",
        highlight: "Quirky craft brewery with a massive kids' play garden",
        desc: "A staple of the Riverina. This incredible craft brewery serves famous locally brewed beers and ciders, features a dedicated kids' corner with toys, and has a great outdoor courtyard.",
        kidRating: "9.5/10"
      }
    ],
    wineries: [
      {
        name: "Charles Sturt University Winery",
        highlight: "Scenic vineyard and boutique cellar door overlooking plains",
        desc: "A beautiful, spacious setting where you can sample award-winning regional wines. The surrounding reserve has vast grassy expanses where wild kangaroos often lounge.",
        kidRating: "8.0/10"
      }
    ],
    cafes: [
      {
        name: "Fitzmaurice Cafe",
        highlight: "Sleek specialty espresso bar in a leafy street",
        desc: "Serving the finest specialty coffee in the Riverina. Bright, spacious interiors easily accommodate double strollers, and the staff are incredibly warm and baby-welcoming.",
        kidRating: "8.5/10"
      }
    ],
    entertainment: [
      {
        name: "Wagga Wagga Botanic Gardens & Zoo",
        highlight: "Free animal zoo, model railway, and sensory gardens",
        desc: "A beautiful family complex. Features a free, walk-through animal park with kangaroos, wallabies, and farm animals, beautiful bamboo trails, and an adventure playground.",
        kidRating: "10/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Junee Licorice & Chocolate Factory (Junee)",
        desc: "Located in a massive historic flour mill. Try fresh organic licorice, make your own chocolate wheel, and explore stroller-friendly paths."
      },
      spot2: {
        name: "Coolamon Cheese Factory (Coolamon)",
        desc: "Taste award-winning artisan cheeses made on-site and explore the quiet, beautiful main street of this heritage river-basin country town."
      }
    }
  },
  bowral: {
    id: "bowral",
    type: "primary",
    name: "Bowral",
    state: "NSW",
    tagline: "The Elegant Southern Highlands",
    vibe: "English gardens, boutique homewares, historic estate wineries",
    duration: "2 Nights",
    introduction: "An incredibly elegant escape nestled in the rolling green hills of the Southern Highlands. Bowral features magnificent English-style estate gardens, outstanding cool-climate vineyards, and incredibly cozy, premium country pubs.",
    stats: { distToNext: 180, timeToNext: "2.1h", restStops: 2, vibe: "Highland Estates and Cozy Fireplaces" },
    coordinates: { x: 290, y: 400 },
    accommodation: {
      name: "Milton Park Country House & Spa",
      desc: "A spectacular historic estate set within majestic, award-winning gardens. Huge pathways to push the stroller and serene, five-star family accommodation."
    },
    pubs: [
      {
        name: "The Burrawang Village Hotel (Burrawang)",
        highlight: "Breathtaking country views and historic beer garden",
        desc: "Located 15 mins from Bowral. Boasts what is widely considered NSW's most spectacular country pub view. Sit under the giant oak trees on lush green lawns while you enjoy an early pub lunch.",
        kidRating: "9.5/10"
      }
    ],
    wineries: [
      {
        name: "Bendooley Estate (Berrima)",
        highlight: "Winery inside a legendary book barn with beautiful lake",
        desc: "A dream destination. Features a giant, spectacular bookstore-restaurant with roaring fires, a modern cellar door, and massive grass lawns bordering a beautiful lake.",
        kidRating: "9.5/10"
      },
      {
        name: "Centennial Vineyards",
        highlight: "Grand sandstone estate with expansive courtyard",
        desc: "Stunning, European-style stone winery surrounded by lush grapevines and manicured green pastures. Sip premium Sparkling or Pinot Meunier in their ultra-spacious courtyard.",
        kidRating: "9.0/10"
      }
    ],
    cafes: [
      {
        name: "The Press Shop",
        highlight: "Stunning stationery-shop cafe with blue curved door",
        desc: "One of Australia's most photographed cafes. Excellent micro-lot specialty coffee, beautifully plated farm-gate meals, and a cozy, highly welcoming kid-friendly interior.",
        kidRating: "8.5/10"
      }
    ],
    entertainment: [
      {
        name: "Corbett Gardens",
        highlight: "Magnificent high-country park with giant old trees",
        desc: "The absolute centerpiece of Bowral. Perfectly paved pathways make stroller pushing effort-free beneath spectacular ancient canopy trees and blooming garden beds.",
        kidRating: "9.0/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Fitzroy Falls (Morton National Park)",
        desc: "A breathtaking waterfall view accessible via an easy, completely flat, stroller-friendly wooden boardwalk under lush forest canopy."
      },
      spot2: {
        name: "The Goulburn Big Merino (Goulburn)",
        desc: "A classic road trip rest-stop. Take a photo with 'Rambo' the giant sheep, buy local merino wool keepsakes, and enjoy highly spacious family-room amenities."
      }
    }
  },
  newcastle: {
    id: "newcastle",
    type: "primary",
    name: "Newcastle",
    state: "NSW",
    tagline: "The Coastal Surf and Brew City",
    vibe: "Sleek harbor walkways, historic beaches, world-class craft breweries",
    duration: "2 Nights",
    introduction: "A vibrant city where spectacular beaches meet a rich, industrial-chic heritage. Boasts flat harbor-side boardwalks, an exceptional independent craft beer scene, and incredibly trendy, family-friendly dining.",
    stats: { distToNext: 350, timeToNext: "4.0h", restStops: 4, vibe: "Coastal Heritage and Craft Beer" },
    coordinates: { x: 350, y: 330 },
    accommodation: {
      name: "The Kingsley Crystalbrook",
      desc: "Newcastle's first five-star hotel. A stunningly re-imagined mid-century round-tower offering incredible modern amenities and steps away from the lush Civic Park."
    },
    pubs: [
      {
        name: "Modus Merewether (Modus Operandi)",
        highlight: "Incredible, world-class modern eco-brewery",
        desc: "An architectural masterpiece. Extremely spacious, light-filled, built with rammed earth. Has a dedicated, synthetic-turf kids' play area, baby changing, and amazing tacos and craft beers.",
        kidRating: "10/10"
      },
      {
        name: "FogHorn Brewery",
        highlight: "Industrial-chic warehouse brewery with huge booths",
        desc: "A massive, restored industrial warehouse. Perfect for stroller parking beside their oversized leather booths. Taste fresh craft beers right from the tanks alongside artisan American pizzas.",
        kidRating: "8.5/10"
      }
    ],
    wineries: [
      {
        name: "Inner City Winemakers (Wickham)",
        highlight: "A quirky urban cellar door steps from the harbor",
        desc: "Sip outstanding, locally-made wines in an industrial-chic setting. The hosts are incredibly passionate and welcoming of families making an early afternoon stop.",
        kidRating: "8.0/10"
      }
    ],
    cafes: [
      {
        name: "Mockingbird Cafe",
        highlight: "Fabulous courtyard cafe in historic Hamilton",
        desc: "Exceptional specialty coffee, creative country breakfasts, and a beautiful, cozy garden courtyard. Very pram-friendly with highly caring staff.",
        kidRating: "9.0/10"
      }
    ],
    entertainment: [
      {
        name: "Blackbutt Reserve (Kotara)",
        highlight: "Free wildlife exhibits, boardwalks and duck feeding",
        desc: "A magnificent piece of natural bushland in the city. Features elevated wooden stroller-friendly boardwalks where you can view koalas, wombats, and feed emus.",
        kidRating: "10/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Ricardoes Tomatoes & Strawberries (Sancrox)",
        desc: "Pick your own organic sweet red strawberries at eye-level with your toddler in wheelchair-accessible, highly clean, modern greenhouses."
      },
      spot2: {
        name: "Crowdy Bay National Park headlands",
        desc: "Spot friendly, peaceful eastern grey kangaroos grazing on the lush ocean headland lawns directly adjacent to spectacular golden sands."
      }
    }
  },

  // --- SECONDARY / ALTERNATIVE SWAPPABLE TOWNS ---
  stanthorpe: {
    id: "stanthorpe",
    type: "alternative",
    name: "Stanthorpe",
    state: "QLD",
    tagline: "The Cold-Climate Fruit and Wine Capital",
    vibe: "Granite hills, apple orchards, cheese artisans, cozy log cabins",
    duration: "Alternative to Tenterfield",
    introduction: "Sitting high on the Great Dividing Range, Stanthorpe is QLD's coldest town. Surrounded by spectacular granite boulders, Apple orchards, and boutique vineyards, it's an incredible alternative for food-and-wine lovers.",
    stats: { distToNext: 245, timeToNext: "3.0h", restStops: 2, vibe: "Granite Hills and Country Fireplaces" },
    coordinates: { x: 360, y: 110 },
    accommodation: {
      name: "Granite Belt Retreat & Cabins",
      desc: "Charming timber cabins nestled on 30 private acres of natural bushland, complete with direct access to an on-site craft microbrewery."
    },
    pubs: [
      {
        name: "Granite Belt Brewery",
        highlight: "Timber lodge microbrewery with roaring fires",
        desc: "A beautiful, rustic log-cabin pub. Offers fantastic tasting paddles of their estate-brewed craft beers and hearty, slow-cooked country meals by a cracking stone fireplace.",
        kidRating: "9.0/10"
      }
    ],
    wineries: [
      {
        name: "Balancing Heart Vineyard",
        highlight: "Stunning woodfired pizza and natural heart-shaped rock",
        desc: "Features a beautiful lawn area directly overlooking their vineyard and the famous balancing heart-shaped granite boulder. Highly family-welcoming.",
        kidRating: "9.5/10"
      }
    ],
    cafes: [
      {
        name: "Sutton's Juice Factory & Cidery",
        highlight: "Award-winning apple orchards and famous warm apple pie",
        desc: "A legendary stop. Sip fresh-pressed, 100% pure apple juice (perfect for toddlers) while indulging in their massive, world-famous warm apple pie with spiced ice cream.",
        kidRating: "10/10"
      }
    ],
    entertainment: [
      {
        name: "Granite Belt Christmas Farm",
        highlight: "Meet Santa's reindeer and feed friendly farm animals",
        desc: "A magical experience. Meet and feed deer, miniature goats, sheep, and donkeys, then enjoy a decadent hot chocolate in their boutique barn.",
        kidRating: "10/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Girraween National Park entry",
        desc: "Let your toddler admire massive balancing granite boulders from a flat, safe, wheelchair-accessible parkland trailhead picnic spot."
      },
      spot2: {
        name: "Jennings Country Railway Café",
        desc: "Sip outstanding milkshakes and local tea inside a masterfully restored 1920s train carriage right on the NSW border."
      }
    }
  },
  armidale: {
    id: "armidale",
    type: "alternative",
    name: "Armidale",
    state: "NSW",
    tagline: "The Cathedral City of the North",
    vibe: "Deciduous trees, elegant stone cathedrals, high-country universities",
    duration: "Alternative to Tenterfield",
    introduction: "Armidale is Australia's highest city, blending majestic Victorian-era brick architecture, leafy European trees, and a sophisticated university vibe with rugged gorge country right on its doorstep.",
    stats: { distToNext: 115, timeToNext: "1.4h", restStops: 1, vibe: "High-Altitude Heritage and Parks" },
    coordinates: { x: 360, y: 180 },
    accommodation: {
      name: "Petersons Guesthouse & Winery",
      desc: "Stay in a magnificent, meticulously restored historic manor house surrounded by award-winning vineyards and pristine high-country gardens."
    },
    pubs: [
      {
        name: "The Welder's Dog Brewery (Armidale)",
        highlight: "The original birthplace of New England craft beer",
        desc: "A fantastic, historic brick-lined bar with a highly relaxed lounge vibe. Perfect for a cozy afternoon, very pram accessible, and extremely child-friendly.",
        kidRating: "8.5/10"
      }
    ],
    wineries: [
      {
        name: "Petersons Cool Corner Winery",
        highlight: "Elegant estate with spectacular gardens",
        desc: "Known for their outstanding high-altitude Riesling and Shiraz. Taste premium estate wines on the gorgeous veranda while your child enjoys looking at the garden flowers.",
        kidRating: "8.0/10"
      }
    ],
    cafes: [
      {
        name: "The Goldfish Bowl",
        highlight: "Sensational woodfired bakery and specialty roastery",
        desc: "An incredible bakery where you can watch bread baked in a giant woodfired oven. Outstanding coffee, huge indoor/outdoor space, perfect for baby feeding.",
        kidRating: "9.5/10"
      }
    ],
    entertainment: [
      {
        name: "Curtis Park & Playground",
        highlight: "Sensational modern playground with creek walks",
        desc: "A beautiful, newly built playground complex right in the center of town. Flat paved walkways follow a peaceful creek with plenty of ducks to watch.",
        kidRating: "9.0/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Uralla Town Walk",
        desc: "Stroll with your pram through beautiful tree-shaded pathways, browse local organic sweets, and visit the historic McCrossin's Mill Museum."
      },
      spot2: {
        name: "Gostwyck Chapel (Uralla)",
        desc: "A magnificent 1920s stone church completely blanketed in brilliant ivy, surrounded by a dramatic avenue of ancient elm trees."
      }
    }
  },
  scone: {
    id: "scone",
    type: "alternative",
    name: "Scone",
    state: "NSW",
    tagline: "The Horse Capital of Australia",
    vibe: "Prestigious thoroughbred studs, historic homesteads, volcanic ranges",
    duration: "Alternative to Tamworth",
    introduction: "Nestled in the picturesque Upper Hunter Valley, Scone is surrounded by some of the most famous horse breeding studs in the world. It features scenic mountain views, historic homesteads, and exceptional local baking.",
    stats: { distToNext: 140, timeToNext: "1.7h", restStops: 1, vibe: "Thoroughbred Country and Rolling Hills" },
    coordinates: { x: 320, y: 260 },
    accommodation: {
      name: "Russley Country Homestead",
      desc: "A breathtaking historic farm homestead set on the Hunter River, featuring gorgeous, sprawling gardens and incredibly friendly, personalized country hosts."
    },
    pubs: [
      {
        name: "The Belmore Hotel",
        highlight: "Beautifully renovated classic country pub",
        desc: "Features a fantastic, light-filled family dining room with a great kids' play area, high-quality local steaks, and top-tier Hunter Valley wines on tap.",
        kidRating: "9.0/10"
      }
    ],
    wineries: [
      {
        name: "Two Rivers Wines (Denman - near Scone)",
        highlight: "Scenic vineyard overlooking the Hunter and Goulburn Rivers",
        desc: "A beautiful drive from Scone. This fantastic cellar door offers award-winning Semillon and Shiraz with rolling green lawn tasting areas.",
        kidRating: "8.5/10"
      }
    ],
    cafes: [
      {
        name: "Scone Bistro & Cafe",
        highlight: "Quaint, friendly bakery and café in historic brick cottage",
        desc: "Specializes in incredible, fluffy country scones with homemade jam and double cream. Extremely pram accessible with a lovely garden courtyard.",
        kidRating: "9.0/10"
      }
    ],
    entertainment: [
      {
        name: "Bill Rose Sports Complex & Park",
        highlight: "Expansive green playground bordering a peaceful duck pond",
        desc: "An incredibly beautiful park with plenty of shaded areas, updated playground equipment for toddlers, and beautiful paved walking paths.",
        kidRating: "9.0/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Murrurundi Swing Bridge",
        desc: "A thrilling, historic wooden suspension bridge over a gorgeous tree-lined riverbed with soft picnic grassy fields nearby."
      },
      spot2: {
        name: "Burning Mountain Nature Reserve",
        desc: "Let your toddler view safe geological informational boards about Australia's subterranean coal seam, which has been burning naturally for 6,000 years."
      }
    }
  },
  mudgee: {
    id: "mudgee",
    type: "alternative",
    name: "Mudgee",
    state: "NSW",
    tagline: "The Elegant Artisan Wine Valley",
    vibe: "World-class organic farming, historic brick lanes, family vineyards",
    duration: "Alternative to Dubbo",
    introduction: "An incredibly strong alternative to Dubbo. Mudgee is one of Australia's most celebrated historic wine regions. It boasts beautiful tree-lined heritage streets, sensational artisan food, and incredibly child-friendly farm and winery estates.",
    stats: { distToNext: 125, timeToNext: "1.5h", restStops: 1, vibe: "Artisan Farms and Wine Valley" },
    coordinates: { x: 260, y: 290 },
    accommodation: {
      name: "The Perry Street Hotel",
      desc: "Stunning historic luxury boutique hotel converted from a 19th-century gendarmerie. Perfectly located, highly spacious, and incredibly family-equipped."
    },
    pubs: [
      {
        name: "The Oriental Hotel",
        highlight: "Beautifully restored historic pub with kid-friendly deck",
        desc: "Known to locals as 'The Ori'. Features a magnificent, sprawling deck and secure open courtyard. Pram-friendly, great craft beer taps, and exceptional woodfired pizzas.",
        kidRating: "9.0/10"
      }
    ],
    wineries: [
      {
        name: "Lowe Family Wine Co.",
        highlight: "Certified organic estate with native animal walk",
        desc: "The absolute gold standard for family wineries. Let your toddler meet the resident emus, heritage chickens, and friendly farm dogs along their scenic farm trail, while you enjoy elite biodynamic wines.",
        kidRating: "10/10"
      },
      {
        name: "Burnbrae Wines",
        highlight: "Fabulous Sunday 'Lazy Pizza Afternoon' on the grass",
        desc: "A gorgeous, rustic cellar door. Every Sunday they host pizza afternoons under massive old trees with live acoustic music. Incredibly safe grass areas for babies.",
        kidRating: "9.5/10"
      }
    ],
    cafes: [
      {
        name: "Alby & Esther's",
        highlight: "Enchanting cobblestone vine-shaded courtyard cafe",
        desc: "Tucked down a leafy alleyway. It feels like a secret European courtyard. Unbelievable specialty coffee, local wines, and space to park a pram under the canopy of vines.",
        kidRating: "9.0/10"
      }
    ],
    entertainment: [
      {
        name: "Wallinga Farm Tours",
        highlight: "Guided hands-on interaction with cute sheep and lambs",
        desc: "Just 5 mins from town. Take a private, toddler-safe guided farm tour to feed baby lambs, collect fresh eggs, and sit on a vintage farm tractor.",
        kidRating: "10/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Gulgong Pioneers Museum",
        desc: "A charming, historic goldfields township. Toddlers will love seeing the life-sized old steam carriages, farming tractors, and historic toys."
      },
      spot2: {
        name: "The Drip Gorge Trail (Cooyal)",
        desc: "A relatively short, very flat and shady cliffside trail following a river to spectacular sandstone drippings and rockpools."
      }
    }
  },
  bathurst: {
    id: "bathurst",
    type: "alternative",
    name: "Bathurst",
    state: "NSW",
    tagline: "The Gold Rush and Racing Hub",
    vibe: "Grand Victorian buildings, Mount Panorama, ancient fossil museums",
    duration: "Alternative to Orange",
    introduction: "Australia's oldest inland European settlement. Bathurst combines a fascinating gold-rush heritage and impressive Victorian buildings with the iconic Mount Panorama motor circuit and world-class fossil museums.",
    stats: { distToNext: 245, timeToNext: "2.9h", restStops: 2, vibe: "Victorian Elegance and Racing History" },
    coordinates: { x: 270, y: 350 },
    accommodation: {
      name: "Bishop's Court Estate",
      desc: "An award-winning luxury boutique hotel set within a magnificent 1870 Victorian brick mansion, surrounded by sprawling English-style country gardens."
    },
    pubs: [
      {
        name: "The Oxford Hotel",
        highlight: "Modernized historic pub with a spectacular beer garden",
        desc: "Features a highly spacious, architecturally designed glass bistro that flows out to a sunny, secure outdoor garden courtyard. In incredibly pram-welcoming.",
        kidRating: "9.0/10"
      }
    ],
    wineries: [
      {
        name: "Vale Creek Wines",
        highlight: "Boutique Italian varietals cellar door",
        desc: "Specializes in rare, incredible Italian wine varietals (like Sangiovese and Barbera). Relax on their beautiful terrace and lawn areas overlooking rolling country plains.",
        kidRating: "8.0/10"
      }
    ],
    cafes: [
      {
        name: "The Hub Bathurst",
        highlight: "Lively, modern cafe with a leafy courtyard",
        desc: "Outstanding specialty coffee and local farm-direct breakfast. The sprawling, kid-safe courtyard features plenty of space to park a stroller.",
        kidRating: "9.0/10"
      }
    ],
    entertainment: [
      {
        name: "Australian Fossil and Dinosaur Museum",
        highlight: "Tyrannosaurus Rex skeleton and giant crystal geode",
        desc: "An absolute visual marvel for a young toddler, featuring a massive, real T-Rex skeleton, beautiful dinosaur models, and stunning giant minerals.",
        kidRating: "9.5/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Mount Panorama Driving Loop",
        desc: "Drive standard public road speed limits around the iconic racetrack. Your child will love watching the winding hills and views from the back seat."
      },
      spot2: {
        name: "Chifley Dam Picnic Ground",
        desc: "A beautiful waterfront lake reserve with clean bathrooms, dynamic duck feeding zones, and a gorgeous, grassy shoreline."
      }
    }
  },
  cowra: {
    id: "cowra",
    type: "alternative",
    name: "Cowra",
    state: "NSW",
    tagline: "The Garden of Peace and Vineyards",
    vibe: "Tranquil Japanese gardens, organic vineyards, beautiful Lachlan River",
    duration: "Alternative to Orange",
    introduction: "Cowra is a beautiful, peaceful river town famous for its world-class, authentic Japanese Gardens, amazing organic vineyards, and strong history of friendship. It is an incredibly relaxing, scenic stopover.",
    stats: { distToNext: 130, timeToNext: "1.5h", restStops: 1, vibe: "Tranquil Gardens and Organic Wine" },
    coordinates: { x: 230, y: 370 },
    accommodation: {
      name: "The Vineyard Motel",
      desc: "A boutique motel set directly in the middle of a working vineyard, offering spectacular country views and beautifully manicured rose gardens."
    },
    pubs: [
      {
        name: "The Imperial Hotel",
        highlight: "Friendly historic corner pub with cozy lounge",
        desc: "Known for its outstanding country hospitality. Features an incredibly warm, spacious family-friendly bistro with great kids' options and highchairs.",
        kidRating: "8.5/10"
      }
    ],
    wineries: [
      {
        name: "Windowrie Estate",
        highlight: "Pioneering organic vineyard in a historic mill",
        desc: "One of the region's oldest and finest organic vineyards. Taste exceptional organic wines in their beautifully restored cellar door surrounded by mature gardens.",
        kidRating: "8.5/10"
      }
    ],
    cafes: [
      {
        name: "The Garden Cafe (at Cowra Japanese Gardens)",
        highlight: "Floor-to-ceiling glass overlooking running water",
        desc: "Enjoy specialty coffee and fresh local dining while looking directly over pristine, manicured lawns, running waterfalls, and swimming giant koi fish.",
        kidRating: "9.5/10"
      }
    ],
    entertainment: [
      {
        name: "Cowra Japanese Garden and Cultural Centre",
        highlight: "The Southern Hemisphere's largest Japanese garden",
        desc: "A breathtaking, multi-hectare garden with paved pram trails, giant koi fish that your toddler can feed, running streams, and beautiful birds.",
        kidRating: "10/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Lachlan Valley Railway Heritage",
        desc: "Visit a beautifully kept railway preservation hub. Perfect for toddlers who are fascinated by colorful steam trains and massive iron mechanics."
      },
      spot2: {
        name: "Wyangala Dam Waters",
        desc: "A giant lake oasis surrounded by rolling granite peaks, perfect for a peaceful shoreline picnic blanket rest stop."
      }
    }
  },
  griffith: {
    id: "griffith",
    type: "alternative",
    name: "Griffith",
    state: "NSW",
    tagline: "The Italian Food and Wine Heart",
    vibe: "Rich Italian heritage, boutique orange orchards, massive wine estates",
    duration: "Alternative to Wagga",
    introduction: "An incredibly vibrant alternative to Wagga. Griffith features a massive, rich Italian heritage dating back over a century. Expect incredible authentic Italian bakeries, world-class wineries, and unparalleled culinary experiences.",
    stats: { distToNext: 350, timeToNext: "4.1h", restStops: 4, vibe: "Authentic Italian Culture and Orchards" },
    coordinates: { x: 130, y: 430 },
    accommodation: {
      name: "The Gem Hotel",
      desc: "A stylish, newly designed boutique hotel featuring high-end spacious rooms and an exceptional, award-winning on-site family-friendly restaurant."
    },
    pubs: [
      {
        name: "The Coro Club",
        highlight: "Massive lawn areas and kid-safe playground",
        desc: "A fantastic, modern community hub featuring expansive lawn areas, a secure outdoor playground, great local craft beers, and highly welcoming family service.",
        kidRating: "9.0/10"
      }
    ],
    wineries: [
      {
        name: "Calabria Family Wines",
        highlight: "Tuscan-style villa cellar door with beautiful gardens",
        desc: "Sip outstanding Italian-style wines in a grand European villa. Features beautiful, safe garden pathways for strollers and highly welcoming family hosts.",
        kidRating: "9.0/10"
      },
      {
        name: "De Bortoli Wines (Bilbul)",
        highlight: "Makers of Noble One, with massive gardens",
        desc: "Taste the world-famous sweet Noble One dessert wine in an incredibly beautiful garden setting featuring sprawling green lawns and a children's play area.",
        kidRating: "9.5/10"
      }
    ],
    cafes: [
      {
        name: "Bertoldo's Pasticceria",
        highlight: "Legendary authentic Italian bakery and gelato bar",
        desc: "An absolute institution. Indulge in freshly-made cannoli, authentic Italian breads, outstanding specialty espresso, and delicious toddler-safe gelato.",
        kidRating: "10/10"
      }
    ],
    entertainment: [
      {
        name: "Catania Fruit Salad Farm",
        highlight: "Scenic tractor tours through citrus and nut groves",
        desc: "Take an incredibly fun, toddler-friendly tractor-trailer ride through beautiful working orchards. Pick and taste fresh oranges, prunes, and nuts straight from the trees.",
        kidRating: "10/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Narrandera Koala Reserve",
        desc: "Lush native gum tree forests along the river where your family can walk with the pram and easily spot hundreds of sleepy wild koalas."
      },
      spot2: {
        name: "Leeton Art Deco Main Street",
        desc: "A gorgeous historic town featuring spectacular, colorful Art Deco theaters and heritage parks with clean changing amenities."
      }
    }
  },
  berry: {
    id: "berry",
    type: "alternative",
    name: "Berry",
    state: "NSW",
    tagline: "The Coastal Country Oasis",
    vibe: "Heritage buildings, famous bakeries, award-winning boutique farms",
    duration: "Alternative to Bowral",
    introduction: "Nestled beautifully between green mountain ranges and the sparkling South Coast beaches, Berry is a stunning heritage town featuring beautiful boutique shops, legendary bakeries, and exceptional cool-climate coastal vineyards.",
    stats: { distToNext: 210, timeToNext: "2.4h", restStops: 2, vibe: "Coastal Meadows and Historic Delis" },
    coordinates: { x: 310, y: 410 },
    accommodation: {
      name: "The Berry Headlands or Mt Hay Retreat",
      desc: "Ultra-luxury, peaceful, self-contained country suites perched on a stunning hilltop, complete with private farm trails and spectacular ocean views."
    },
    pubs: [
      {
        name: "The Great Southern Hotel",
        highlight: "Historic 19th-century pub with broad timber veranda",
        desc: "A classic country-meets-coast pub. Extremely welcoming of families, boasting massive open-plan dining verandas and fantastic local craft beer selections.",
        kidRating: "9.0/10"
      }
    ],
    wineries: [
      {
        name: "Mountain Ridge Wines (Coolangatta)",
        highlight: "Exceptional sustainable estate with expansive lawns",
        desc: "A stunning, organic vineyard. Features a superb paddock-to-plate restaurant, a lovely outdoor garden lawn for crawling, and an on-site chicken coop kids love.",
        kidRating: "10/10"
      }
    ],
    cafes: [
      {
        name: "The Garden Berry",
        highlight: "Enchanting all-weather dining courtyard with toys",
        desc: "An incredible social dining hub. Sip fantastic specialty coffee and local beer while resting in their spacious garden courtyard, complete with a dedicated children's toy box.",
        kidRating: "9.5/10"
      },
      {
        name: "The Berry Donut Van",
        highlight: "World-famous hot cinnamon donuts made fresh on-site",
        desc: "An absolute must-stop. Grab a bag of fresh, steaming hot cinnamon donuts made fresh in a legendary 55-year-old vintage travel van and eat them on the park lawns.",
        kidRating: "10/10"
      }
    ],
    entertainment: [
      {
        name: "Shoalhaven Zoo & Adventure Park (Nearby)",
        highlight: "Interact with koalas and wombats on the river cliffs",
        desc: "A short, scenic drive. Spot friendly native animals and let your 1yo experience close-up meets with farm animals, set against spectacular sandstone river cliffs.",
        kidRating: "9.5/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Kangaroo Valley Historic Bridge",
        desc: "Drive over Hampden Bridge, Australia's oldest suspension bridge, and buy amazing organic fudge in Kangaroo Valley's tree-shaded main street."
      },
      spot2: {
        name: "Fitzroy Falls Rainforest Loop",
        desc: "A completely flat, rainforest sensory path looking down into high mountain gorges. Very tranquil for pram rolling."
      }
    }
  },
  huntervalley: {
    id: "huntervalley",
    type: "alternative",
    name: "Hunter Valley",
    state: "NSW",
    tagline: "Australia's Oldest Wine Region",
    vibe: "World-class Semillon, massive resort gardens, petting farms",
    duration: "Alternative to Newcastle",
    introduction: "If you prefer rolling vine-covered valleys over coastal Newcastle, the Hunter Valley (Pokolbin) is the ultimate substitute. It is highly optimized for young families, boasting resort-style petting zoos and sprawling cellar doors.",
    stats: { distToNext: 330, timeToNext: "3.8h", restStops: 3, vibe: "Rolling Vineyards and Family Resorts" },
    coordinates: { x: 330, y: 310 },
    accommodation: {
      name: "Crowne Plaza Hunter Valley Resort",
      desc: "Features a spectacular, secure family water park, specialized children's play club, huge rolling grass gardens, and modern self-contained apartments."
    },
    pubs: [
      {
        name: "Harrigan's Irish Pub",
        highlight: "Bustling pub with massive, scenic outdoor courtyard",
        desc: "A landmark family pub. Features beautiful green outdoor dining spaces, live acoustic music, a spacious playground, and fantastic craft beer options.",
        kidRating: "9.5/10"
      }
    ],
    wineries: [
      {
        name: "Scarborough Wine Co.",
        highlight: "Cellar door with massive wooden toy boxes and hula hoops",
        desc: "The absolute best winery for young families. Taste world-class Chardonnay while sitting in comfortable deck chairs on the lawn. They provide kids' toys, chalkboards, and coloring kits.",
        kidRating: "10/10"
      },
      {
        name: "Tulloch Wines",
        highlight: "Artisan wine tastings paired with a custom junior tasting",
        desc: "Offers unique 'Junior Tastings' (healthy juice and treat pairings) so your toddler can feel included at the table while you taste outstanding Semillon and Shiraz.",
        kidRating: "9.5/10"
      }
    ],
    cafes: [
      {
        name: "The Hunter Valley Smelly Cheese Shop",
        highlight: "Incredible local cheeses, gelato and spacious deli deck",
        desc: "A gourmet paradise. Grab outstanding specialty coffee, a massive local cheese platter, and let your toddler try some delicious, fresh house-made gelato.",
        kidRating: "9.0/10"
      }
    ],
    entertainment: [
      {
        name: "Hunter Valley Gardens & Aqua Golf",
        highlight: "Massive sensory gardens and storybook character paths",
        desc: "Walk through giant, beautifully designed thematic gardens. Toddlers will love the Storybook Garden, featuring life-sized statues of Humpty Dumpty and Alice in Wonderland.",
        kidRating: "10/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Wollombi Historic Village",
        desc: "Stroll along historic timber lanes and sample famous 'Dr Jurd's Jungle Juice' inside a historic stone tavern with spectacular grass gardens."
      },
      spot2: {
        name: "Broke Fordwich Vineyard Trails",
        desc: "A quieter, incredibly tranquil pocket of the Hunter Valley featuring massive organic olive groves and alpacas roaming adjacent lawns."
      }
    }
  },

  // --- EXTENDED STAY COASTAL TOWNS (NEWCASTLE TO BRISBANE PACIFIC HWY) ---
  portmacquarie: {
    id: "portmacquarie",
    type: "coastal",
    name: "Port Macquarie",
    state: "NSW",
    tagline: "The Koala and Coastal Sanctuary",
    vibe: "Dolphin-filled rivers, pristine beaches, world-renowned koala hospital",
    duration: "Recommended 2-3 Nights Stay",
    introduction: "Port Macquarie (often called Port) is a premier coastal destination where the Hastings River meets the Pacific Ocean. Perfect for multi-night stops, it boasts incredibly flat stroller boardwalks, koala sanctuaries, and a fantastic craft brewing scene.",
    stats: { distToNext: 155, timeToNext: "1.8h", restStops: 2, vibe: "Riverside Boardwalks and Sandy Beaches" },
    coordinates: { x: 400, y: 230 },
    accommodation: {
      name: "Sails Port Macquarie by Rydges",
      desc: "A stunning, coastal-luxe waterfront resort. Features beautiful flat pram-walkways along the marina, private beach areas, and gorgeous family suites."
    },
    pubs: [
      {
        name: "The Local Flynn's Beach",
        highlight: "Massive, modern family sports-bar and leafy beer garden",
        desc: "Steps from Flynn's beach. Features a spectacular, fully enclosed leafy outdoor beer garden, incredibly pram-accessible seating, and superb gourmet pub grub.",
        kidRating: "9.0/10"
      },
      {
        name: "Moorebeer Brewing Co.",
        highlight: "Vibrant, family-owned local craft brewery",
        desc: "A highly relaxed independent brewery featuring 17 craft beers on tap. Has a very welcoming, child-friendly atmosphere, spacious concrete corridors, and board games.",
        kidRating: "8.5/10"
      }
    ],
    wineries: [
      {
        name: "Bago Maze and Winery (Wauchope)",
        highlight: "Giant, majestic hedge maze and rolling grassy slopes",
        desc: "Located 15 mins inland. Features a world-class, massive hedge maze that toddlers love walking through, and a high-end cellar door with sweeping vineyards.",
        kidRating: "10/10"
      }
    ],
    cafes: [
      {
        name: "The Sandbox Flynn's Beach",
        highlight: "Cafe located directly on the sand with ocean views",
        desc: "Sip outstanding specialty coffee while sitting directly above the beach. Let your toddler play safely in the sand right beside your comfortable table.",
        kidRating: "10/10"
      }
    ],
    entertainment: [
      {
        name: "The Port Macquarie Koala Hospital",
        highlight: "The world's first dedicated wild koala hospital",
        desc: "A beautiful, free-entry sanctuary. Take your toddler along flat, elevated stroller-friendly wooden boardwalks to view recovering wild koalas being cared for.",
        kidRating: "9.5/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Nambucca Heads V-Wall (Nambucca)",
        desc: "Admire hundreds of beautifully hand-painted sea rocks along a completely flat, stroller-friendly beachfront breakwater walk."
      },
      spot2: {
        name: "Bellingen River Reserve",
        desc: "A lush, green picnic ground shaded by towering eucalyptus canopy trees, ideal for a quiet afternoon diaper swap and nap break."
      }
    }
  },
  coffsharbour: {
    id: "coffsharbour",
    type: "coastal",
    name: "Coffs Harbour",
    state: "NSW",
    tagline: "The Coast and Big Banana Adventure",
    vibe: "Majestic marine reserves, historic wooden jetties, giant banana farms",
    duration: "Recommended 1-2 Nights Stay",
    introduction: "Coffs Harbour is a spectacular coastal city where the Great Dividing Range meets the sea. Famous for its pristine beaches, a historic wooden timber jetty, marine sanctuaries, and the legendary Big Banana amusement park.",
    stats: { distToNext: 135, timeToNext: "1.6h", restStops: 1, vibe: "Marine Jetties and Banana Plantations" },
    coordinates: { x: 410, y: 180 },
    accommodation: {
      name: "Pacific Bay Resort",
      desc: "Sprawling, 100-acre tropical family resort. Features flat, beautiful pram-friendly lagoon walks, pristine pools, and large self-contained family apartments."
    },
    pubs: [
      {
        name: "The Hoey Moey",
        highlight: "Iconic beachside pub with massive grass beer garden",
        desc: "The only pub in Coffs with direct beach access. Features a massive, secure grassy backyard with picnic tables where your toddler can play while you enjoy live acoustic music.",
        kidRating: "9.5/10"
      },
      {
        name: "King Tide Brewing",
        highlight: "Sleek, modern craft brewery in the heart of town",
        desc: "A gorgeous, newly designed family-friendly brewery. Boasts highly spacious indoor/outdoor tables, dedicated kids' activity kits, and exceptional local woodfired dining.",
        kidRating: "9.0/10"
      }
    ],
    wineries: [
      {
        name: "Two Tails Wines (Nana Glen)",
        highlight: "Spectacular hinterland vineyard with petting farm",
        desc: "A short, scenic drive into the Coffs hinterland. Taste award-winning wines while your toddler meets friendly resident alpacas and peacocks on the lawn.",
        kidRating: "9.5/10"
      }
    ],
    cafes: [
      {
        name: "The Supply Specialty Coffee (Jetty)",
        highlight: "Industrial-chic cafe with top-tier specialty roast",
        desc: "Excellent, expert-level specialty coffee and gourmet local breakfasts. Highly spacious interiors make stroller parking and infant dining a breeze.",
        kidRating: "8.5/10"
      }
    ],
    entertainment: [
      {
        name: "The Big Banana Fun Park",
        highlight: "Australia's most iconic giant fruit attraction",
        desc: "Take a photo with the giant banana, explore the beautiful tropical banana plantation paths, and let your toddler try delicious, fresh banana ice cream.",
        kidRating: "9.5/10"
      },
      {
        name: "Muttonbird Island Nature Walk",
        highlight: "Elevated ocean boardwalk with wild birds and whales",
        desc: "Features a spectacular, completely paved elevated stroller pathway crossing the ocean to a volcanic island sanctuary. Spot nesting seabirds and dolphins.",
        kidRating: "9.0/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Maclean Scottish Village",
        desc: "Walk along beautiful riverbanks, spot tartan-painted street poles, and grab delicious freshly baked pastries at the local bakeries."
      },
      spot2: {
        name: "Harwood Bridge Picnic Grounds",
        desc: "Sit at beautifully shaded grassy tables directly beside the spectacular Clarence River under the giant historic bridge columns."
      }
    }
  },
  yamba: {
    id: "yamba",
    type: "coastal",
    name: "Yamba",
    state: "NSW",
    tagline: "The Relaxed Surf and Seafood Haven",
    vibe: "Iconic ocean-cliff pubs, pristine rivers, legendary fresh prawns",
    duration: "Recommended 2 Nights Stay",
    introduction: "Often compared to Byron Bay from thirty years ago, Yamba is an incredibly relaxed surf town situated at the mouth of the Clarence River. Famous for having one of the world's most spectacular ocean-cliff pubs, pristine beaches, and world-class local seafood.",
    stats: { distToNext: 120, timeToNext: "1.4h", restStops: 1, vibe: "Slow Coastal Vibe and Giant Prawns" },
    coordinates: { x: 420, y: 130 },
    accommodation: {
      name: "The Sands Resort Yamba",
      desc: "Sensational, self-contained beachfront apartments located directly on Pippi Beach, offering spacious layouts and direct stroller access to the sand."
    },
    pubs: [
      {
        name: "The Pacific Hotel",
        highlight: "Spectacular, world-renowned ocean cliff-edge pub",
        desc: "Perched majestically on the cliffs overlooking Main Beach. Sit on the family-welcoming veranda and watch dolphins surf below while you enjoy cold craft beers and fresh seafood.",
        kidRating: "9.0/10"
      },
      {
        name: "Yamba Shores Tavern",
        highlight: "Waterfront tavern with massive playground and fish feeding",
        desc: "Located right on the Clarence River. Features a massive, secure outdoor playground, arcade games, and a private jetty where your toddler can feed friendly wild fish.",
        kidRating: "10/10"
      },
      {
        name: "Sanctus Brewing Co.",
        highlight: "Spacious country craft brewery with rolling lawns",
        desc: "A stunning, boutique brewery located in a bushland setting. Features a massive, safe outdoor grass field, bean bags, giant games, and outstanding woodfired pizzas.",
        kidRating: "9.5/10"
      }
    ],
    wineries: [
      {
        name: "Yamba Distilling Co.",
        highlight: "Casual outdoor grassy gin and craft spirit garden",
        desc: "Taste award-winning craft gin and botanical spirits in a highly relaxed, shady outdoor garden. Pram friendly, offering delicious local cheese platters.",
        kidRating: "8.0/10"
      }
    ],
    cafes: [
      {
        name: "Pinewood Cafe",
        highlight: "Cozy local favorite beside the park with elite coffee",
        desc: "Located directly adjacent to a beautiful, shady children's park. Sip outstanding local coffee while your toddler enjoys a play on the swings.",
        kidRating: "9.5/10"
      }
    ],
    entertainment: [
      {
        name: "Clarence River Ferries (Yamba to Iluka)",
        highlight: "Relaxing, toddler-friendly river ferry cruise",
        desc: "Board the charming heritage timber ferry for a calm-water river cruise to the peaceful fishing village of Iluka. Great chance to spot river dolphins.",
        kidRating: "9.0/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Tropical Fruit World",
        desc: "Ride an incredibly fun tractor-trailer tour through expansive orchards to touch, smell, and taste exotic fresh fruits from across the globe."
      },
      spot2: {
        name: "Kingscliff Foreshore Playground",
        desc: "A stunningly updated ocean-side parklands system with soft rubber safety flooring and gorgeous shaded BBQ lunch shelters."
      }
    }
  },
  byronbay: {
    id: "byronbay",
    type: "coastal",
    name: "Byron Bay and Bangalow",
    state: "NSW",
    tagline: "The Bohemian Hinterland and Beaches",
    vibe: "Lush macadamia farms, crystal sanctuaries, chic coastal dining",
    duration: "Recommended 2-3 Nights Stay",
    introduction: "Before heading back to Brisbane, spend a few nights exploring Byron Bay and its historic, lush hinterland town of Bangalow. It is an absolute hub for organic food, artisan farming, world-famous beaches, and highly elegant kid-friendly breweries.",
    stats: { distToNext: 165, timeToNext: "1.9h", restStops: 2, vibe: "Bohemian Coast and Macadamia Hills" },
    coordinates: { x: 430, y: 100 },
    accommodation: {
      name: "Elements of Byron Resort",
      desc: "A world-class, five-star beachfront eco-resort featuring organic walking trails, a stunning family lagoon pool, and spacious luxury forest villas."
    },
    pubs: [
      {
        name: "The Farm Byron Bay (Three Blue Ducks)",
        highlight: "An incredible 80-acre working farm and dining hub",
        desc: "An absolute MUST-VISIT for families. Let your toddler meet heritage pigs, highland cows, and organic chickens. Enjoy world-class dining by Three Blue Ducks on massive, shady picnic lawns.",
        kidRating: "10/10"
      },
      {
        name: "Stone & Wood Brewery (Byron Bay)",
        highlight: "Sleek, massive industrial-chic brewery with lawn",
        desc: "A gorgeous, newly designed brewery in the Arts Industrial Estate. Outstanding beers, massive open spaces for prams, dedicated change rooms, and a great kid-welcoming vibe.",
        kidRating: "9.5/10"
      }
    ],
    wineries: [
      {
        name: "Cape Byron Distillery (McLeod's Shoot)",
        highlight: "Distillery set in a stunning restored rainforest",
        desc: "Taste award-winning botanical Brookie's Gin. Take a gentle, guided toddler-friendly stroll through their spectacular, newly restored subtropical rainforest.",
        kidRating: "8.5/10"
      }
    ],
    cafes: [
      {
        name: "Woods Cafe (Bangalow)",
        highlight: "Enchanting garden cafe tucked inside historic town",
        desc: "A bohemian sanctuary serving organic local coffee and incredible wellness bowls. Pram accessible, featuring a highly relaxing courtyard surrounded by lush ferns.",
        kidRating: "9.0/10"
      }
    ],
    entertainment: [
      {
        name: "Crystal Castle & Shambhala Gardens",
        highlight: "Giant, sparkling crystals and tranquil botanical walks",
        desc: "Tucked into the lush hinterland. Features the world's tallest sparkling crystal geode towers, beautiful peaceful gardens, and flat, pram-accessible walking paths.",
        kidRating: "9.5/10"
      }
    ],
    inBetween: {
      spot1: {
        name: "Gold Coast Broadwater Parklands",
        desc: "The ultimate toddler playground along Southport marine basin. Has massive splash-pad water zones and incredibly smooth pram concrete loops."
      },
      spot2: {
        name: "Coomera Local Farm Gates",
        desc: "Stop directly at roadside farm gates to pick up organic honey, direct-picked strawberries, and ripe avocados on your final leg home."
      }
    }
  }
};

// Initial default route sequence of town IDs
const defaultRoute = [
  "brisbane",
  "tenterfield",
  "tamworth",
  "dubbo",
  "orange",
  "wagga",
  "bowral",
  "newcastle",
  "portmacquarie",
  "coffsharbour",
  "yamba",
  "byronbay",
  "brisbane" // Loop back to start
];

export default function App() {
  const [selectedTownId, setSelectedTownId] = useState("brisbane");
  const [activeRoute, setActiveRoute] = useState(defaultRoute);
  const [filterType, setFilterType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [userNotebook, setUserNotebook] = useState([]);
  const [viewMode, setViewMode] = useState("details"); // details, comparative, survival-guide
  const [customDays, setCustomDays] = useState({
    brisbane: 1, tenterfield: 2, tamworth: 2, dubbo: 2, orange: 2, wagga: 1, bowral: 2, newcastle: 2, portmacquarie: 3, coffsharbour: 1, yamba: 2, byronbay: 2
  });

  // Calculate dynamic overall trip stats based on current activeRoute selection
  const tripStats = useMemo(() => {
    let totalDist = 0;
    let totalTimeDecimal = 0;
    let totalStops = 0;
    let totalDays = 0;

    activeRoute.forEach((townId, index) => {
      const town = locationsData[townId];
      if (town && index < activeRoute.length - 1) {
        totalDist += town.stats.distToNext || 0;
        // Parse "3.2h" into 3.2
        const hours = parseFloat(town.stats.timeToNext) || 0;
        totalTimeDecimal += hours;
        totalStops += town.stats.restStops || 0;
      }
      if (town && index < activeRoute.length) {
        // Count days (prevent double counting starting and returning brisbane if duplicates)
        if (index === 0 || townId !== "brisbane") {
          totalDays += customDays[townId] || 0;
        }
      }
    });

    return {
      distance: totalDist,
      time: totalTimeDecimal.toFixed(1) + " hrs",
      stops: totalStops,
      days: totalDays
    };
  }, [activeRoute, customDays]);

  // Handle swapping a town in the active route
  const handleSwapTown = (targetIndex, newTownId) => {
    const updated = [...activeRoute];
    updated[targetIndex] = newTownId;
    setActiveRoute(updated);
    setSelectedTownId(newTownId);
  };

  // Add/remove items from user personal notebook
  const toggleNotebook = (itemTitle, category, townName) => {
    const key = `${townName}-${itemTitle}`;
    if (userNotebook.includes(key)) {
      setUserNotebook(userNotebook.filter(k => k !== key));
    } else {
      setUserNotebook([...userNotebook, key]);
    }
  };

  // Filter towns matching search query and type filters
  const filteredTownsList = useMemo(() => {
    return Object.values(locationsData).filter(town => {
      const matchesSearch = town.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            town.tagline.toLowerCase().includes(searchQuery.toLowerCase());
      if (filterType === "all") return matchesSearch;
      if (filterType === "primary") return town.type === "primary" && matchesSearch;
      if (filterType === "alternative") return town.type === "alternative" && matchesSearch;
      if (filterType === "coastal") return town.type === "coastal" && matchesSearch;
      return matchesSearch;
    });
  }, [searchQuery, filterType]);

  const selectedTown = locationsData[selectedTownId];

  // Helper to get alternatives for any given primary town
  const getAlternativesForTown = (townId) => {
    if (townId === "tenterfield") return ["stanthorpe", "armidale"];
    if (townId === "tamworth") return ["scone"];
    if (townId === "dubbo") return ["mudgee"];
    if (townId === "orange") return ["bathurst", "cowra"];
    if (townId === "wagga") return ["griffith"];
    if (townId === "bowral") return ["berry"];
    if (townId === "newcastle") return ["huntervalley"];
    return [];
  };

  // Dynamically calculate the next stop depending on active route choices
  const nextTownName = useMemo(() => {
    const currentIndex = activeRoute.indexOf(selectedTownId);
    if (currentIndex !== -1 && currentIndex < activeRoute.length - 1) {
      const nextTownId = activeRoute[currentIndex + 1];
      return locationsData[nextTownId]?.name || "your next destination";
    }
    return "your next destination";
  }, [activeRoute, selectedTownId]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-12">
      {/* HEADER BAR */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-emerald-600 p-2 rounded-xl text-white">
            <Compass className="w-6 h-6 animate-spin" style={{ animationDuration: '15s' }} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
              East Australia Family Loop <span className="text-xs bg-emerald-100 text-emerald-800 font-semibold px-2.5 py-0.5 rounded-full">Toddler Edition</span>
            </h1>
            <p className="text-xs text-slate-500">Premium food, beer, wine and farm experiences starting from Brisbane</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center space-x-2 text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg">
            <Calendar className="w-4 h-4 text-emerald-600" />
            <span>Optimal Seasons: <b>Autumn and Spring</b></span>
          </div>
          <button 
            onClick={() => setViewMode(viewMode === "survival-guide" ? "details" : "survival-guide")}
            className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition"
          >
            <Baby className="w-4 h-4" />
            <span>{viewMode === "survival-guide" ? "View Road Map" : "Toddler Survival Guide"}</span>
          </button>
        </div>
      </header>

      {/* TRIP METRICS BANNER */}
      <section className="bg-slate-900 text-white py-4 px-6 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-between text-center md:text-left">
          <div className="flex items-center space-x-3">
            <Navigation className="w-8 h-8 text-emerald-400" />
            <div>
              <p className="text-xs text-slate-400 tracking-wider uppercase font-semibold">Your Custom Route</p>
              <div className="text-sm font-bold text-emerald-100 flex flex-wrap gap-1">
                {activeRoute.map((id, idx) => (
                  <span key={`${id}-${idx}`}>
                    {locationsData[id]?.name}
                    {idx < activeRoute.length - 1 && " ➔ "}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex gap-6 justify-center md:justify-end flex-wrap">
            <div className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700 min-w-[90px]">
              <span className="block text-xs text-slate-400">Total Distance</span>
              <strong className="text-lg text-emerald-400">{tripStats.distance} km</strong>
            </div>
            <div className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700 min-w-[90px]">
              <span className="block text-xs text-slate-400">Est. Driving</span>
              <strong className="text-lg text-emerald-400">{tripStats.time}</strong>
            </div>
            <div className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700 min-w-[90px]">
              <span className="block text-xs text-slate-400">Rec. Rest Stops</span>
              <strong className="text-lg text-emerald-400">{tripStats.stops} Stops</strong>
            </div>
            <div className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700 min-w-[90px]">
              <span className="block text-xs text-slate-400">Nights Planned</span>
              <strong className="text-lg text-yellow-400">{tripStats.days} Nights</strong>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN LAYOUT CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 mt-6">
        
        {viewMode === "survival-guide" ? (
          /* TODDLER SURVIVAL GUIDE & PACKING LIST VIEW */
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center space-x-3 border-b border-slate-100 pb-4 mb-6">
              <Baby className="w-8 h-8 text-emerald-600" />
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Toddler Survival Guide & Packing List</h2>
                <p className="text-sm text-slate-500">Expert tips, packing checklists, and diaper stop strategy for an outstanding trip with a 1-year-old</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* SURVIVAL TIPS */}
              <div className="bg-emerald-50/50 rounded-xl p-5 border border-emerald-100">
                <h3 className="text-lg font-bold text-emerald-900 flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-emerald-700" /> Professional Road Trip Tips
                </h3>
                <ul className="space-y-3.5 text-sm text-emerald-950">
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><b>The 2-Hour Rule:</b> Plan driving legs around morning nap times. Never drive more than 2 hours without a 30-minute play and stretch stop.</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><b>Fenced Parks are Gold:</b> Every country town on this route has a designated fenced playground. Use the local park recommendations to burn energy!</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><b>Waterfront Walks:</b> For fussier moments, park the car, set up the pram, and take a long flat riverside or coastal walk (ideal in Newcastle, Yamba, and Dubbo).</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><b>Winery Etiquette:</b> Book lunch tastings early (11:30 AM). Lay a picnic rug down on the winery lawns with a baby-safe toy tray and let them stretch safely.</span>
                  </li>
                </ul>
              </div>

              {/* CHECKLIST: ROAD GEAR */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-3">
                  <Navigation className="w-5 h-5 text-slate-700" /> Essential Packing Checklists
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">Road Gear and Sleeping</h4>
                    <div className="space-y-2 text-sm text-slate-700">
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>Lightweight, easy-fold pram (running/compact)</span>
                      </label>
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>Travel cot with cozy familiar sheets</span>
                      </label>
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>In-car back seat mirror and side window shades</span>
                      </label>
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>White noise machine (battery-powered for cot/car)</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">Dining and Sanitizing</h4>
                    <div className="space-y-2 text-sm text-slate-700">
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>Portable highchair harness strap</span>
                      </label>
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>Silicone catch-all bibs and baby utensils</span>
                      </label>
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>Insulated food jars and snack boxes</span>
                      </label>
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>Eco-friendly baby wipes and water spray bottles</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* HEALTH & ENTERTAINMENT */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-3">
                  <Heart className="w-5 h-5 text-red-500" /> Comfort and Safety Gear
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">Health and Hygiene</h4>
                    <div className="space-y-2 text-sm text-slate-700">
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>Infant paracetamol and teething gel</span>
                      </label>
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>Baby-safe SPF 50+ sunscreen and sun hats</span>
                      </label>
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>Waterproof outdoor picnic rugs</span>
                      </label>
                      <label className="flex items-center space-x-2.5">
                        <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4" />
                        <span>Wet bag for damp clothes/swimwear</span>
                      </label>
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-200 text-xs text-yellow-800 flex gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span><b>Remember:</b> High-country areas like Tenterfield, Armidale, and Bowral drop in temperature drastically at night. Pack layered thermals and insulated sleeping suits!</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <button 
                onClick={() => setViewMode("details")}
                className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-6 py-3 rounded-xl transition inline-flex items-center gap-2"
              >
                Back to Interactive Road Map <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* PRIMARY DETAILED WORKSPACE */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LEFT COLUMN: INTERACTIVE ENGINE & MAP (5 COLS) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-4">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <Map className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-bold text-slate-900 text-sm">Interactive Map Route</h3>
                </div>
                <div className="text-xs text-slate-500 font-medium">Click nodes to view local secrets</div>
              </div>

              {/* MAP VISUAL RENDERER */}
              <div className="relative bg-slate-100 rounded-xl overflow-hidden border border-slate-200 flex flex-col items-center justify-center p-3 shadow-inner">
                {/* Visual state toggle */}
                <div className="absolute top-2 left-2 z-10 flex flex-col gap-1 text-[10px] bg-white/95 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-slate-200">
                  <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"></span><b>Primary</b> Active</div>
                  <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-orange-400 inline-block"></span><b>Alternative</b> Swaps</div>
                  <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span><b>Coastal</b> Multi-Night</div>
                </div>

                <svg viewBox="100 20 370 450" className="w-full h-[360px] md:h-[420px] transition-all">
                  {/* Outer boundaries / State guide markers */}
                  <text x="360" y="40" className="text-[10px] font-bold fill-slate-400">QLD</text>
                  <text x="340" y="160" className="text-[10px] font-bold fill-slate-400">NSW</text>

                  {/* Dynamic path drawn between currently active locations */}
                  <path 
                    d={`M ${activeRoute.map(townId => `${locationsData[townId]?.coordinates?.x || 0} ${locationsData[townId]?.coordinates?.y || 0}`).join(' L ')} Z`}
                    fill="none"
                    stroke="#059669"
                    strokeWidth="3"
                    strokeDasharray="4,4"
                    className="animate-pulse"
                  />

                  {/* Draw secondary/alternative connector lines to show where they connect */}
                  {Object.values(locationsData).filter(t => t.type === "alternative").map((altTown) => {
                    const primaryParentId = altTown.id === "stanthorpe" || altTown.id === "armidale" ? "tenterfield" :
                                            altTown.id === "scone" ? "tamworth" :
                                            altTown.id === "mudgee" ? "dubbo" :
                                            altTown.id === "bathurst" || altTown.id === "cowra" ? "orange" :
                                            altTown.id === "griffith" ? "wagga" :
                                            altTown.id === "berry" ? "bowral" :
                                            altTown.id === "huntervalley" ? "newcastle" : null;
                    if (!primaryParentId) return null;
                    const primary = locationsData[primaryParentId];
                    return (
                      <line 
                        key={altTown.id}
                        x1={primary.coordinates.x} y1={primary.coordinates.y}
                        x2={altTown.coordinates.x} y2={altTown.coordinates.y}
                        stroke="#fb923c"
                        strokeWidth="1"
                        strokeDasharray="2,2"
                      />
                    );
                  })}

                  {/* Interactive Nodes */}
                  {Object.values(locationsData).map((town) => {
                    const isActive = activeRoute.includes(town.id);
                    const isSelected = selectedTownId === town.id;
                    
                    let color = "#10b981"; // Primary active color
                    if (town.type === "alternative") color = "#fb923c"; // Orange alternative
                    if (town.type === "coastal") color = "#3b82f6"; // Coastal stays
                    
                    return (
                      <g 
                        key={town.id} 
                        className="cursor-pointer group transition" 
                        onClick={() => setSelectedTownId(town.id)}
                      >
                        {/* Hover halo */}
                        <circle 
                          cx={town.coordinates.x} 
                          cy={town.coordinates.y} 
                          r={isSelected ? 10 : 6} 
                          fill={color} 
                          opacity={isSelected ? 0.4 : 0.1}
                          className="group-hover:opacity-60 transition"
                        />
                        {/* Center dot */}
                        <circle 
                          cx={town.coordinates.x} 
                          cy={town.coordinates.y} 
                          r={isSelected ? 6 : 4} 
                          fill={color}
                          stroke="#ffffff"
                          strokeWidth={isSelected ? 2 : 1}
                        />
                        {/* Town label text overlay */}
                        <text 
                          x={town.coordinates.x + 8} 
                          y={town.coordinates.y + 3} 
                          className={`text-[8px] md:text-[9px] font-bold ${isSelected ? 'fill-slate-950 font-extrabold' : 'fill-slate-600'} select-none`}
                        >
                          {town.name} {isActive && "✓"}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                
                {/* Map Action hint */}
                <div className="w-full text-center text-[11px] text-slate-500 font-medium mt-1 bg-white py-1 rounded-md border border-slate-200">
                  🗺️ <b>Tip:</b> Alternate roads let you bypass highways for stunning countryside!
                </div>
              </div>

              {/* ROUTE LEG MANAGER / SWAP ENGINE */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-bold text-slate-500">Customize Your Route Legs</span>
                  <button 
                    onClick={() => setActiveRoute(defaultRoute)}
                    className="text-xs text-emerald-600 font-semibold hover:text-emerald-700 flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Reset Default
                  </button>
                </div>

                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {/* Leg 1: Brisbane (Locked start) */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-[10px]">1</span>
                      <div>
                        <strong className="block text-slate-900">Brisbane (QLD)</strong>
                        <span className="text-[10px] text-slate-500">Starting Point</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Locked</span>
                  </div>

                  {/* Dynamic Legs based on the main route */}
                  {activeRoute.map((townId, index) => {
                    // Skip start/end Brisbane for swappable elements
                    if (index === 0 || index === activeRoute.length - 1) return null;
                    const town = locationsData[townId];
                    const alternatives = getAlternativesForTown(townId);

                    return (
                      <div 
                        key={`${townId}-${index}`} 
                        className={`border rounded-xl p-3 flex flex-col gap-2 transition ${selectedTownId === townId ? 'border-emerald-500 bg-emerald-50/20' : 'border-slate-200 bg-white'}`}
                      >
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setSelectedTownId(townId)}>
                            <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-[10px]">
                              {index + 1}
                            </span>
                            <div>
                              <strong className="block text-slate-900 hover:underline">{town?.name}</strong>
                              <span className="text-[10px] text-slate-500 capitalize">{town?.type} Stop</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            {/* Length/Duration controls */}
                            <div className="flex items-center space-x-1 bg-slate-100 rounded px-1.5 py-0.5">
                              <Clock className="w-3 h-3 text-slate-500" />
                              <select 
                                value={customDays[townId] || 0}
                                onChange={(e) => setCustomDays({ ...customDays, [townId]: parseInt(e.target.value) })}
                                className="bg-transparent text-[10px] font-bold text-slate-700 focus:outline-none border-none p-0 cursor-pointer"
                              >
                                {[0, 1, 2, 3, 4, 5].map(d => (
                                  <option key={d} value={d}>{d} Nights</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>

                        {/* If town has alternate options, show swapper buttons */}
                        {alternatives.length > 0 && (
                          <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex flex-wrap items-center justify-between gap-1 text-[11px]">
                            <span className="text-[10px] text-slate-500 font-bold uppercase flex items-center gap-0.5"><Sparkles className="w-3 h-3 text-orange-400" /> Swap For:</span>
                            <div className="flex gap-1.5">
                              {alternatives.map(altId => {
                                const alt = locationsData[altId];
                                return (
                                  <button
                                    key={altId}
                                    onClick={() => handleSwapTown(index, altId)}
                                    className="bg-orange-100/80 hover:bg-orange-200 text-orange-800 text-[10px] font-bold px-2 py-1 rounded transition border border-orange-200"
                                  >
                                    {alt?.name}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        
                        {/* If currently swapped, allow swapping back to primary */}
                        {town?.type === "alternative" && (
                          <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-center justify-between text-[11px]">
                            <span className="text-[10px] text-orange-600 font-semibold">Custom Swap Active</span>
                            <button
                              onClick={() => {
                                // Find parent primary for this alternative
                                let primaryId = "";
                                if (townId === "stanthorpe" || townId === "armidale") primaryId = "tenterfield";
                                else if (townId === "scone") primaryId = "tamworth";
                                else if (townId === "mudgee") primaryId = "dubbo";
                                else if (townId === "bathurst" || townId === "cowra") primaryId = "orange";
                                else if (townId === "griffith") primaryId = "wagga";
                                else if (townId === "berry") primaryId = "bowral";
                                else if (townId === "huntervalley") primaryId = "newcastle";
                                
                                if (primaryId) handleSwapTown(index, primaryId);
                              }}
                              className="text-emerald-700 font-bold hover:underline"
                            >
                              Reset Primary Leg
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SEARCH & GLOBAL LIST COMPACT FILTER */}
              <div className="space-y-2 border-t border-slate-100 pt-3">
                <span className="text-xs uppercase tracking-wider font-bold text-slate-500">Quick Town Directory</span>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
                    <input 
                      type="text" 
                      placeholder="Search towns..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <select 
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 focus:outline-none"
                  >
                    <option value="all">All Stops</option>
                    <option value="primary">Primary Loop</option>
                    <option value="alternative">Alternatives</option>
                    <option value="coastal">Coastal Stays</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-1.5 max-h-[160px] overflow-y-auto pt-1">
                  {filteredTownsList.map(t => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTownId(t.id)}
                      className={`text-left px-2.5 py-1.5 rounded-lg text-xs transition border flex items-center justify-between ${selectedTownId === t.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'}`}
                    >
                      <span className="truncate">{t.name} ({t.state})</span>
                      <ChevronRight className="w-3 h-3 shrink-0 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: WORKSPACE DETAIL VIEWER & PLANNING BOARD (7 COLS) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* TOWN HERO INTRO CARD */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-900 text-white p-6 relative">
                  <div className="absolute top-4 right-4 flex items-center space-x-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      selectedTown.type === 'primary' ? 'bg-emerald-600 text-white' : 
                      selectedTown.type === 'alternative' ? 'bg-orange-500 text-white' : 'bg-blue-600 text-white'
                    }`}>
                      {selectedTown.type} route Stop
                    </span>
                    <span className="text-[10px] font-bold bg-slate-800 text-slate-200 px-2 py-1 rounded">
                      {selectedTown.state}
                    </span>
                  </div>

                  <h2 className="text-3xl font-extrabold tracking-tight">{selectedTown.name}</h2>
                  <p className="text-emerald-300 font-medium text-sm mt-1">{selectedTown.tagline}</p>
                  
                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-300 border-t border-slate-800 pt-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-emerald-400" />
                      <span>Drive to Next: <b>{selectedTown.stats.distToNext} km (~{selectedTown.stats.timeToNext})</b></span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Baby className="w-4 h-4 text-emerald-400" />
                      <span>Recom. Stops: <b>{selectedTown.stats.restStops} child breaks</b></span>
                    </div>
                  </div>
                </div>

                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                  <p className="text-sm leading-relaxed text-slate-600">{selectedTown.introduction}</p>
                  
                  <div className="mt-4 bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-center justify-between text-xs text-emerald-950">
                    <div className="flex items-center space-x-2">
                      <Home className="w-4 h-4 text-emerald-700" />
                      <span><b>Recommended Stay:</b> {selectedTown.accommodation.name} — <i>{selectedTown.accommodation.desc}</i></span>
                    </div>
                  </div>
                </div>

                {/* DETAILED DIRECTORIES: COZY PUBS, WINERIES, CAFES, ENTERTAINMENT */}
                <div className="p-6 space-y-6">
                  
                  {/* PUBS & BREWERIES */}
                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-1.5">
                      <Beer className="w-5 h-5 text-amber-500" /> Cozy Pubs and Craft Breweries
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedTown.pubs.map((pub, idx) => {
                        const isFavorited = userNotebook.includes(`${selectedTown.name}-${pub.name}`);
                        return (
                          <div key={`${pub.name}-${idx}`} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between hover:shadow-md transition">
                            <div>
                              <div className="flex justify-between items-start gap-2">
                                <h4 className="font-bold text-sm text-slate-900">{pub.name}</h4>
                                <button 
                                  onClick={() => toggleNotebook(pub.name, "Pub", selectedTown.name)}
                                  className={`text-slate-400 hover:text-red-500 transition shrink-0 ${isFavorited ? 'text-red-500' : ''}`}
                                >
                                  <Heart className="w-4 h-4" fill={isFavorited ? "#ef4444" : "none"} />
                                </button>
                              </div>
                              <span className="inline-block text-[10px] bg-slate-200 text-slate-800 font-semibold px-2 py-0.5 rounded mt-1 mb-2">
                                {pub.highlight}
                              </span>
                              <p className="text-xs text-slate-600 leading-relaxed">{pub.desc}</p>
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500">
                              <span className="flex items-center gap-1"><Baby className="w-3.5 h-3.5 text-emerald-600" /> Toddler Friendly:</span>
                              <span className="font-bold text-slate-900">{pub.kidRating}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* WINERIES & DISTILLERIES */}
                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-1.5">
                      <Wine className="w-5 h-5 text-red-600" /> Sprawling Wineries and Distilleries
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedTown.wineries.map((winery, idx) => {
                        const isFavorited = userNotebook.includes(`${selectedTown.name}-${winery.name}`);
                        return (
                          <div key={`${winery.name}-${idx}`} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between hover:shadow-md transition">
                            <div>
                              <div className="flex justify-between items-start gap-2">
                                <h4 className="font-bold text-sm text-slate-900">{winery.name}</h4>
                                <button 
                                  onClick={() => toggleNotebook(winery.name, "Winery", selectedTown.name)}
                                  className={`text-slate-400 hover:text-red-500 transition shrink-0 ${isFavorited ? 'text-red-500' : ''}`}
                                >
                                  <Heart className="w-4 h-4" fill={isFavorited ? "#ef4444" : "none"} />
                                </button>
                              </div>
                              <span className="inline-block text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded mt-1 mb-2">
                                {winery.highlight}
                              </span>
                              <p className="text-xs text-slate-600 leading-relaxed">{winery.desc}</p>
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500">
                              <span className="flex items-center gap-1"><Baby className="w-3.5 h-3.5 text-emerald-600" /> Toddler Friendly:</span>
                              <span className="font-bold text-slate-900">{winery.kidRating}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* CAFES & FOOD COOP */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-1.5">
                        <Coffee className="w-5 h-5 text-stone-600" /> Specialty Coffee and Cafes
                      </h4>
                      {selectedTown.cafes.map((cafe, idx) => {
                        const isFavorited = userNotebook.includes(`${selectedTown.name}-${cafe.name}`);
                        return (
                          <div key={`${cafe.name}-${idx}`} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 hover:shadow-md transition">
                            <div className="flex justify-between items-start gap-2">
                              <h5 className="font-bold text-xs text-slate-900">{cafe.name}</h5>
                              <button 
                                onClick={() => toggleNotebook(cafe.name, "Cafe", selectedTown.name)}
                                className={`text-slate-400 hover:text-red-500 transition shrink-0 ${isFavorited ? 'text-red-500' : ''}`}
                              >
                                <Heart className="w-3.5 h-3.5" fill={isFavorited ? "#ef4444" : "none"} />
                              </button>
                            </div>
                            <p className="text-[10px] font-bold text-stone-600 mt-1">{cafe.highlight}</p>
                            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{cafe.desc}</p>
                            <span className="inline-block text-[9px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded px-1.5 py-0.5 mt-2">👶 Kid Friendly: {cafe.kidRating}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* ENTERTAINMENT & PETTING FARMS */}
                    <div className="space-y-3">
                      <h4 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-1.5">
                        <Baby className="w-5 h-5 text-emerald-600" /> Farm Tours and Playgrounds
                      </h4>
                      {selectedTown.entertainment.map((item, idx) => {
                        const isFavorited = userNotebook.includes(`${selectedTown.name}-${item.name}`);
                        return (
                          <div key={`${item.name}-${idx}`} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 hover:shadow-md transition">
                            <div className="flex justify-between items-start gap-2">
                              <h5 className="font-bold text-xs text-slate-900">{item.name}</h5>
                              <button 
                                onClick={() => toggleNotebook(item.name, "Entertainment", selectedTown.name)}
                                className={`text-slate-400 hover:text-red-500 transition shrink-0 ${isFavorited ? 'text-red-500' : ''}`}
                              >
                                <Heart className="w-3.5 h-3.5" fill={isFavorited ? "#ef4444" : "none"} />
                              </button>
                            </div>
                            <p className="text-[10px] font-bold text-emerald-700 mt-1">{item.highlight}</p>
                            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
                            <span className="inline-block text-[9px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded px-1.5 py-0.5 mt-2">👶 Kid Friendly: {item.kidRating}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>

              {/* IN-BETWEEN HIGHLIGHTS ROAD ENGINE */}
              <div className="bg-emerald-950 text-white rounded-2xl p-6 shadow-sm border border-emerald-800">
                <div className="flex items-center space-x-3 border-b border-emerald-800 pb-3 mb-4">
                  <Navigation className="w-6 h-6 text-emerald-400 animate-bounce" />
                  <div>
                    <h3 className="font-bold text-lg text-emerald-50">In-Between Leg Highlight</h3>
                    <p className="text-xs text-emerald-300">Stellar spots, bakeries, and diaper-change friendly parks along this leg</p>
                  </div>
                </div>

                <div className="space-y-4 text-xs">
                  <p className="text-emerald-100 italic">
                    While driving from <b>{selectedTown.name}</b> to <b>{nextTownName}</b>, break up the trip at these incredible spots:
                  </p>
                  
                  <div className="space-y-3.5">
                    {selectedTown.inBetween?.spot1 ? (
                      <div className="bg-emerald-900/40 p-3 rounded-lg border border-emerald-800">
                        <h4 className="font-bold text-emerald-200 text-sm flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-emerald-400" /> {selectedTown.inBetween.spot1.name}
                        </h4>
                        <p className="text-emerald-100 mt-1">{selectedTown.inBetween.spot1.desc}</p>
                      </div>
                    ) : (
                      <div className="bg-emerald-900/40 p-3 rounded-lg border border-emerald-800">
                        <h4 className="font-bold text-emerald-200 text-sm flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-emerald-400" /> Spot 1: Scenic Family Highlight
                        </h4>
                        <p className="text-emerald-100 mt-1">
                          Look out for local farm gates, historic lookouts, and boutique cider barns. Perfect for parents to walk with the carrier and buy organic produce.
                        </p>
                      </div>
                    )}

                    {selectedTown.inBetween?.spot2 ? (
                      <div className="bg-emerald-900/40 p-3 rounded-lg border border-emerald-800">
                        <h4 className="font-bold text-emerald-200 text-sm flex items-center gap-1.5">
                          <Coffee className="w-4 h-4 text-emerald-400" /> {selectedTown.inBetween.spot2.name}
                        </h4>
                        <p className="text-emerald-100 mt-1">{selectedTown.inBetween.spot2.desc}</p>
                      </div>
                    ) : (
                      <div className="bg-emerald-900/40 p-3 rounded-lg border border-emerald-800">
                        <h4 className="font-bold text-emerald-200 text-sm flex items-center gap-1.5">
                          <Coffee className="w-4 h-4 text-emerald-400" /> Spot 2: Country Bakery Break
                        </h4>
                        <p className="text-emerald-100 mt-1">
                          Stop at small-town bakeries for hot, award-winning regional pies, cinnamon buns, and highly reliable coffee, always next to beautiful green town parks.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* USER TRIP NOTEBOOK BOARD */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <Bookmark className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-slate-900">Your Custom Trip Planner Dashboard</h3>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    {userNotebook.length} Saved Places
                  </span>
                </div>

                {userNotebook.length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-4">
                    Heart any pub, winery, or farm above to assemble your customized itinerary notebook!
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[220px] overflow-y-auto">
                    {userNotebook.map((key) => {
                      const [town, name] = key.split('-');
                      return (
                        <div key={key} className="bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg flex items-center justify-between text-xs">
                          <div>
                            <strong className="block text-slate-900">{name}</strong>
                            <span className="text-[10px] text-slate-500">Stopover in <b>{town}</b></span>
                          </div>
                          <button 
                            onClick={() => setUserNotebook(userNotebook.filter(k => k !== key))}
                            className="text-red-500 hover:text-red-700 text-[10px] font-bold"
                          >
                            Remove
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

      </main>

      {/* FOOTER & INFORMATION BOX */}
      <footer className="max-w-7xl mx-auto px-4 mt-12 border-t border-slate-200 pt-6">
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex gap-4 text-xs text-blue-900">
          <Info className="w-5 h-5 text-blue-700 shrink-0" />
          <div>
            <h4 className="font-bold mb-1">Interactive Family Road Trip Guide Instructions:</h4>
            <p className="leading-relaxed text-blue-950">
              The loop covers <b>Brisbane ➔ Tenterfield ➔ Tamworth ➔ Dubbo ➔ Orange ➔ Wagga Wagga ➔ Bowral ➔ Newcastle ➔ Brisbane</b>. 
              We recommend dedicating several days to the <b>North Coast of NSW (Port Macquarie, Coffs Harbour, Yamba, and Byron Bay)</b> for a relaxed multi-night stay back to Brisbane. 
              Toggle any swappable legs on the left pane to instantly customise your route and recalculate overall trip driving statistics!
            </p>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-slate-400">
          <p>© 2026 Ultimate Australian Family Road Trip Planner. Tailored for cozy fireside pubs, pristine wineries, and toddler-friendly farms.</p>
        </div>
      </footer>
    </div>
  );
}
