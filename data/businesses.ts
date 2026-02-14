import { BusinessType, Upgrade } from '../types';

export const BUSINESSES: BusinessType[] = [
  // --- TIER 1: Street Hustle ($100 - $1,000) ---
  {
    id: 'lemonade_stand',
    name: 'Lemonade Stand',
    description: 'Fresh citrus refreshment on the corner.',
    cost: 100,
    baseRevenue: 20,
    revenuePerSecond: 20,
    riskLevel: 'Low',
    growthRate: 1.05,
    icon: 'GlassWater'
  },
  {
    id: 'newspaper_route',
    name: 'Newspaper Route',
    description: 'Early morning deliveries.',
    cost: 250,
    baseRevenue: 45,
    revenuePerSecond: 45,
    riskLevel: 'Low',
    growthRate: 1.05,
    icon: 'Newspaper'
  },
  {
    id: 'food_cart',
    name: 'Food Cart',
    description: 'A humble start selling hot dogs.',
    cost: 500,
    baseRevenue: 100,
    revenuePerSecond: 100,
    riskLevel: 'Low',
    growthRate: 1.05,
    icon: 'Coffee'
  },
  {
    id: 'flower_stall',
    name: 'Flower Stall',
    description: 'Beautiful bouquets for passersby.',
    cost: 800,
    baseRevenue: 140,
    revenuePerSecond: 140,
    riskLevel: 'Low',
    growthRate: 1.08,
    icon: 'Flower2'
  },

  // --- TIER 2: Small Business ($1.5k - $10k) ---
  {
    id: 'ice_cream_truck',
    name: 'Ice Cream Truck',
    description: 'Serving joy to the neighborhood.',
    cost: 1500,
    baseRevenue: 220,
    revenuePerSecond: 220,
    riskLevel: 'Medium',
    growthRate: 1.1,
    icon: 'Truck'
  },
  {
    id: 'online_store',
    name: 'Online Store',
    description: 'Dropshipping gadgets globally.',
    cost: 2500,
    baseRevenue: 300,
    revenuePerSecond: 300,
    riskLevel: 'Medium',
    growthRate: 1.15,
    icon: 'ShoppingCart'
  },
  {
    id: 'tshirt_print',
    name: 'Print Shop',
    description: 'Custom t-shirts and mugs.',
    cost: 3500,
    baseRevenue: 400,
    revenuePerSecond: 400,
    riskLevel: 'Low',
    growthRate: 1.12,
    icon: 'Shirt'
  },
  {
    id: 'laundromat',
    name: 'Laundromat',
    description: 'Coin-operated washing machines.',
    cost: 6000,
    baseRevenue: 550,
    revenuePerSecond: 550,
    riskLevel: 'Low',
    growthRate: 1.05,
    icon: 'Waves'
  },
  {
    id: 'mobile_repair',
    name: 'Mobile Repair',
    description: 'Fixing cracked screens and batteries.',
    cost: 8000,
    baseRevenue: 700,
    revenuePerSecond: 700,
    riskLevel: 'Medium',
    growthRate: 1.18,
    icon: 'Smartphone'
  },
  {
    id: 'car_wash',
    name: 'Car Wash',
    description: 'Automated cleaning service.',
    cost: 10000,
    baseRevenue: 800,
    revenuePerSecond: 800,
    riskLevel: 'Low',
    growthRate: 1.1,
    icon: 'Droplets'
  },

  // --- TIER 3: Established Biz ($12k - $80k) ---
  {
    id: 'pet_grooming',
    name: 'Pet Salon',
    description: 'Luxury grooming for furry friends.',
    cost: 12000,
    baseRevenue: 950,
    revenuePerSecond: 950,
    riskLevel: 'Low',
    growthRate: 1.15,
    icon: 'Scissors'
  },
  {
    id: 'bakery',
    name: 'Artisan Bakery',
    description: 'Fresh bread and pastries.',
    cost: 15000,
    baseRevenue: 1200,
    revenuePerSecond: 1200,
    riskLevel: 'Medium',
    growthRate: 1.12,
    icon: 'Croissant'
  },
  {
    id: 'barber_shop',
    name: 'Barber Shop',
    description: 'Stylish cuts and shaves.',
    cost: 18000,
    baseRevenue: 1500,
    revenuePerSecond: 1500,
    riskLevel: 'Low',
    growthRate: 1.1,
    icon: 'Scissors'
  },
  {
    id: 'arcade',
    name: 'Retro Arcade',
    description: 'Classic games and entertainment.',
    cost: 25000,
    baseRevenue: 1800,
    revenuePerSecond: 1800,
    riskLevel: 'Medium',
    growthRate: 1.15,
    icon: 'Gamepad2'
  },
  {
    id: 'gym',
    name: 'Fitness Gym',
    description: 'Weights, cardio, and memberships.',
    cost: 35000,
    baseRevenue: 2200,
    revenuePerSecond: 2200,
    riskLevel: 'Low',
    growthRate: 1.1,
    icon: 'Dumbbell'
  },
  {
    id: 'bookstore',
    name: 'Bookstore',
    description: 'Best-sellers and rare finds.',
    cost: 40000,
    baseRevenue: 2400,
    revenuePerSecond: 2400,
    riskLevel: 'Low',
    growthRate: 1.05,
    icon: 'Book'
  },
  {
    id: 'gaming_studio',
    name: 'Gaming Studio',
    description: 'Indie game development team.',
    cost: 50000,
    baseRevenue: 2800,
    revenuePerSecond: 2800,
    riskLevel: 'High',
    growthRate: 1.3,
    icon: 'Code'
  },
  {
    id: 'pizza_place',
    name: 'Pizza Parlor',
    description: 'Best slice in town.',
    cost: 60000,
    baseRevenue: 3200,
    revenuePerSecond: 3200,
    riskLevel: 'Medium',
    growthRate: 1.15,
    icon: 'Pizza'
  },
  {
    id: 'gas_station',
    name: 'Gas Station',
    description: 'Fuel and convenience store.',
    cost: 80000,
    baseRevenue: 3800,
    revenuePerSecond: 3800,
    riskLevel: 'Low',
    growthRate: 1.08,
    icon: 'Fuel'
  },

  // --- TIER 4: Big Business ($120k - $750k) ---
  {
    id: 'cinema',
    name: 'Cinema Plex',
    description: 'Blockbuster movies and popcorn.',
    cost: 120000,
    baseRevenue: 5000,
    revenuePerSecond: 5000,
    riskLevel: 'Medium',
    growthRate: 1.2,
    icon: 'Clapperboard'
  },
  {
    id: 'nightclub',
    name: 'Nightclub',
    description: 'Exclusive parties and events.',
    cost: 150000,
    baseRevenue: 6500,
    revenuePerSecond: 6500,
    riskLevel: 'High',
    growthRate: 1.25,
    icon: 'Music'
  },
  {
    id: 'coffee_chain',
    name: 'Coffee Chain',
    description: 'A network of premium cafes.',
    cost: 200000,
    baseRevenue: 8000,
    revenuePerSecond: 8000,
    riskLevel: 'Low',
    growthRate: 1.2,
    icon: 'Coffee'
  },
  {
    id: 'real_estate',
    name: 'Real Estate Agency',
    description: 'Selling luxury properties.',
    cost: 250000,
    baseRevenue: 9500,
    revenuePerSecond: 9500,
    riskLevel: 'High',
    growthRate: 1.3,
    icon: 'Home'
  },
  {
    id: 'fashion_brand',
    name: 'Fashion Brand',
    description: 'High-end clothing line.',
    cost: 350000,
    baseRevenue: 12000,
    revenuePerSecond: 12000,
    riskLevel: 'High',
    growthRate: 1.35,
    icon: 'Gem'
  },
  {
    id: 'software_house',
    name: 'Software House',
    description: 'Enterprise solutions and SaaS.',
    cost: 500000,
    baseRevenue: 18000,
    revenuePerSecond: 18000,
    riskLevel: 'Medium',
    growthRate: 1.4,
    icon: 'Monitor'
  },
  {
    id: 'marketing_firm',
    name: 'Marketing Firm',
    description: 'Global ad campaigns.',
    cost: 750000,
    baseRevenue: 25000,
    revenuePerSecond: 25000,
    riskLevel: 'Medium',
    growthRate: 1.25,
    icon: 'Megaphone'
  },

  // --- TIER 5: Corporation ($1M - $50M) ---
  {
    id: 'logistics_co',
    name: 'Logistics Co',
    description: 'International shipping fleet.',
    cost: 1000000,
    baseRevenue: 32000,
    revenuePerSecond: 32000,
    riskLevel: 'Medium',
    growthRate: 1.2,
    icon: 'Truck'
  },
  {
    id: 'luxury_hotel',
    name: 'Luxury Hotel',
    description: '5-star accommodation.',
    cost: 1500000,
    baseRevenue: 45000,
    revenuePerSecond: 45000,
    riskLevel: 'Medium',
    growthRate: 1.25,
    icon: 'Building'
  },
  {
    id: 'casino',
    name: 'Grand Casino',
    description: 'High stakes gambling resort.',
    cost: 2500000,
    baseRevenue: 80000,
    revenuePerSecond: 80000,
    riskLevel: 'High',
    growthRate: 1.45,
    icon: 'Coins'
  },
  {
    id: 'movie_studio',
    name: 'Movie Studio',
    description: 'Hollywood blockbusters.',
    cost: 4000000,
    baseRevenue: 120000,
    revenuePerSecond: 120000,
    riskLevel: 'High',
    growthRate: 1.4,
    icon: 'Camera'
  },
  {
    id: 'airline',
    name: 'Airline',
    description: 'Global passenger flights.',
    cost: 6000000,
    baseRevenue: 160000,
    revenuePerSecond: 160000,
    riskLevel: 'High',
    growthRate: 1.3,
    icon: 'Plane'
  },
  {
    id: 'social_network',
    name: 'Social Network',
    description: 'Connecting billions of users.',
    cost: 10000000,
    baseRevenue: 250000,
    revenuePerSecond: 250000,
    riskLevel: 'Medium',
    growthRate: 1.5,
    icon: 'Globe'
  },
  {
    id: 'pharma_corp',
    name: 'Pharma Corp',
    description: 'Developing life-saving drugs.',
    cost: 20000000,
    baseRevenue: 400000,
    revenuePerSecond: 400000,
    riskLevel: 'High',
    growthRate: 1.35,
    icon: 'Pill'
  },
  {
    id: 'oil_refinery',
    name: 'Oil Refinery',
    description: 'Processing crude oil.',
    cost: 50000000,
    baseRevenue: 900000,
    revenuePerSecond: 900000,
    riskLevel: 'Medium',
    growthRate: 1.2,
    icon: 'Factory'
  },

  // --- TIER 6: Conglomerate ($100M - $1B) ---
  {
    id: 'car_manufacturer',
    name: 'Auto Factory',
    description: 'Mass producing electric vehicles.',
    cost: 100000000,
    baseRevenue: 1500000,
    revenuePerSecond: 1500000,
    riskLevel: 'Medium',
    growthRate: 1.25,
    icon: 'Construction'
  },
  {
    id: 'cruise_line',
    name: 'Cruise Line',
    description: 'Floating cities on the ocean.',
    cost: 200000000,
    baseRevenue: 2800000,
    revenuePerSecond: 2800000,
    riskLevel: 'Medium',
    growthRate: 1.25,
    icon: 'Ship'
  },
  {
    id: 'investment_bank',
    name: 'Investment Bank',
    description: 'Managing global wealth.',
    cost: 500000000,
    baseRevenue: 6000000,
    revenuePerSecond: 6000000,
    riskLevel: 'High',
    growthRate: 1.4,
    icon: 'Landmark'
  },
  {
    id: 'space_agency',
    name: 'Space Agency',
    description: 'Commercial space flights.',
    cost: 1000000000,
    baseRevenue: 11000000,
    revenuePerSecond: 11000000,
    riskLevel: 'High',
    growthRate: 1.5,
    icon: 'Rocket'
  },

  // --- TIER 7: Sci-Fi Tycoon ($2B - $1T) ---
  {
    id: 'ai_lab',
    name: 'AI Research Lab',
    description: 'Building sentient intelligence.',
    cost: 2000000000,
    baseRevenue: 20000000,
    revenuePerSecond: 20000000,
    riskLevel: 'High',
    growthRate: 1.6,
    icon: 'Bot'
  },
  {
    id: 'quantum_computing',
    name: 'Quantum Tech',
    description: 'Solving the unsolvable.',
    cost: 5000000000,
    baseRevenue: 45000000,
    revenuePerSecond: 45000000,
    riskLevel: 'High',
    growthRate: 1.55,
    icon: 'Cpu'
  },
  {
    id: 'fusion_plant',
    name: 'Fusion Plant',
    description: 'Unlimited clean energy.',
    cost: 10000000000,
    baseRevenue: 85000000,
    revenuePerSecond: 85000000,
    riskLevel: 'Medium',
    growthRate: 1.3,
    icon: 'Zap'
  },
  {
    id: 'asteroid_mining',
    name: 'Asteroid Mining',
    description: 'Extracting rare space metals.',
    cost: 50000000000,
    baseRevenue: 350000000,
    revenuePerSecond: 350000000,
    riskLevel: 'High',
    growthRate: 1.7,
    icon: 'Anchor'
  },
  {
    id: 'mars_colony',
    name: 'Mars Colony',
    description: 'First city on the red planet.',
    cost: 100000000000,
    baseRevenue: 600000000,
    revenuePerSecond: 600000000,
    riskLevel: 'High',
    growthRate: 1.5,
    icon: 'Globe'
  },
  {
    id: 'dyson_sphere',
    name: 'Dyson Sphere',
    description: 'Harvesting the power of a star.',
    cost: 500000000000,
    baseRevenue: 2500000000,
    revenuePerSecond: 2500000000,
    riskLevel: 'Medium',
    growthRate: 1.4,
    icon: 'Atom'
  },
  {
    id: 'galactic_fed',
    name: 'Galactic Fed',
    description: 'Governing multiple star systems.',
    cost: 1000000000000,
    baseRevenue: 5000000000,
    revenuePerSecond: 5000000000,
    riskLevel: 'Low',
    growthRate: 1.1,
    icon: 'Server'
  }
];

