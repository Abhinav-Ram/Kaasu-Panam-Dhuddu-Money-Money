export type SpaceType = 'PROPERTY' | 'RAILWAY' | 'UTILITY' | 'GO' | 'TAX' | 'CHANCE' | 'COMMUNITY_CHEST' | 'JAIL' | 'FREE_PARKING' | 'GO_TO_JAIL';

export interface Property {
  id: string;
  name: string;
  type: SpaceType;
  color?: string;
  price?: number;
  rent?: number;
  rentWithHouse?: number[]; // [1 house, 2 houses, 3 houses, 4 houses, villa]
  housePrice?: number;
  mortgage?: number;
  description?: string;
}

export const BOARD_DATA: Property[] = [
  { id: 'go', name: 'Vaanga', type: 'GO', description: 'Collect Rs. 200 as you pass' },
  { 
    id: 'dhanushkodi', 
    name: 'Dhanushkodi', 
    type: 'PROPERTY', 
    color: '#9333ea', // Purple
    price: 60, 
    rent: 2, 
    rentWithHouse: [10, 30, 90, 160, 250], 
    housePrice: 50, 
    mortgage: 30 
  },
  { id: 'community_chest_1', name: 'Anjara Petti', type: 'COMMUNITY_CHEST' },
  { 
    id: 'poompuhar', 
    name: 'Poompuhar', 
    type: 'PROPERTY', 
    color: '#9333ea', // Purple
    price: 60, 
    rent: 4, 
    rentWithHouse: [20, 60, 180, 320, 450], 
    housePrice: 50, 
    mortgage: 30 
  },
  { id: 'income_tax', name: 'GST', type: 'TAX', price: 200 },
  { id: 'railway_1', name: 'Chennai Central', type: 'RAILWAY', price: 200, mortgage: 100 },
  { 
    id: 'kancheepuram', 
    name: 'Kancheepuram', 
    type: 'PROPERTY', 
    color: '#0ea5e9', // Light Blue
    price: 100, 
    rent: 6, 
    rentWithHouse: [30, 90, 270, 400, 550], 
    housePrice: 50, 
    mortgage: 50 
  },
  { id: 'chance_1', name: 'Nalla Naal', type: 'CHANCE' },
  { 
    id: 'thanjavur', 
    name: 'Thanjavur', 
    type: 'PROPERTY', 
    color: '#0ea5e9', // Light Blue
    price: 100, 
    rent: 6, 
    rentWithHouse: [30, 90, 270, 400, 550], 
    housePrice: 50, 
    mortgage: 50 
  },
  { 
    id: 'kumbakonam', 
    name: 'Kumbakonam', 
    type: 'PROPERTY', 
    color: '#0ea5e9', // Light Blue
    price: 120, 
    rent: 8, 
    rentWithHouse: [40, 100, 300, 450, 600], 
    housePrice: 50, 
    mortgage: 60 
  },
  { id: 'jail', name: 'Local Jail', type: 'JAIL' },
  { 
    id: 'chidambaram', 
    name: 'Chidambaram', 
    type: 'PROPERTY', 
    color: '#ec4899', // Pink
    price: 140, 
    rent: 10, 
    rentWithHouse: [50, 150, 450, 625, 750], 
    housePrice: 100, 
    mortgage: 70 
  },
  { id: 'utility_1', name: 'NOMV', type: 'UTILITY', price: 150, mortgage: 75, description: 'Namma Ooru Minsaara Vaariyam' },
  { 
    id: 'tiruvannamalai', 
    name: 'Tiruvannamalai', 
    type: 'PROPERTY', 
    color: '#ec4899', // Pink
    price: 140, 
    rent: 10, 
    rentWithHouse: [50, 150, 450, 625, 750], 
    housePrice: 100, 
    mortgage: 70 
  },
  { 
    id: 'madurai', 
    name: 'Madurai', 
    type: 'PROPERTY', 
    color: '#ec4899', // Pink
    price: 160, 
    rent: 12, 
    rentWithHouse: [60, 180, 500, 700, 900], 
    housePrice: 100, 
    mortgage: 80 
  },
  { id: 'railway_2', name: 'Madurai Junction', type: 'RAILWAY', price: 200, mortgage: 100 },
  { 
    id: 'yercaud', 
    name: 'Yercaud', 
    type: 'PROPERTY', 
    color: '#f97316', // Orange
    price: 180, 
    rent: 14, 
    rentWithHouse: [70, 200, 550, 750, 950], 
    housePrice: 100, 
    mortgage: 90 
  },
  { id: 'community_chest_2', name: 'Anjara Petti', type: 'COMMUNITY_CHEST' },
  { 
    id: 'kodaikanal', 
    name: 'Kodaikanal', 
    type: 'PROPERTY', 
    color: '#f97316', // Orange
    price: 180, 
    rent: 14, 
    rentWithHouse: [70, 200, 550, 750, 950], 
    housePrice: 100, 
    mortgage: 90 
  },
  { 
    id: 'ooty', 
    name: 'Ooty', 
    type: 'PROPERTY', 
    color: '#f97316', // Orange
    price: 200, 
    rent: 16, 
    rentWithHouse: [80, 220, 600, 800, 1000], 
    housePrice: 100, 
    mortgage: 100 
  },
  { id: 'free_parking', name: 'Ooty Holiday', type: 'FREE_PARKING' },
  { 
    id: 'salem', 
    name: 'Salem', 
    type: 'PROPERTY', 
    color: '#ef4444', // Red
    price: 220, 
    rent: 18, 
    rentWithHouse: [90, 250, 700, 875, 1050], 
    housePrice: 150, 
    mortgage: 110 
  },
  { id: 'chance_2', name: 'Nalla Naal', type: 'CHANCE' },
  { 
    id: 'erode', 
    name: 'Erode', 
    type: 'PROPERTY', 
    color: '#ef4444', // Red
    price: 220, 
    rent: 18, 
    rentWithHouse: [90, 250, 700, 875, 1050], 
    housePrice: 150, 
    mortgage: 110 
  },
  { 
    id: 'tiruppur', 
    name: 'Tiruppur', 
    type: 'PROPERTY', 
    color: '#ef4444', // Red
    price: 240, 
    rent: 20, 
    rentWithHouse: [100, 300, 750, 925, 1100], 
    housePrice: 150, 
    mortgage: 120 
  },
  { id: 'railway_3', name: 'Coimbatore North', type: 'RAILWAY', price: 200, mortgage: 100 },
  { 
    id: 'coimbatore', 
    name: 'Coimbatore', 
    type: 'PROPERTY', 
    color: '#eab308', // Yellow
    price: 260, 
    rent: 22, 
    rentWithHouse: [110, 330, 800, 975, 1150], 
    housePrice: 150, 
    mortgage: 130 
  },
  { 
    id: 'tuticorin', 
    name: 'Tuticorin', 
    type: 'PROPERTY', 
    color: '#eab308', // Yellow
    price: 260, 
    rent: 22, 
    rentWithHouse: [110, 330, 800, 975, 1150], 
    housePrice: 150, 
    mortgage: 130 
  },
  { id: 'utility_2', name: 'TVTL', type: 'UTILITY', price: 150, mortgage: 75, description: 'Thavicha Vaaikku Thanni Limited' },
  { 
    id: 'trichy', 
    name: 'Tiruchirappalli', 
    type: 'PROPERTY', 
    color: '#eab308', // Yellow
    price: 280, 
    rent: 24, 
    rentWithHouse: [120, 360, 850, 1025, 1200], 
    housePrice: 150, 
    mortgage: 140 
  },
  { id: 'go_to_jail', name: 'Vaanga to Jail', type: 'GO_TO_JAIL' },
  { 
    id: 'besant_nagar', 
    name: 'Besant Nagar', 
    type: 'PROPERTY', 
    color: '#22c55e', // Green
    price: 300, 
    rent: 26, 
    rentWithHouse: [130, 390, 900, 1100, 1275], 
    housePrice: 200, 
    mortgage: 150 
  },
  { 
    id: 'anna_nagar', 
    name: 'Anna Nagar', 
    type: 'PROPERTY', 
    color: '#22c55e', // Green
    price: 300, 
    rent: 26, 
    rentWithHouse: [130, 390, 900, 1100, 1275], 
    housePrice: 200, 
    mortgage: 150 
  },
  { id: 'community_chest_3', name: 'Anjara Petti', type: 'COMMUNITY_CHEST' },
  { 
    id: 'poes_garden', 
    name: 'Poes Garden', 
    type: 'PROPERTY', 
    color: '#22c55e', // Green
    price: 320, 
    rent: 28, 
    rentWithHouse: [150, 450, 1000, 1200, 1400], 
    housePrice: 200, 
    mortgage: 160 
  },
  { id: 'railway_4', name: 'Trichy Fort', type: 'RAILWAY', price: 200, mortgage: 100 },
  { id: 'chance_3', name: 'Nalla Naal', type: 'CHANCE' },
  { 
    id: 'boat_club', 
    name: 'Boat Club Road', 
    type: 'PROPERTY', 
    color: '#1d4ed8', // Dark Blue
    price: 350, 
    rent: 35, 
    rentWithHouse: [175, 500, 1100, 1300, 1500], 
    housePrice: 200, 
    mortgage: 175 
  },
  { id: 'luxury_tax', name: 'TIPS', type: 'TAX', price: 100 },
  { 
    id: 'marina', 
    name: 'Marina Beach', 
    type: 'PROPERTY', 
    color: '#1d4ed8', // Dark Blue
    price: 400, 
    rent: 50, 
    rentWithHouse: [200, 600, 1400, 1700, 2000], 
    housePrice: 200, 
    mortgage: 200 
  },
];

