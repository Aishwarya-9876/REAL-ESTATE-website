const fs = require('fs');
const path = require('path');

const CITIES = [
  { city: 'Chennai', state: 'Tamil Nadu', localities: ['Adyar', 'Anna Nagar', 'OMR', 'ECR', 'T Nagar', 'Velachery'] },
  { city: 'Bangalore', state: 'Karnataka', localities: ['Whitefield', 'Indiranagar', 'Koramangala', 'HSR Layout', 'Electronic City', 'Jayanagar'] },
  { city: 'Hyderabad', state: 'Telangana', localities: ['Banjara Hills', 'Jubilee Hills', 'Gachibowli', 'Hitech City', 'Madhapur', 'Kondapur'] },
  { city: 'Mumbai', state: 'Maharashtra', localities: ['Bandra', 'Juhu', 'Worli', 'Andheri', 'Powai', 'Malad'] },
  { city: 'Pune', state: 'Maharashtra', localities: ['Koregaon Park', 'Baner', 'Hinjewadi', 'Kalyani Nagar', 'Wakad', 'Viman Nagar'] },
  { city: 'Delhi', state: 'Delhi', localities: ['Greater Kailash', 'Defence Colony', 'Vasant Kunj', 'Dwarka', 'Saket', 'Hauz Khas'] },
  { city: 'Gurgaon', state: 'Haryana', localities: ['DLF Phase 1', 'DLF Phase 5', 'Sohna Road', 'Golf Course Road', 'Sector 56', 'Sector 82'] },
  { city: 'Noida', state: 'Uttar Pradesh', localities: ['Sector 62', 'Sector 150', 'Greater Noida', 'Sector 76', 'Sector 18', 'Sector 137'] },
];

const TYPES = ['Villa', 'Penthouse', 'Apartment', 'House', 'Condo', 'Studio'];
const AMENITIES_POOL = ['Swimming Pool', 'Gym', 'Clubhouse', '24/7 Security', 'Power Backup', 'Parking', 'Garden', 'Smart Home', 'Lift', 'Intercom'];
const FEATURES_POOL = ['Modular Kitchen', 'Marble Flooring', 'Balcony', 'Study Room', 'Servant Quarter', 'Vastu Compliant', 'Corner Unit', 'Park Facing'];

const IMAGE_POOL = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop',
  'https://images.unsplash.com/photo-1600047509807-ba8f8d28b08e?w=1200&h=800&fit=crop',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop',
  'https://images.unsplash.com/photo-1605276374101-dee2ccb7821e?w=1200&h=800&fit=crop',
  'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=800&fit=crop',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop',
  'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&h=800&fit=crop',
];

const AGENT_HEADSHOTS = [
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
];

const AGENTS_DATA = [
  { name: 'Arjun Mehta', title: 'Senior Luxury Agent', specialty: 'Premium Villas & Penthouses', experience: 14, city: 'Mumbai' },
  { name: 'Priya Sharma', title: 'Premium Property Consultant', specialty: 'Urban Apartments & Lofts', experience: 10, city: 'Bangalore' },
  { name: 'Rahul Reddy', title: 'International Real Estate Expert', specialty: 'Gated Communities & Estates', experience: 16, city: 'Hyderabad' },
  { name: 'Ananya Iyer', title: 'Luxury Home Specialist', specialty: 'Smart Homes & Modern Architecture', experience: 8, city: 'Chennai' },
  { name: 'Vikram Singh', title: 'Executive Property Advisor', specialty: 'Commercial & Investment Properties', experience: 18, city: 'Delhi' },
  { name: 'Kavya Nair', title: 'Boutique Estate Agent', specialty: 'Heritage & Luxury Residences', experience: 11, city: 'Pune' },
  { name: 'Rohan Kapoor', title: 'Senior Sales Director', specialty: 'High-Rise Luxury Apartments', experience: 13, city: 'Gurgaon' },
  { name: 'Sneha Gupta', title: 'Residential Specialist', specialty: 'Family Homes & Villas', experience: 9, city: 'Noida' },
  { name: 'Aditya Joshi', title: 'Waterfront Property Expert', specialty: 'Sea-Facing & Lake View Homes', experience: 12, city: 'Chennai' },
  { name: 'Meera Krishnan', title: 'Luxury Rental Consultant', specialty: 'Premium Rental Properties', experience: 7, city: 'Bangalore' },
  { name: 'Karthik Menon', title: 'Plot & Land Specialist', specialty: 'Luxury Plots & Farmhouses', experience: 15, city: 'Hyderabad' },
  { name: 'Divya Malhotra', title: 'NRI Property Advisor', specialty: 'NRI Investment Properties', experience: 10, city: 'Mumbai' },
  { name: 'Sanjay Verma', title: 'Commercial Real Estate Agent', specialty: 'Office Spaces & Retail', experience: 17, city: 'Delhi' },
  { name: 'Lakshmi Rao', title: 'Eco-Luxury Specialist', specialty: 'Sustainable Luxury Homes', experience: 6, city: 'Pune' },
  { name: 'Imran Khan', title: 'Premium Condo Advisor', specialty: 'Branded Residences', experience: 11, city: 'Gurgaon' },
];