export const UPGRADES: Upgrade[] = [
  {
    id: 'better_ingredients',
    name: 'Better Ingredients',
    description: 'Increases customer satisfaction and revenue.',
    cost: 300,
    multiplier: 1.15,
    type: 'revenue',
    purchased: false
  },
  {
    id: 'marketing_campaign',
    name: 'Local Ads',
    description: 'Boosts visibility and customer flow.',
    cost: 800,
    multiplier: 1.2,
    type: 'revenue',
    purchased: false
  },
  {
    id: 'efficient_workflow',
    name: 'Efficient Workflow',
    description: 'Reduces operational costs.',
    cost: 1500,
    multiplier: 1.1,
    type: 'efficiency',
    purchased: false
  },
  {
    id: 'security_system',
    name: 'Security System',
    description: 'Reduces risk of bad events.',
    cost: 2000,
    multiplier: 0.8, // Reduces risk
    type: 'risk_reduction',
    purchased: false
  },
  {
    id: 'viral_marketing',
    name: 'Viral Marketing',
    description: 'Massive boost to potential revenue.',
    cost: 5000,
    multiplier: 1.5,
    type: 'revenue',
    purchased: false
  },
  {
    id: 'automation_ai',
    name: 'AI Automation',
    description: 'Drastically cuts labor costs.',
    cost: 50000,
    multiplier: 1.5,
    type: 'efficiency',
    purchased: false
  },
  {
    id: 'global_expansion',
    name: 'Global Expansion',
    description: 'Access international markets.',
    cost: 250000,
    multiplier: 2.0,
    type: 'revenue',
    purchased: false
  }
];