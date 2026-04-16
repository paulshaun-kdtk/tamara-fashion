/**
 * Seed Script for ZW Custom Merch — Appwrite Database
 *
 * USAGE:
 *   1. Go to https://cloud.appwrite.io  →  your project
 *   2. Create a Database with ID:  zw_merch_db
 *   3. Create 3 collections inside it with the attributes listed below
 *   4. Run:  node seed.js
 *
 * ─── COLLECTION SCHEMAS ───────────────────────────────────
 *
 * Collection: "designs"  (ID: designs)
 *   - item_name              (string, 255, required)
 *   - item_price_base_currency (string, 50, required)
 *   - item_price_converted_currency (string, 50, required)
 *   - item_category          (string, 255)
 *   - images                 (string[], 500 each, array size 10)
 *   - is_public              (boolean, default false)
 *
 * Collection: "orders"  (ID: orders)
 *   - customer               (string, 255, required)
 *   - return_customer        (boolean, default false)
 *   - item_sold              (string, 255)
 *   - item_price             (string, 50)
 *   - item_cost              (string, 50)
 *   - supplier               (string, 255)
 *   - sold_from              (string, 255)
 *   - sold_date              (string, 50)
 *   - description            (string, 1000)
 *   - status                 (string, 50)   — values: in_progress | completed | cancelled
 *
 * Collection: "inventory"  (ID: inventory)
 *   - item_name              (string, 255, required)
 *   - quantity               (integer, required)
 *   - price                  (string, 50)
 *   - category               (string, 255)
 *
 * PERMISSIONS (set on each collection):
 *   Role: "any"  →  Read
 *   Role: "users" →  Create, Read, Update, Delete
 *
 * ──────────────────────────────────────────────────────────
 */

const { Client, Databases, ID } = require("node-appwrite");

const PROJECT_ID = "69dfaac3003b882748c6";
const DATABASE_ID = "zw_merch_db";
const API_KEY = process.env.APPWRITE_API_KEY || "standard_2857c289b3b8a523f734506f5f49204296776c82fcd13c107d36b1a0b50669a49fd0507ac3b432b1b43d824d6a57b48c87b9ed52ce9ed7b265dd9a40412680eb6369543fb761e25a7afec44832e151b524442dc7ce142770ae6b2337308be64d923f7957a0d99485f8570c2daca99ac67499a16aa133a3119ac6a81eed9fb577";

const client = new Client()
  .setEndpoint("https://sfo.cloud.appwrite.io/v1")
  .setProject(PROJECT_ID)
  .setKey(API_KEY);

const db = new Databases(client);

// ─── DEMO DATA ────────────────────────────────────────────

const designs = [
  {
    item_name: "Demon Slayer Shirt",
    item_price_base_currency: "$8",
    item_price_converted_currency: "ZWG160",
    item_category: "menswear, shirt, longsleeve",
    images: [
      "https://i.etsystatic.com/53817694/r/il/06180a/6147512438/il_fullxfull.6147512438_103i.jpg",
      "https://www.meotown.in/cdn/shop/files/3d-tshirt-mockup-on-rock-in-front-of-sea-background-0324_441292c6-f7a6-4b3a-8335-9308a8f14b00.jpg?v=1722453336&width=2048",
    ],
    is_public: true,
  },
  {
    item_name: "Jujutsu Kaisen Playfull Hoodie",
    item_price_base_currency: "$15",
    item_price_converted_currency: "ZWG300",
    item_category: "menswear, shirt, shortsleeve",
    images: [
      "https://teestheday.com/wp-content/uploads/2024/03/Jujutsu-Kaisen-Hoodie-Anime-5-400x560.jpg",
      "https://www.redwolf.in/image/cache/catalog/hoodies/jujutsu-kaisen-ill-murder-you-hoodie-india-back-600x800.jpg?m=1703305152",
    ],
    is_public: true,
  },
  {
    item_name: "Spider Themed Jeans",
    item_price_base_currency: "$25",
    item_price_converted_currency: "ZWG500",
    item_category: "menswear, pants",
    images: [
      "https://cdn.mall.adeptmind.ai/https%3A%2F%2Fscene7.zumiez.com%2Fis%2Fimage%2Fzumiez%2Fproduct_main_medium_2x%2FSalem7-Spider-Web-Black-Denim-Jeans-_376221-front-US.jpg_large.webp",
      "https://cdn.mall.adeptmind.ai/https%3A%2F%2Fscene7.zumiez.com%2Fis%2Fimage%2Fzumiez%2Fproduct_main_medium_2x%2FSalem7-Spider-Web-Black-Denim-Jeans-_376221-back-US.jpg_large.webp",
    ],
    is_public: true,
  },
  {
    item_name: "Customized All Stars",
    item_price_base_currency: "$20",
    item_price_converted_currency: "ZWG400",
    item_category: "unisex, footwear",
    images: [
      "https://cdn.pixabay.com/photo/2016/06/03/17/35/shoes-1433925_960_720.jpg",
    ],
    is_public: true,
  },
  {
    item_name: "Attack on Titan Joggers",
    item_price_base_currency: "$8",
    item_price_converted_currency: "ZWG160",
    item_category: "unisex, pants, winter",
    images: [
      "https://everythinganimee.com/cdn/shop/products/Se0e6f84cf6d3416a894e3ca0cc652cf6T.jpg?v=1676352846&width=460",
      "https://everythinganimee.com/cdn/shop/products/S13cdf73396744ea8a6457e207bb87241f.jpg?v=1676352851&width=460",
      "https://everythinganimee.com/cdn/shop/products/S2dd108d440da4ceb8f8ecdc1fd726467V.jpg?v=1676352854&width=1214",
    ],
    is_public: true,
  },
  {
    item_name: "DeadPool Themed Air Force",
    item_price_base_currency: "$40",
    item_price_converted_currency: "ZWG800",
    item_category: "unisex, footwear",
    images: [
      "https://cdn.ballwool.com/products/l/156223_83fc37979d5924646737fae7e8b9bc80a5b19734998d4f90c69e855fdb37685576a4a30910fa1e19565f62e0d18eb5991dcd015323e8c5721622bd1c48523c64.webp",
      "https://cdn.ballwool.com/products/1080_1440/156223_d192a42871ba5053e2da6ec5a6b927e6ee00151329438f0819d224c96eee790f3acf4bdc58ee353dfe60d4c9e6ade2c54bda6bad1a21de4d27673b9df665adbe.webp",
    ],
    is_public: true,
  },
  {
    item_name: "Customized Air Force 1's",
    item_price_base_currency: "$35",
    item_price_converted_currency: "ZWG700",
    item_category: "unisex, footwear",
    images: [
      "https://shecustomize.com/cdn/shop/files/blue-flowers-air-force-1s-custom-shoes-sneakers-shecustomize-2.jpg?v=1682440691&width=1000",
      "https://shecustomize.com/cdn/shop/files/blue-flowers-air-force-1s-custom-shoes-sneakers-shecustomize-3.jpg?v=1682440696&width=5000",
    ],
    is_public: true,
  },
  {
    item_name: "Deadpool and wolverine sweater",
    item_price_base_currency: "$12",
    item_price_converted_currency: "ZWG240",
    item_category: "unisex, sweater",
    images: [
      "https://i.etsystatic.com/40245757/r/il/63854c/6103866784/il_fullxfull.6103866784_88uz.jpg",
      "https://cdn.media.amplience.net/s/hottopic/32598223_hi",
    ],
    is_public: true,
  },
];

