import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { mockProducts, mockCategories, mockAdminStats, mockOrders, mockDatabaseTables } from './src/data/mockData.js';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for Gemini client with required telemetry header
let genAiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!genAiInstance) {
    const apiKey = process.env.GEMINI_API_KEY || '';
    genAiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAiInstance;
}

// REST API Endpoints

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', brand: 'Aura Luxe Platform', timestamp: new Date().toISOString() });
});

// 2. Get Catalog Products with Filtering and Sorting
app.get('/api/products', (req, res) => {
  let { category, search, minPrice, maxPrice, brand, minRating, sortBy } = req.query;
  let result = [...mockProducts];

  if (category && typeof category === 'string' && category !== 'all') {
    result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search && typeof search === 'string' && search.trim() !== '') {
    const q = search.toLowerCase().trim();
    result = result.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (minPrice) {
    const minP = Number(minPrice);
    if (!isNaN(minP)) result = result.filter(p => p.price >= minP);
  }

  if (maxPrice) {
    const maxP = Number(maxPrice);
    if (!isNaN(maxP)) result = result.filter(p => p.price <= maxP);
  }

  if (brand && typeof brand === 'string') {
    result = result.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
  }

  if (minRating) {
    const r = Number(minRating);
    if (!isNaN(r)) result = result.filter(p => p.rating >= r);
  }

  // Sorting
  if (sortBy === 'price-low') {
    result.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    result.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'newest') {
    result.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
  } else {
    // Default: popularity/featured
    result.sort((a, b) => b.reviewCount - a.reviewCount);
  }

  res.json({ count: result.length, products: result });
});

// 3. Get single product by ID
app.get('/api/products/:id', (req, res) => {
  const product = mockProducts.find(p => p.id === req.params.id);
  if (!product) {
    res.status(404).json({ error: 'Product not found' });
    return;
  }
  res.json(product);
});

// 4. Get Categories
app.get('/api/categories', (req, res) => {
  res.json(mockCategories);
});

// 5. AI Smart Search using Gemini 3.6 Flash
app.post('/api/ai/search', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt || typeof prompt !== 'string') {
      res.status(400).json({ error: 'Prompt string is required' });
      return;
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `You are the AI Search Engine for Aura Luxe, an enterprise luxury e-commerce platform.
User query: "${prompt}"

Available product catalog items summary:
${mockProducts.map(p => `ID: ${p.id}, Title: ${p.title}, Category: ${p.category}, Price: $${p.price}, Brand: ${p.brand}, Tags: ${p.tags.join(', ')}`).join('\n')}

Analyze the query and return a JSON response with:
1. "matchingProductIds": array of product IDs matching the query intent best.
2. "explanation": a concise 1-2 sentence explanation of why these luxury products fit the user's intent.
3. "suggestedFilters": object with optional "category", "maxPrice", "brand".
Format response as valid raw JSON.`,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const jsonText = response.text || '{}';
    let parsed = { matchingProductIds: [], explanation: 'AI matching complete.', suggestedFilters: {} };
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      // Fallback keyword search if JSON parse fails
      const matched = mockProducts
        .filter(p => p.title.toLowerCase().includes(prompt.toLowerCase()) || p.tags.some(t => prompt.toLowerCase().includes(t)))
        .map(p => p.id);
      parsed = { matchingProductIds: matched, explanation: `Found ${matched.length} curated luxury items.`, suggestedFilters: {} };
    }

    res.json(parsed);
  } catch (err: any) {
    console.error('AI Search Error:', err);
    // Graceful fallback if API key missing or error occurs
    const matched = mockProducts
      .filter(p => p.title.toLowerCase().includes(req.body.prompt?.toLowerCase() || '') || p.tags.some(t => (req.body.prompt || '').toLowerCase().includes(t)))
      .map(p => p.id);

    res.json({
      matchingProductIds: matched.length > 0 ? matched : [mockProducts[0].id, mockProducts[2].id],
      explanation: 'Curated products matching your criteria.',
      suggestedFilters: {},
    });
  }
});

