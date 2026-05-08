import { initializeDb, generateId, getDb } from "./db";

export function seedDatabase() {
  const db = initializeDb();
  const existing = db.prepare("SELECT COUNT(*) as count FROM animal_options").get() as any;
  if (existing?.count > 0) return;

  const tiers = [
    { id: generateId(), name: "Elite Bespoke", slug: "elite-bespoke", description: "Full luxury robotic animal with maximum customization and concierge sales workflow", price_range: "$75,000 - $250,000+", features: JSON.stringify(["Full luxury robotic animal","Concierge sales workflow","Maximum customization","Premium materials","Lifetime support"]), sort_order: 1 },
    { id: generateId(), name: "Premium Standard", slug: "premium-standard", description: "Smaller or more standardized premium robot with curated customization", price_range: "$25,000 - $75,000", features: JSON.stringify(["Standardized premium robot","Curated customization","Premium support","2-year warranty"]), sort_order: 2 },
    { id: generateId(), name: "Mini", slug: "mini", description: "Compact physical robot with simplified movement and accessible pricing", price_range: "$5,000 - $15,000", features: JSON.stringify(["Compact physical robot","Simplified movement","Core features","1-year warranty"]), sort_order: 3 },
    { id: generateId(), name: "Digital Twin", slug: "digital-twin", description: "Digital-only or hybrid virtual creature with in-app customization and progression", price_range: "$99 - $999", features: JSON.stringify(["Digital-only creature","In-app customization","Save states","Progression system","Future physical conversion"]), sort_order: 4 },
    { id: generateId(), name: "Membership", slug: "membership", description: "Subscription access to digital features, upgrades, rare drops, and loyalty benefits", price_range: "$29 - $199/mo", features: JSON.stringify(["Digital features access","Monthly upgrades","Rare drops","Maintenance plans","Loyalty benefits"]), sort_order: 5 },
  ];

  const insertTier = db.prepare("INSERT INTO product_tiers (id,name,slug,description,price_range,features,sort_order) VALUES (?,?,?,?,?,?,?)");
  for (const t of tiers) insertTier.run(t.id, t.name, t.slug, t.description, t.price_range, t.features, t.sort_order);

  const chassisOptions = [
    { name: "Apex Predator Frame", slug: "apex-predator", description: "Large-format quadruped chassis for powerful, lifelike movement", tier_id: tiers[0].id, category: "quadruped", size: "xl", is_premium: 1 },
    { name: "Phantom Glide Frame", slug: "phantom-glide", description: "Sleek quadruped frame optimized for silent, elegant movement", tier_id: tiers[0].id, category: "quadruped", size: "large", is_premium: 1 },
    { name: "Serpentine Flex Frame", slug: "serpentine-flex", description: "Multi-segment articulated chassis for realistic serpentine motion", tier_id: tiers[0].id, category: "serpentine", size: "large", is_premium: 1 },
    { name: "Skyborne Frame", slug: "skyborne", description: "Avian chassis with articulated wing span and perching capabilities", tier_id: tiers[0].id, category: "avian", size: "large", is_premium: 1 },
    { name: "Titan Guard Frame", slug: "titan-guard", description: "Heavy-duty quadruped chassis designed for imposing presence", tier_id: tiers[1].id, category: "quadruped", size: "large", is_premium: 0 },
    { name: "Swift Runner Frame", slug: "swift-runner", description: "Performance-optimized quadruped for speed and agility", tier_id: tiers[1].id, category: "quadruped", size: "medium", is_premium: 0 },
    { name: "Coil Strike Frame", slug: "coil-strike", description: "Mid-size serpentine chassis with reactive coiling mechanics", tier_id: tiers[1].id, category: "serpentine", size: "medium", is_premium: 0 },
    { name: "Talon Perch Frame", slug: "talon-perch", description: "Compact avian chassis with precision movement", tier_id: tiers[1].id, category: "avian", size: "medium", is_premium: 0 },
    { name: "Mini Companion Frame", slug: "mini-companion", description: "Compact desk-friendly chassis for indoor companions", tier_id: tiers[2].id, category: "quadruped", size: "small", is_premium: 0 },
    { name: "Mini Serpent Frame", slug: "mini-serpent", description: "Small articulated serpentine chassis", tier_id: tiers[2].id, category: "serpentine", size: "small", is_premium: 0 },
    { name: "Mini Avian Frame", slug: "mini-avian", description: "Tabletop bird chassis with wing articulation", tier_id: tiers[2].id, category: "avian", size: "small", is_premium: 0 },
    { name: "Digital Holographic Frame", slug: "digital-holographic", description: "Virtual chassis rendered in high-fidelity 3D", tier_id: tiers[3].id, category: "quadruped", size: "medium", is_premium: 0 },
  ];

  const insertChassis = db.prepare("INSERT INTO chassis (id,name,slug,description,tier_id,category,size,is_premium,sort_order) VALUES (?,?,?,?,?,?,?,?,?)");
  chassisOptions.forEach((c, i) => insertChassis.run(generateId(), c.name, c.slug, c.description, c.tier_id, c.category, c.size, c.is_premium, i+1));

  const animals = [
    { name: "Cheetah", slug: "cheetah", category: "mammal", sub_category: "4-legged", description: "The fastest land predator - sleek, elegant, and explosive in motion", rarity: "common", is_premium: 0 },
    { name: "Wolf", slug: "wolf", category: "mammal", sub_category: "4-legged", description: "Pack leader with fierce loyalty and powerful presence", rarity: "common", is_premium: 0 },
    { name: "Lion", slug: "lion", category: "mammal", sub_category: "4-legged", description: "The king of beasts - majestic, commanding, and noble", rarity: "rare", is_premium: 0 },
    { name: "Panther", slug: "panther", category: "mammal", sub_category: "4-legged", description: "Shadow stalker with unmatched stealth and grace", rarity: "rare", is_premium: 0 },
    { name: "Dire Wolf", slug: "dire-wolf", category: "mythical_mammal", sub_category: "mythical", description: "Ancient apex predator of legend - massive, fearsome, and awe-inspiring", rarity: "mythical", is_premium: 1 },
    { name: "Python", slug: "python", category: "reptile", sub_category: "serpentine", description: "Powerful constrictor with mesmerizing movement patterns", rarity: "common", is_premium: 0 },
    { name: "Anaconda", slug: "anaconda", category: "reptile", sub_category: "serpentine", description: "Massive aquatic serpent - the ultimate statement piece", rarity: "rare", is_premium: 0 },
    { name: "Rattlesnake", slug: "rattlesnake", category: "reptile", sub_category: "serpentine", description: "Desert striker with iconic warning presence", rarity: "common", is_premium: 0 },
    { name: "Komodo Dragon", slug: "komodo-dragon", category: "reptile", sub_category: "4-legged", description: "Ancient monitor lizard - imposing and prehistoric", rarity: "rare", is_premium: 0 },
    { name: "Hawk", slug: "hawk", category: "bird", sub_category: "avian", description: "Precision hunter with razor-sharp reflexes", rarity: "common", is_premium: 0 },
    { name: "Eagle", slug: "eagle", category: "bird", sub_category: "avian", description: "Symbol of power and freedom with commanding wingspan", rarity: "rare", is_premium: 0 },
    { name: "Exotic Parrot", slug: "exotic-parrot", category: "bird", sub_category: "avian", description: "Vibrant companion with conversational intelligence", rarity: "common", is_premium: 0 },
    { name: "Ostrich", slug: "ostrich", category: "bird", sub_category: "avian", description: "Towering flightless powerhouse with incredible speed", rarity: "common", is_premium: 0 },
    { name: "Phoenix", slug: "phoenix", category: "mythical_bird", sub_category: "mythical", description: "Immortal firebird of rebirth - the ultimate legendary companion", rarity: "mythical", is_premium: 1 },
  ];

  const insertAnimal = db.prepare("INSERT INTO animal_options (id,name,slug,category,sub_category,description,rarity,is_premium,sort_order) VALUES (?,?,?,?,?,?,?,?,?)");
  animals.forEach((a, i) => insertAnimal.run(generateId(), a.name, a.slug, a.category, a.sub_category, a.description, a.rarity, a.is_premium, i+1));

  const plans = [
    { name: "Explorer", slug: "explorer", description: "Basic digital access and community features", price: "$29/mo", interval: "monthly", features: JSON.stringify(["Digital creature access","Basic customization","Community forums","Monthly drops"]), tier: "standard" },
    { name: "Collector", slug: "collector", description: "Enhanced features with rare drops and priority access", price: "$79/mo", interval: "monthly", features: JSON.stringify(["All Explorer features","Rare creature drops","Priority support","Early access to new species","Build save slots (10)"]), tier: "premium" },
    { name: "Apex", slug: "apex", description: "Ultimate membership with exclusive mythical access and concierge", price: "$199/mo", interval: "monthly", features: JSON.stringify(["All Collector features","Mythical creature access","Personal concierge","Unlimited build saves","Physical upgrade discounts","Exclusive events"]), tier: "elite" },
  ];

  const insertPlan = db.prepare("INSERT INTO membership_plans (id,name,slug,description,price,interval,features,tier,sort_order) VALUES (?,?,?,?,?,?,?,?,?)");
  plans.forEach((p, i) => insertPlan.run(generateId(), p.name, p.slug, p.description, p.price, p.interval, p.features, p.tier, i+1));

  const features = [
    { name: "Silent Mode", slug: "silent-mode", description: "No vocalization - pure visual presence", category: "speech", tier: "all" },
    { name: "Reactive Sounds", slug: "reactive-sounds", description: "Contextual growls, purrs, hisses, and chirps", category: "speech", tier: "all" },
    { name: "Full Conversational Voice", slug: "full-voice", description: "AI-powered natural conversation ability", category: "speech", tier: "elite" },
    { name: "Showpiece Luxury Build", slug: "showpiece-luxury", description: "Gallery-quality finish and presence", category: "build_type", tier: "elite" },
    { name: "Performance Mobility Build", slug: "performance-mobility", description: "Optimized for speed and agility", category: "build_type", tier: "premium" },
    { name: "Indoor Companion Build", slug: "indoor-companion", description: "Quiet, gentle, home optimized", category: "build_type", tier: "all" },
    { name: "Smooth and Elegant", slug: "smooth-elegant", description: "Fluid, graceful motion patterns", category: "movement", tier: "all" },
    { name: "Athletic and Agile", slug: "athletic-agile", description: "Quick, responsive athletic movements", category: "movement", tier: "premium" },
    { name: "Dramatic Mythical Motion", slug: "mythical-motion", description: "Theatrical, awe-inspiring sequences", category: "movement", tier: "elite" },
  ];

  const insertFeature = db.prepare("INSERT INTO feature_packages (id,name,slug,description,category,tier,sort_order) VALUES (?,?,?,?,?,?,?)");
  features.forEach((f, i) => insertFeature.run(generateId(), f.name, f.slug, f.description, f.category, f.tier, i+1));

  // Admin user
  const bcrypt = require("bcryptjs");
  db.prepare("INSERT INTO users (id,name,email,password_hash,role) VALUES (?,?,?,?,?)").run(generateId(), "Admin", "admin@hotcheetah.com", bcrypt.hashSync("admin123", 10), "admin");
}