export interface Card {
  text: string;
  action: string;
}

export const CHANCE_CARDS: Card[] = [
  { text: "Train number 12635: Vaigai Express, arriving! Catch it to go to 'Vaanga' and collect ₹200.", action: "MOVE_TO_GO" },
  { text: "Stop wearing those same five T-shirts forever. Go to Tiruppur. And collect ₹200 if you cross Vaanga.", action: "MOVE_TO(tiruppur)" },
  { text: "A spiritual dance indeed! Go to Chidambaram and collect ₹200 if you cross Vaanga.", action: "MOVE_TO(chidambaram)" },
  { text: "Water or electricity? Anyway, you go to the nearest utility. You can buy it from the bank, but please pay rent if someone already owns them. Rent = your dice amount x 10", action: "MOVE_TO_NEAREST_UTILITY" },
  { text: "Fast! Catch the nearest railway station! You can buy it from the bank, but please pay rent if someone already owns them. Rent = ordinary rent x 2", action: "MOVE_TO_NEAREST_RAILWAY" },
  { text: "Sorry, Namma Ooru Minsaara Vaariyam (NOMV) overcalculated your units. Collect ₹50 refund from the bank.", action: "COLLECT(50)" },
  { text: "You got a free bail card! You can have it, and use it when you go to jail. Or sell it!", action: "GET_OUT_OF_JAIL_FREE" },
  { text: "The infamous 'inconvenient today for a better tomorrow' CMRL sign pushes you back! Go back 3 spaces.", action: "MOVE_BACK(3)" },
  { text: "Chaiii, sirikira nee? Vaanga to jail! Sorry, if you actually pass Vaanga, still you don't get ₹200.", action: "GO_TO_JAIL" },
  { text: "It's repair day! Pay ₹25 for every BHK you own and ₹100 for every villa you own. To the bank.", action: "REPAIRS(25, 100)" },
  { text: "Train number 22625: Chennai to Bangalore double decker express, arriving at Chennai Central! Catch it, and collect ₹200 if you cross Vaanga.", action: "MOVE_TO(railway_1)" },
  { text: "Salty breeze, seafood stalls, and hungry cats! Just go to the Marina Beach already.", action: "MOVE_TO(marina)" },
  { text: "Elected as Varuthappadaadha Vaaliba Sangam Thalaivar! But pay everyone ₹50. Weird, I know.", action: "PAY_PLAYERS(50)" },
  { text: "They say buildings depreciate over time while land appreciates over time. Well, it's your land on OMR. So take that ₹150 from the bank!", action: "COLLECT(150)" }
];