// 6. AI Personal Stylist & Concierge Chat using Gemini 3.6 Flash
app.post('/api/ai/chat', async (req, res) => {
  const { message = '', history } = req.body;
  const lowerMsg = (message || '').toLowerCase();

  try {
    const ai = getGeminiClient();

    const systemInstruction = `You are Vantage AI Stylist & Concierge for Vantage Global luxury e-commerce.
Your tone is articulate, warm, sophisticated, and helpful.
Directly answer any questions the user asks. If the user asks for recommendations, sizing, collections, shipping, or general chat, answer directly and thoughtfully.

Catalog items:
${mockProducts.map(p => `ID: ${p.id} | Title: ${p.title} | Brand: ${p.brand} | Category: ${p.category} | Price: $${p.price} | Stock: ${p.stock}`).join('\n')}

Format your response as valid JSON object containing:
- "reply": string (your direct answer to the user's message)
- "recommendedProductId": string (optional product ID if relevant, otherwise omit or null)`;

    let contents: any = message;
    if (history && Array.isArray(history) && history.length > 0) {
      contents = [
        ...history.map((h: any) => ({
          role: h.role === 'model' ? 'model' : 'user',
          parts: [{ text: h.parts?.[0]?.text || h.text || '' }],
        })),
        { role: 'user', parts: [{ text: message }] },
      ];
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const rawText = response.text || '';
    let parsed: any = {};
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { reply: rawText };
    }

    const replyText = parsed.reply || rawText || "I am at your service to guide you through our luxury collections.";
    const recId = parsed.recommendedProductId || null;

    res.json({
      reply: replyText,
      response: replyText,
      recommendedProductId: recId,
    });
  } catch (err: any) {
    console.error('AI Chat Error (Using Smart Fallback):', err);

    // Smart contextual fallback generator for when API key is unavailable or fails
    let fallbackReply = "Our luxury catalog features Swiss Horology, Haute Couture, and High-Res Audio Monoliths. What specific style or item can I assist you with?";
    let fallbackRecId: string | null = null;

    if (lowerMsg.includes('more collection') || lowerMsg.includes('show') || lowerMsg.includes('catalog') || lowerMsg.includes('items')) {
      fallbackReply = "Here are our premier collections:\n• Horology & Fine Jewellery\n• Haute Couture & Tailored Evening Wear\n• Spatial Studio Audio & Executive Tech\n\nWhich of these collections would you like to explore first?";
      fallbackRecId = 'prod-1';
    } else if (lowerMsg.includes('thank') || lowerMsg.includes('thanks') || lowerMsg.includes('appreciate')) {
      fallbackReply = "You are most welcome! It is an absolute pleasure assisting you. Let me know if you need sizing advice, order tracking, or styling suggestions.";
    } else if (lowerMsg.includes('okay') || lowerMsg.includes('ok') || lowerMsg.includes('sure') || lowerMsg.includes('got it')) {
      fallbackReply = "Wonderful. I am here whenever you wish to view specific details or add items to your cart.";
    } else if (lowerMsg.includes('watch') || lowerMsg.includes('timepiece') || lowerMsg.includes('horology') || lowerMsg.includes('chronograph')) {
      fallbackReply = "Our flagship watch is the Monolith Tourbillon Skeleton Watch ($3,450)—featuring an ultra-light Grade 5 Titanium chassis and Swiss manual movement.";
      fallbackRecId = 'prod-1';
    } else if (lowerMsg.includes('dress') || lowerMsg.includes('silk') || lowerMsg.includes('couture') || lowerMsg.includes('women')) {
      fallbackReply = "For evening wear, we recommend our Mulberry Silk Drape Evening Gown ($1,850)—hand-crafted in Italy with draped liquid-silk silhouette.";
      fallbackRecId = 'prod-2';
    } else if (lowerMsg.includes('audio') || lowerMsg.includes('sound') || lowerMsg.includes('speaker') || lowerMsg.includes('tech')) {
      fallbackReply = "Experience our Spatial Studio Node X1 Wireless Headphones ($549)—engineered with titanium acoustics and active noise cancellation.";
      fallbackRecId = 'prod-3';
    } else if (lowerMsg.includes('order') || lowerMsg.includes('place') || lowerMsg.includes('ship') || lowerMsg.includes('shipping') || lowerMsg.includes('delivery') || lowerMsg.includes('where') || lowerMsg.includes('who')) {
      fallbackReply = "When you place an order on Vantage Global, payment is securely authorized via Stripe or Razorpay. Our automated backend routes your request directly to our regional ateliers in Milan, Paris, or Tokyo. Physical white-glove shipping is executed via priority express partners (DHL Express Air or FedEx Priority Courier) with full transit insurance, temperature control, and OTP-verified doorstep hand-off. You can open our 'Order & Logistics Guide' in the top header for a full interactive simulation!";
    } else if (lowerMsg.includes('price') || lowerMsg.includes('discount') || lowerMsg.includes('sale') || lowerMsg.includes('offer')) {
      fallbackReply = "We currently offer exclusive Flash Release discounts up to 30% OFF on selected luxury releases. Use code VANTAGE15 at checkout for an extra 15% VIP discount.";
    } else if (lowerMsg.includes('shipping') || lowerMsg.includes('delivery') || lowerMsg.includes('track')) {
      fallbackReply = "All orders include complimentary Global Express shipping with full insured tracking. Standard delivery time is 24–48 hours.";
    }

    res.json({
      reply: fallbackReply,
      response: fallbackReply,
      recommendedProductId: fallbackRecId,
    });
  }
});

// 7. Get Database ER Diagram Schema & SQL Generator
app.get('/api/db/schema', (req, res) => {
  res.json({
    engine: 'MySQL 8.0 / Aurora MySQL',
    tables: mockDatabaseTables,
    sqlScript: `-- ==========================================
-- AURA LUXE ENTERPRISE MYSQL SCHEMAS
-- ==========================================

CREATE DATABASE IF NOT EXISTS aura_luxe_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE aura_luxe_db;

-- 1. Users Table
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  wallet_balance DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Categories Table
CREATE TABLE categories (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  image_url TEXT,
  product_count INT DEFAULT 0
) ENGINE=InnoDB;

-- 3. Products Table
CREATE TABLE products (
  id VARCHAR(36) PRIMARY KEY,
  sku VARCHAR(50) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  category_id VARCHAR(36) NOT NULL,
  brand VARCHAR(100) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2) NOT NULL,
  stock_quantity INT NOT NULL DEFAULT 0,
  rating_avg DECIMAL(3,2) DEFAULT 0.00,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Orders Table
CREATE TABLE orders (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  status ENUM('Placed','Packed','Shipped','Out for Delivery','Delivered','Cancelled') NOT NULL DEFAULT 'Placed',
  total_amount DECIMAL(10,2) NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  tracking_id VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Indexing for high-throughput queries
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_orders_user ON orders(user_id);
`,
  });
});

// 8. Admin Analytics Stats
app.get('/api/admin/stats', (req, res) => {
  res.json(mockAdminStats);
});

// Vite Middleware Integration for Development & Production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Aura Luxe Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