const orders = [
  {
    customer: "Tatenda Moyo",
    return_customer: false,
    item_sold: "Demon Slayer Shirt",
    item_price: "$8",
    item_cost: "$3",
    supplier: "AliExpress",
    sold_from: "Harare CBD",
    sold_date: "2026-04-01",
    description: "Custom size L with back print",
    status: "completed",
  },
  {
    customer: "Rudo Chikwanha",
    return_customer: true,
    item_sold: "Customized Air Force 1's",
    item_price: "$35",
    item_cost: "$18",
    supplier: "Local Artisan",
    sold_from: "Online",
    sold_date: "2026-04-05",
    description: "Blue floral pattern, women's size 7",
    status: "in_progress",
  },
  {
    customer: "Kudzai Nyathi",
    return_customer: false,
    item_sold: "Attack on Titan Joggers",
    item_price: "$8",
    item_cost: "$4",
    supplier: "AliExpress",
    sold_from: "Harare CBD",
    sold_date: "2026-04-10",
    description: "Size M, express delivery requested",
    status: "in_progress",
  },
  {
    customer: "Farai Mutasa",
    return_customer: true,
    item_sold: "DeadPool Themed Air Force",
    item_price: "$40",
    item_cost: "$22",
    supplier: "Local Artisan",
    sold_from: "Bulawayo Branch",
    sold_date: "2026-03-28",
    description: "Men's size 10, gift wrapped",
    status: "completed",
  },
  {
    customer: "Nyasha Dube",
    return_customer: false,
    item_sold: "Jujutsu Kaisen Playfull Hoodie",
    item_price: "$15",
    item_cost: "$6",
    supplier: "AliExpress",
    sold_from: "Online",
    sold_date: "2026-04-12",
    description: "Cancelled — wrong size ordered",
    status: "cancelled",
  },
];

const inventory = [
  { item_name: "Demon Slayer Shirt", quantity: 25, price: "$8.00", category: "Shirts" },
  { item_name: "Jujutsu Kaisen Hoodie", quantity: 12, price: "$15.00", category: "Hoodies" },
  { item_name: "Spider Themed Jeans", quantity: 8, price: "$25.00", category: "Pants" },
  { item_name: "Customized All Stars", quantity: 6, price: "$20.00", category: "Footwear" },
  { item_name: "Attack on Titan Joggers", quantity: 30, price: "$8.00", category: "Pants" },
  { item_name: "DeadPool Air Force", quantity: 4, price: "$40.00", category: "Footwear" },
  { item_name: "Custom Air Force 1's", quantity: 3, price: "$35.00", category: "Footwear" },
  { item_name: "Deadpool Sweater", quantity: 18, price: "$12.00", category: "Sweaters" },
  { item_name: "Blank T-Shirts (stock)", quantity: 100, price: "$2.50", category: "Raw Materials" },
  { item_name: "Heat Transfer Vinyl Rolls", quantity: 15, price: "$12.00", category: "Raw Materials" },
];

// ─── SEED RUNNER ──────────────────────────────────────────

async function seed() {
  console.log("🌱 Seeding ZW Custom Merch database...\n");

  console.log("  → Designs...");
  for (const d of designs) {
    await db.createDocument(DATABASE_ID, "designs", ID.unique(), d);
  }
  console.log(`    ✔ ${designs.length} designs created`);

  console.log("  → Orders...");
  for (const o of orders) {
    await db.createDocument(DATABASE_ID, "orders", ID.unique(), o);
  }
  console.log(`    ✔ ${orders.length} orders created`);

  console.log("  → Inventory...");
  for (const i of inventory) {
    await db.createDocument(DATABASE_ID, "inventory", ID.unique(), i);
  }
  console.log(`    ✔ ${inventory.length} inventory items created`);

  console.log("\n✅ Seed complete! All demo data is in your Appwrite database.");
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err.message);
  process.exit(1);
});
