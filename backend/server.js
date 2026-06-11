const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const loadJSON = (filename) => {
  const filePath = path.join(__dirname, 'data', filename);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

const getProperties = () => loadJSON('properties.json');
const getAgents = () => loadJSON('agents.json');

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'EstateHub API is running' });
});

app.get('/api/properties', (req, res) => {
  const properties = getProperties();
  let result = [...properties];
  const { location, type, bedrooms, minPrice, maxPrice, listingType, search, sort, page = 1, limit = 6 } = req.query;

  const matchesQuery = (p, q) => {
    const haystack = [p.title, p.location, p.city, p.state, p.locality, p.type]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  };

  if (search) {
    const q = search.toLowerCase().trim();
    result = result.filter((p) => matchesQuery(p, q));
  }

  if (location) {
    const loc = location.toLowerCase().trim();
    result = result.filter((p) => matchesQuery(p, loc));
  }

  if (type && type !== 'all') {
    result = result.filter((p) => p.type.toLowerCase() === type.toLowerCase());
  }

  if (bedrooms) {
    result = result.filter((p) => p.bedrooms >= parseInt(bedrooms));
  }

  if (listingType && listingType !== 'all') {
    result = result.filter((p) => p.listingType.toLowerCase() === listingType.toLowerCase());
  }

  if (minPrice) {
    result = result.filter((p) => p.price >= parseInt(minPrice));
  }

  if (maxPrice) {
    result = result.filter((p) => p.price <= parseInt(maxPrice));
  }

  if (sort) {
    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => b.yearBuilt - a.yearBuilt);
        break;
      case 'area-desc':
        result.sort((a, b) => b.area - a.area);
        break;
      default:
        break;
    }
  }

  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const total = result.length;
  const totalPages = Math.ceil(total / limitNum);
  const start = (pageNum - 1) * limitNum;
  const paginated = result.slice(start, start + limitNum);

  res.json({
    data: paginated,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages,
    },
  });
});

app.get('/api/properties/:id', (req, res) => {
  const properties = getProperties();
  const agents = getAgents();
  const property = properties.find((p) => p.id === req.params.id);
  if (!property) {
    return res.status(404).json({ error: 'Property not found' });
  }

  const agent = agents.find((a) => a.id === property.agentId);
  const similar = properties
    .filter((p) => p.id !== property.id && (p.type === property.type || p.city === property.city))
    .slice(0, 3);

  res.json({ ...property, agent, similar });
});

app.get('/api/featured-properties', (req, res) => {
  const properties = getProperties();
  const featured = properties.filter((p) => p.featured);
  res.json(featured);
});

app.get('/api/agents', (req, res) => {
  res.json(getAgents());
});

app.get('/api/agents/:id', (req, res) => {
  const agents = getAgents();
  const properties = getProperties();
  const agent = agents.find((a) => a.id === req.params.id);
  if (!agent) {
    return res.status(404).json({ error: 'Agent not found' });
  }

  const agentProperties = properties.filter((p) => p.agentId === agent.id);
  res.json({ ...agent, properties: agentProperties });
});

app.listen(PORT, () => {
  console.log(`EstateHub API running on http://localhost:${PORT}`);
});