export const COMMUNITY_CHEST_CARDS: Card[] = [
  { text: "Train number 12635: Vaigai Express, arriving! Catch it to go to 'Vaanga' and collect ₹200.", action: "MOVE_TO_GO" },
  { text: "Oops! State Bank of Tamil Nadu made a mistake. But hey, you can collect ₹200 from the bank.", action: "COLLECT(200)" },
  { text: "Healthcare, healthcare, healthcare.... you can't avoid. Pay ₹50 to the bank, please.", action: "PAY(50)" },
  { text: "Namma Ooru Paper Limited (NOPL) shares sold *rocket emojis*! Collect ₹50 from the bank.", action: "COLLECT(50)" },
  { text: "You got a free bail card! You can have it, and use it when you go to jail. Or sell it!", action: "GET_OUT_OF_JAIL_FREE" },
  { text: "Chaiii, sirikira nee? Vaanga to jail! Sorry, if you actually pass Vaanga, still you don't get ₹200.", action: "GO_TO_JAIL" },
  { text: "Watch Ranjani and Gayatri singing Nattakurunji in Parthasarathiswamisabha! I mean, you are the ticket salesman, so please collect ₹50 from every player.", action: "COLLECT_FROM_PLAYERS(50)" },
  { text: "Unekannapa, Pongal bonus laam vangura! Collect ₹100 from the bank already.", action: "COLLECT(100)" },
  { text: "Hey, you got a tax return! Auditor is waiting. Collect ₹20. From the bank, of course.", action: "COLLECT(20)" },
  { text: "Pirandhanaal Nalvaazhthukkal! Make every player gift ₹10 to you.", action: "COLLECT_FROM_PLAYERS(10)" },
  { text: "You got a call. I don't know, some insurance policy maturation apparently. Just take that ₹100 from the bank already.", action: "COLLECT(100)" },
  { text: "Could have avoided those extra chilies yesterday. Who will pay ₹50 to the bank for your hospital bills? You only! Pay ₹50 to the bank.", action: "PAY(50)" },
  { text: "We live in a society, where even LKG admission needs donation... Pay ₹50 to the bank.", action: "PAY(50)" },
  { text: "Keep scamming people for your Vaasthu consultation! Anyway, get that ₹25 from the bank. Nothing more.", action: "COLLECT(25)" },
  { text: "This corporation just knows to dig stuff up but not to fix it! Anyway, pay ₹40 for every BHK you own and ₹115 for every villa you own. To the bank.", action: "REPAIRS(40, 115)" },
  { text: "Oru Cow Adhaavadhu Oru Maadu! Po Po, get your ₹10 from the bank for your Jallikattu second prize.", action: "COLLECT(10)" },
  { text: "Thatha Paati Blessings = godly blessings! Collect ₹100 from them. Sorry, I mean from the bank.", action: "COLLECT(100)" }
];
