/**
 * Database Seed Script
 * Run: node src/utils/seed.js
 * Seeds admin user + sample data for testing
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User    = require('../models/User');
const Driver  = require('../models/Driver');
const Car     = require('../models/Car');
const Product = require('../models/Product');
const News    = require('../models/News');
const History = require('../models/History');
const RaceCalendar = require('../models/RaceCalendar');
const Scoreboard   = require('../models/Scoreboard');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mercedes_f1';

const SEED_DATA = {
  users: [
    { name: 'Admin', email: 'admin@mercedesf1.com', password: 'Admin@123456', role: 'admin' },
    { name: 'Lewis Hamilton Fan', email: 'fan@example.com', password: 'Fan@123456', role: 'user' },
  ],

  drivers: [
    {
      name: 'George Russell', number: 63, nationality: 'British', age: 26,
      championships: 0, wins: 2, podiums: 18, poles: 3, fastestLaps: 6, careerPoints: 432,
      status: 'current', team: 'Mercedes-AMG Petronas F1 Team',
      description: 'George Russell joined Mercedes in 2022 after three seasons at Williams. Known for his exceptional qualifying pace and racecraft, Russell scored his debut Formula One victory at the 2022 Brazilian Grand Prix.',
      image: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/content/dam/fom-website/drivers/G/GEORUS01_George_Russell/georus01.png',
      seasons: [{ year: 2022, points: 275, position: 4 }, { year: 2023, points: 175, position: 8 }],
    },
    {
      name: 'Lewis Hamilton', number: 44, nationality: 'British', age: 39,
      championships: 7, wins: 103, podiums: 197, poles: 104, fastestLaps: 67, careerPoints: 4639,
      status: 'past', team: 'Mercedes-AMG Petronas F1 Team',
      description: 'Sir Lewis Hamilton is the most successful Formula One driver of all time, holding records for race wins, pole positions, and podiums. Seven-time World Champion and a global icon of the sport.',
      image: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png',
      seasons: [{ year: 2020, points: 347, position: 1 }, { year: 2021, points: 387, position: 2 }, { year: 2022, points: 240, position: 6 }, { year: 2023, points: 234, position: 3 }],
    },
  ],

  cars: [
    {
      name: 'W15', model: 'Mercedes-AMG F1 W15 E Performance', year: 2024,
      chassis: 'Carbon fibre/honeycomb composite structure',
      engine: 'Mercedes-AMG F1 M15 E Performance V6 Hybrid',
      horsepower: 1050, weight: 800, topSpeed: 360,
      acceleration: '0-200 km/h in 4.1s', downforce: '3,500 kg at 250 km/h', tires: 'Pirelli P Zero',
      description: 'The W15 represents a significant step forward in Mercedes\'s design philosophy. Built to reclaim championship glory, it features revolutionary aerodynamic innovations and improved power unit reliability.',
      highlights: ['Improved zero-pod sidepod concept', 'Enhanced DRS system', '1050bhp hybrid power unit', 'Advanced active suspension'],
      championships: 0, wins: 0,
      image: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/content/dam/fom-website/teams/2024/mercedes.png',
    },
    {
      name: 'W14', model: 'Mercedes-AMG F1 W14 E Performance', year: 2023,
      chassis: 'Carbon fibre/honeycomb composite structure',
      engine: 'Mercedes-AMG F1 M14 E Performance V6 Hybrid',
      horsepower: 1020, weight: 798, topSpeed: 355,
      acceleration: '0-200 km/h in 4.2s', downforce: '3,200 kg at 250 km/h', tires: 'Pirelli P Zero',
      description: 'The W14 was Mercedes\' recovery car after a challenging 2022 season. While not a championship contender, it showed significant improvement throughout the year.',
      highlights: ['Revised zero-pod concept', 'Improved floor concept', 'Enhanced power unit efficiency'],
      championships: 0, wins: 1,
      image: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/content/dam/fom-website/teams/2023/mercedes.png',
    },
  ],

  products: [
    { name: 'Mercedes-AMG F1 2024 Team T-Shirt', category: 'clothing', price: 59.99, originalPrice: 79.99, stock: 150, sizes: ['XS','S','M','L','XL','XXL'], colors: ['Black', 'White'], description: 'Official 2024 Mercedes-AMG Petronas F1 Team T-Shirt. 100% organic cotton with moisture-wicking technology.', tags: ['tshirt', 'team', '2024'], featured: true, isActive: true },
    { name: 'Mercedes F1 Team Cap 2024', category: 'headwear', price: 35.99, stock: 200, description: 'Official team cap with embroidered Mercedes-AMG F1 logo. Adjustable strap, one size fits all.', tags: ['cap', 'hat', 'team'], featured: true, isActive: true },
    { name: 'Mercedes F1 Replica Race Jacket', category: 'clothing', price: 149.99, stock: 75, sizes: ['S','M','L','XL','XXL'], colors: ['Black', 'Petronas Teal'], description: 'Premium replica race jacket with authentic team branding. Wind-resistant with multiple pockets.', tags: ['jacket', 'replica', 'premium'], featured: true, isActive: true },
    { name: 'George Russell #63 Driver Hoodie', category: 'clothing', price: 89.99, stock: 100, sizes: ['S','M','L','XL'], colors: ['Black'], description: 'George Russell driver hoodie with his race number and signature. Heavy fleece lining for warmth.', tags: ['hoodie', 'russell', 'driver'], isActive: true },
    { name: 'Mercedes F1 Car Model 1:18 Scale', category: 'collectibles', price: 199.99, stock: 30, description: 'Die-cast 1:18 scale replica of the 2024 Mercedes W15. Highly detailed with opening parts. Officially licensed.', tags: ['model', 'diecast', 'collectible'], featured: true, isActive: true },
    { name: 'Mercedes F1 Backpack', category: 'accessories', price: 79.99, stock: 60, description: 'Official team backpack with padded laptop compartment, multiple pockets and ergonomic straps.', tags: ['backpack', 'bag', 'accessories'], isActive: true },
    { name: 'F1 Steering Wheel Replica', category: 'collectibles', price: 299.99, stock: 20, description: 'Full-size replica steering wheel based on the 2023 Mercedes W14. Carbon fibre finish with functional paddle shifters display.', tags: ['steering wheel', 'replica', 'premium'], isActive: true },
    { name: 'Mercedes F1 LEGO Technic Set', category: 'toys', price: 149.99, stock: 45, description: 'Official LEGO Technic Mercedes-AMG F1 W14 set with 1,642 pieces. Includes George Russell minifigure.', tags: ['lego', 'toy', 'technic'], isActive: true },
  ],

  news: [
    {
      title: 'Mercedes Reveals W15: A New Era Begins',
      category: 'team',
      excerpt: 'Mercedes-AMG Petronas F1 Team unveils the W15 E Performance, their challenger for the 2024 Formula One season.',
      content: 'Mercedes-AMG Petronas F1 Team has today officially unveiled the W15 E Performance, their contender for the 2024 Formula One World Championship.\n\nThe car features significant aerodynamic updates, building on lessons learned from the challenging 2022 and 2023 seasons. The team has worked tirelessly over the winter to understand and resolve the porpoising issues that hampered their previous campaigns.\n\n"We\'ve made significant progress with the W15," said Technical Director James Allison. "The team has worked incredibly hard over the winter to understand the limitations of our previous concepts and we\'re confident we\'ve made meaningful steps forward."\n\nGeorge Russell, who leads the team alongside new signing Kimi Antonelli, expressed his excitement: "The feeling from the simulator has been really positive. We believe we can fight at the front this year."\n\nThe W15 will make its track debut at the Bahrain International Circuit for the season opener.',
      published: true, featured: true,
      tags: ['W15', '2024', 'launch', 'car reveal'],
    },
    {
      title: 'George Russell Takes Victory in Austrian Grand Prix',
      category: 'race',
      excerpt: 'A dominant performance from George Russell sees Mercedes return to the top step of the podium at the Red Bull Ring.',
      content: 'George Russell delivered a masterful drive at the Austrian Grand Prix, leading from pole position to take a commanding victory for the Mercedes-AMG Petronas F1 Team.\n\nStarting from pole, Russell managed his tyres expertly throughout the race, controlling the pace at the front to take the chequered flag 14 seconds clear of the field.\n\n"This is what we\'ve been working towards," said Russell after the race. "The car felt incredible all weekend. The team did a perfect job with the strategy and the pit stops were lightning quick."\n\nThe victory moves Mercedes up in the Constructors\' Championship standings as the team continues their renaissance.',
      published: true, featured: false,
      tags: ['race', 'victory', 'russell', 'austria'],
    },
    {
      title: 'Technical Deep Dive: The W15\'s Revolutionary Aerodynamic Concept',
      category: 'technical',
      excerpt: 'Our engineers explain the thinking behind the radical aerodynamic philosophy of the 2024 Mercedes challenger.',
      content: 'The Mercedes W15 represents a bold new direction in the team\'s aerodynamic thinking. After years of running zero-pod sidepods, the team has evolved their concept significantly for the 2024 season.\n\nThe revised floor design, new diffuser geometry, and updated front wing all work in harmony to improve both peak downforce and aero efficiency across a wider range of conditions.\n\n"We\'ve learned a huge amount about the regulations over the past two seasons," explains Chief Aerodynamicist Enrico Cardile. "The W15 reflects our deep understanding of the rule set and our ability to extract performance from concepts others haven\'t explored."\n\nThe power unit has also seen incremental improvements, with Mercedes claiming a small but significant step in both power and fuel efficiency for the M15 engine.',
      published: true, featured: false,
      tags: ['technical', 'aerodynamics', 'W15', 'engineering'],
    },
  ],

  history: [
    { year: 2021, title: 'The Closest Championship in History', achievements: ['Lewis Hamilton equals Michael Schumacher\'s record with 7th title (disputed)', 'Max Verstappen wins controversial championship on final lap', '8 race wins for Mercedes', 'Constructors\' Championship runner-up'], description: 'One of the most dramatic seasons in F1 history, culminating in Abu Dhabi with Lewis Hamilton losing the championship in the final lap after a controversial safety car restart.', championships: 0, wins: 8, drivers: ['Lewis Hamilton', 'Valtteri Bottas'] },
    { year: 2020, title: 'Dominant Season - 7th Championship', achievements: ['Lewis Hamilton wins 7th World Drivers\' Championship', '7th Constructors\' Championship for Mercedes', '13 wins from 17 races', 'Lewis Hamilton equals Schumacher\'s all-time win record (92 wins)'], description: 'Despite the COVID-19 pandemic shortening the season, Mercedes were utterly dominant. Hamilton won 11 races and broke multiple records.', championships: 1, wins: 13, drivers: ['Lewis Hamilton', 'Valtteri Bottas'] },
    { year: 2019, title: 'Back-to-Back Dominance', achievements: ['6th consecutive Constructors\' Championship', 'Lewis Hamilton wins 6th Drivers\' Championship', '15 wins from 21 races', 'First 1-2 finish at the British Grand Prix'], description: 'Mercedes continued their reign, with Hamilton claiming his sixth title in dominant fashion. The team won the first 8 races of the season.', championships: 1, wins: 15, drivers: ['Lewis Hamilton', 'Valtteri Bottas'] },
    { year: 2014, title: 'The Hybrid Era Begins', achievements: ['First Constructors\' Championship of the turbo-hybrid era', 'Nico Rosberg wins season opener in Australia', 'Lewis Hamilton wins Drivers\' Championship', '16 wins from 19 races'], description: 'The introduction of the hybrid power unit era saw Mercedes emerge as the dominant force. Their power unit advantage was enormous and they capitalised with a dominant season.', championships: 1, wins: 16, drivers: ['Lewis Hamilton', 'Nico Rosberg'] },
  ],

  raceCalendar: [
    { raceName: 'Bahrain Grand Prix', grandPrix: 'Gulf Air Bahrain Grand Prix', circuit: 'Bahrain International Circuit', location: 'Sakhir', country: 'Bahrain', date: new Date('2024-03-02'), endDate: new Date('2024-03-02'), round: 1, season: 2024, status: 'completed', laps: 57, circuitLength: '5.412 km', results: [{ position: 1, driverName: 'Max Verstappen', team: 'Red Bull Racing', time: '1:31:44.742', points: 25 }, { position: 2, driverName: 'Sergio Perez', team: 'Red Bull Racing', time: '+22.457s', points: 18 }, { position: 3, driverName: 'Carlos Sainz', team: 'Ferrari', time: '+25.110s', points: 15 }, { position: 4, driverName: 'Charles Leclerc', team: 'Ferrari', time: '+39.669s', points: 12 }, { position: 5, driverName: 'George Russell', team: 'Mercedes', time: '+46.047s', points: 10 }] },
    { raceName: 'Saudi Arabian Grand Prix', grandPrix: 'STC Saudi Arabian Grand Prix', circuit: 'Jeddah Corniche Circuit', location: 'Jeddah', country: 'Saudi Arabia', date: new Date('2024-03-09'), round: 2, season: 2024, status: 'completed', laps: 50, circuitLength: '6.174 km' },
    { raceName: 'Australian Grand Prix', grandPrix: 'Rolex Australian Grand Prix', circuit: 'Albert Park Circuit', location: 'Melbourne', country: 'Australia', date: new Date('2024-03-24'), round: 3, season: 2024, status: 'completed', laps: 58, circuitLength: '5.278 km' },
    { raceName: 'Japanese Grand Prix', grandPrix: 'MSC Cruises Japanese Grand Prix', circuit: 'Suzuka International Racing Course', location: 'Suzuka', country: 'Japan', date: new Date('2024-04-07'), round: 4, season: 2024, status: 'completed', laps: 53, circuitLength: '5.807 km' },
    { raceName: 'British Grand Prix', grandPrix: 'Qatar Airways British Grand Prix', circuit: 'Silverstone Circuit', location: 'Silverstone', country: 'United Kingdom', date: new Date('2024-07-07'), round: 12, season: 2024, status: 'completed', laps: 52, circuitLength: '5.891 km' },
    { raceName: 'Abu Dhabi Grand Prix', grandPrix: 'Etihad Airways Abu Dhabi Grand Prix', circuit: 'Yas Marina Circuit', location: 'Abu Dhabi', country: 'UAE', date: new Date('2024-12-08'), round: 24, season: 2024, status: 'upcoming', laps: 58, circuitLength: '5.281 km' },
  ],

  scoreboard: {
    season: 2024,
    driverStandings: [
      { position: 1, driverName: 'Max Verstappen', team: 'Red Bull Racing', points: 393, wins: 9 },
      { position: 2, driverName: 'Lando Norris', team: 'McLaren', points: 331, wins: 3 },
      { position: 3, driverName: 'Charles Leclerc', team: 'Ferrari', points: 307, wins: 3 },
      { position: 4, driverName: 'Oscar Piastri', team: 'McLaren', points: 262, wins: 2 },
      { position: 5, driverName: 'Carlos Sainz', team: 'Ferrari', points: 244, wins: 2 },
      { position: 6, driverName: 'George Russell', team: 'Mercedes', points: 192, wins: 1 },
      { position: 7, driverName: 'Lewis Hamilton', team: 'Mercedes', points: 166, wins: 2 },
      { position: 8, driverName: 'Sergio Perez', team: 'Red Bull Racing', points: 151, wins: 0 },
    ],
    teamStandings: [
      { position: 1, team: 'Red Bull Racing', points: 544, wins: 9 },
      { position: 2, team: 'Ferrari', points: 557, wins: 5 },
      { position: 3, team: 'McLaren', points: 593, wins: 5 },
      { position: 4, team: 'Mercedes-AMG Petronas', points: 358, wins: 3 },
      { position: 5, team: 'Aston Martin', points: 86, wins: 0 },
    ],
  },
};

async function seed() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected!');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Promise.all([
      User.deleteMany({}), Driver.deleteMany({}), Car.deleteMany({}),
      Product.deleteMany({}), News.deleteMany({}), History.deleteMany({}),
      RaceCalendar.deleteMany({}), Scoreboard.deleteMany({}),
    ]);

    // Seed Users
    console.log('👤 Seeding users...');
    const users = await User.create(SEED_DATA.users);
    const adminUser = users.find(u => u.role === 'admin');

    // Seed Drivers
    console.log('🏎️  Seeding drivers...');
    await Driver.create(SEED_DATA.drivers);

    // Seed Cars
    console.log('🚗 Seeding cars...');
    await Car.create(SEED_DATA.cars);

    // Seed Products
    console.log('🛍️  Seeding products...');
    await Product.create(SEED_DATA.products);

    // Seed News (with admin author)
    console.log('📰 Seeding news...');
    await News.create(SEED_DATA.news.map(n => ({ ...n, author: adminUser._id })));

    // Seed History
    console.log('📜 Seeding history...');
    await History.create(SEED_DATA.history);

    // Seed Race Calendar
    console.log('📅 Seeding race calendar...');
    await RaceCalendar.create(SEED_DATA.raceCalendar);

    // Seed Scoreboard
    console.log('🏆 Seeding scoreboard...');
    await Scoreboard.create(SEED_DATA.scoreboard);

    console.log('\n✅ Database seeded successfully!');
    console.log('──────────────────────────────────');
    console.log(`👤 Admin: admin@mercedesf1.com / Admin@123456`);
    console.log(`👤 User:  fan@example.com / Fan@123456`);
    console.log('──────────────────────────────────');
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB.');
  }
}

seed();