const pick = (arr, n) => arr.sort(() => 0.5 - Math.random()).slice(0, n);
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const agents = AGENTS_DATA.map((a, i) => ({
  id: String(i + 1),
  name: a.name,
  title: a.title,
  specialty: a.specialty,
  experience: a.experience,
  phone: `+91 ${rand(70, 99)}${rand(10000000, 99999999)}`.replace(/(\+91 \d{2})(\d{4})(\d{4})/, '$1 $2 $3'),
  email: `${a.name.toLowerCase().replace(' ', '.')}@estatehub.in`,
  image: AGENT_HEADSHOTS[i % AGENT_HEADSHOTS.length],
  bio: `${a.name} is a trusted luxury real estate professional based in ${a.city} with ${a.experience}+ years of experience specializing in ${a.specialty.toLowerCase()}.`,
  propertiesSold: rand(80, 280),
  rating: (4.5 + Math.random() * 0.5).toFixed(1) * 1,
  city: a.city,
  social: { linkedin: '#', twitter: '#', instagram: '#' },
}));

const TITLE_PREFIX = ['Luxury', 'Premium', 'Modern', 'Spacious', 'Elegant', 'Contemporary', 'Grand', 'Exclusive'];
const TITLE_SUFFIX = ['Villa', 'Penthouse', 'Apartment', 'Residence', 'Home', 'Estate', 'Condo', 'Studio'];

const properties = [];
let id = 1;

CITIES.forEach((cityData) => {
  cityData.localities.forEach((locality, locIdx) => {
    const type = TYPES[(id + locIdx) % TYPES.length];
    const bedrooms = type === 'Studio' ? 1 : rand(2, 6);
    const bathrooms = Math.max(1, bedrooms - rand(0, 1));
    const area = type === 'Studio' ? rand(500, 900) : rand(1200, 6500);
    const listingType = id % 7 === 0 ? 'Rent' : 'Buy';
    const price = listingType === 'Rent'
      ? rand(25000, 350000)
      : rand(4500000, 150000000);
    const imgBase = IMAGE_POOL[id % IMAGE_POOL.length];

    properties.push({
      id: String(id),
      title: `${TITLE_PREFIX[id % TITLE_PREFIX.length]} ${TITLE_SUFFIX[id % TITLE_SUFFIX.length]} in ${locality}`,
      description: `A stunning ${type.toLowerCase()} located in ${locality}, ${cityData.city}. This premium property offers ${bedrooms} bedrooms, ${bathrooms} bathrooms, and ${area} sq ft of luxurious living space with world-class amenities and excellent connectivity.`,
      price,
      location: `${locality}, ${cityData.city}`,
      city: cityData.city,
      state: cityData.state,
      locality,
      bedrooms,
      bathrooms,
      area,
      garage: type === 'Studio' ? 0 : rand(1, 3),
      yearBuilt: rand(2015, 2024),
      type,
      status: listingType === 'Rent' ? 'For Rent' : 'For Sale',
      featured: id <= 8 || id % 9 === 0,
      isNew: id % 5 === 0,
      listingType,
      images: [
        imgBase,
        IMAGE_POOL[(id + 1) % IMAGE_POOL.length],
        IMAGE_POOL[(id + 2) % IMAGE_POOL.length],
      ],
      amenities: pick([...AMENITIES_POOL], rand(4, 6)),
      features: pick([...FEATURES_POOL], rand(3, 5)),
      agentId: String((id % agents.length) + 1),
    });
    id++;
  });
});

// Ensure at least 52 properties
while (properties.length < 52) {
  const cityData = CITIES[properties.length % CITIES.length];
  const locality = cityData.localities[0];
  const type = TYPES[properties.length % TYPES.length];
  const bedrooms = rand(2, 5);
  const listingType = properties.length % 6 === 0 ? 'Rent' : 'Buy';
  const price = listingType === 'Rent' ? rand(30000, 300000) : rand(8000000, 120000000);
  const nextId = properties.length + 1;
  const imgBase = IMAGE_POOL[nextId % IMAGE_POOL.length];

  properties.push({
    id: String(nextId),
    title: `Signature ${type} in ${locality}`,
    description: `An exceptional ${type.toLowerCase()} in ${locality}, ${cityData.city} offering premium finishes, excellent connectivity, and luxury amenities.`,
    price,
    location: `${locality}, ${cityData.city}`,
    city: cityData.city,
    state: cityData.state,
    locality,
    bedrooms,
    bathrooms: Math.max(1, bedrooms - 1),
    area: rand(1500, 5000),
    garage: rand(1, 2),
    yearBuilt: rand(2018, 2024),
    type,
    status: listingType === 'Rent' ? 'For Rent' : 'For Sale',
    featured: nextId <= 8,
    isNew: nextId % 4 === 0,
    listingType,
    images: [imgBase, IMAGE_POOL[(nextId + 1) % IMAGE_POOL.length]],
    amenities: pick([...AMENITIES_POOL], 5),
    features: pick([...FEATURES_POOL], 4),
    agentId: String((nextId % agents.length) + 1),
  });
}

const dataDir = path.join(__dirname, '..', 'data');
fs.writeFileSync(path.join(dataDir, 'agents.json'), JSON.stringify(agents, null, 2));
fs.writeFileSync(path.join(dataDir, 'properties.json'), JSON.stringify(properties, null, 2));

console.log(`Generated ${agents.length} agents and ${properties.length} properties.`);
