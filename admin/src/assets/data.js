

// Importing product images
import p1_img from "./product_1.png";
import p2_img from "./product_2.png";
import p3_img from "./product_3.png";
import p4_img from "./product_4.png";
import p5_img from "./product_5.png";
import p6_img from "./product_6.png";
import p7_img from "./product_7.png";
import p8_img from "./product_8.png";
import p9_img from "./product_9.png";
import p10_img from "./product_10.png";
import p11_img from "./product_11.png";
import p12_img from "./product_12.png";
import p13_img from "./product_13.png";
import p14_img from "./product_14.png";
import p15_img from "./product_15.png";
import p16_img from "./product_16.png";
import p17_img from "./product_17.png";
import p18_img from "./product_18.png";
import p19_img from "./product_19.png";
import p20_img from "./product_20.png";
import p21_img from "./product_21.png";
import p22_img from "./product_22.png";
import p23_img from "./product_23.png";
import p24_img from "./product_24.png";
import p25_img from "./product_25.png";
import p26_img from "./product_26.png";
import p27_img from "./product_27.png";
import p28_img from "./product_28.png";
import p29_img from "./product_29.png";
import p30_img from "./product_30.png";
import p31_img from "./product_31.png";
import p32_img from "./product_32.png";
import p33_img from "./product_33.png";
import p34_img from "./product_34.png";


  const data_product = [
    {
      id: 1,
      name: "Wireless Headphones",
      old_price: 119.99,
      new_price: 89.99,
      category: "electronics",
      rating: 4.5,
      image: p1_img,
      description: "High-quality wireless headphones with noise cancellation",
      features: ["Noise Cancellation", "30-hr Battery", "Bluetooth 5.0"],
      stock: 15,
      brand: "Sony",
      discount: 25
    },
    {
      id: 2,
      name: "Running Shoes",
      old_price: 159.99,
      new_price: 129.99,
      category: "clothing",
      rating: 4.2,
      image: p2_img,
      description: "Comfortable running shoes for everyday training",
      features: ["Lightweight", "Breathable", "Shock Absorption"],
      stock: 23,
      brand: "Nike",
      discount: 19
    },
    {
      id: 3,
      name: "Smart Watch",
      old_price: 249.99,
      new_price: 199.99,
      category: "electronics",
      rating: 4.7,
      image: p3_img,
      description: "Feature-rich smartwatch with health monitoring",
      features: ["Heart Rate Monitor", "Water Resistant", "GPS"],
      stock: 8,
      brand: "Apple",
      discount: 20
    },
    {
      id: 4,
      name: "Coffee Maker",
      old_price: 99.99,
      new_price: 79.99,
      category: "home",
      rating: 4.0,
      image: p4_img,
      description: "Automatic coffee maker with programmable settings",
      features: ["Programmable", "24hr Timer", "Auto Shut-off"],
      stock: 17,
      brand: "Keurig",
      discount: 20
    },
    {
      id: 5,
      name: "Yoga Mat",
      old_price: 39.99,
      new_price: 29.99,
      category: "sports",
      rating: 4.3,
      image: p5_img,
      description: "Eco-friendly yoga mat with non-slip surface",
      features: ["Non-Slip", "Eco-Friendly", "Extra Thick"],
      stock: 32,
      brand: "Lululemon",
      discount: 25
    },
    {
      id: 6,
      name: "Desk Lamp",
      old_price: 49.99,
      new_price: 39.99,
      category: "home",
      rating: 4.1,
      image: p6_img,
      description: "LED desk lamp with adjustable brightness",
      features: ["Adjustable", "LED", "Energy Efficient"],
      stock: 21,
      brand: "IKEA",
      discount: 20
    },
    {
      id: 7,
      name: "Digital Camera",
      old_price: 699.99,
      new_price: 549.99,
      category: "electronics",
      rating: 4.6,
      image: p7_img,
      description: "Professional digital camera with 4K video",
      features: ["4K Video", "24MP Sensor", "Wi-Fi Connectivity"],
      stock: 6,
      brand: "Canon",
      discount: 21
    },
    {
      id: 8,
      name: "Winter Jacket",
      old_price: 189.99,
      new_price: 149.99,
      category: "clothing",
      rating: 4.4,
      image: p8_img,
      description: "Warm winter jacket with waterproof coating",
      features: ["Waterproof", "Insulated", "Wind Resistant"],
      stock: 14,
      brand: "The North Face",
      discount: 21
    },
    {
      id: 9,
      name: "Blender",
      old_price: 119.99,
      new_price: 89.99,
      category: "home",
      rating: 4.3,
      image: p9_img,
      description: "High-speed blender for smoothies and food processing",
      features: ["1000W Motor", "6 Blades", "BPA-Free"],
      stock: 19,
      brand: "Vitamix",
      discount: 25
    },
    {
      id: 10,
      name: "Water Bottle",
      old_price: 34.99,
      new_price: 24.99,
      category: "sports",
      rating: 4.7,
      image: p10_img,
      description: "Insulated water bottle that keeps drinks cold for 24 hours",
      features: ["24hr Cold", "Leak Proof", "BPA-Free"],
      stock: 41,
      brand: "Hydro Flask",
      discount: 29
    },
    {
      id: 11,
      name: "Gaming Mouse",
      old_price: 89.99,
      new_price: 69.99,
      category: "electronics",
      rating: 4.5,
      image: p11_img,
      description: "Precision gaming mouse with customizable RGB lighting",
      features: ["RGB Lighting", "Programmable Buttons", "High DPI"],
      stock: 22,
      brand: "Razer",
      discount: 22
    },
    {
      id: 12,
      name: "Backpack",
      old_price: 79.99,
      new_price: 59.99,
      category: "clothing",
      rating: 4.2,
      image: p12_img,
      description: "Durable backpack with laptop compartment and multiple pockets",
      features: ["Laptop Compartment", "Water Resistant", "Ergonomic"],
      stock: 27,
      brand: "JanSport",
      discount: 25
    },
    {
      id: 13,
      name: "Air Purifier",
      old_price: 249.99,
      new_price: 199.99,
      category: "home",
      rating: 4.4,
      image: p13_img,
      description: "HEPA air purifier for large rooms with smart sensors",
      features: ["HEPA Filter", "Smart Sensors", "Quiet Operation"],
      stock: 9,
      brand: "Dyson",
      discount: 20
    },
    {
      id: 14,
      name: "Dumbbell Set",
      old_price: 159.99,
      new_price: 129.99,
      category: "sports",
      rating: 4.6,
      image: p14_img,
      description: "Adjustable dumbbell set with storage rack",
      features: ["Adjustable", "Non-Slip Grip", "Durable"],
      stock: 13,
      brand: "Bowflex",
      discount: 19
    },
    {
      id: 15,
      name: "Wireless Earbuds",
      old_price: 159.99,
      new_price: 129.99,
      category: "electronics",
      rating: 4.5,
      image: p15_img,
      description: "True wireless earbuds with charging case",
      features: ["True Wireless", "Charging Case", "Noise Cancellation"],
      stock: 18,
      brand: "Samsung",
      discount: 19
    },
    {
      id: 16,
      name: "Sunglasses",
      old_price: 119.99,
      new_price: 89.99,
      category: "clothing",
      rating: 4.3,
      image: p16_img,
      description: "Polarized sunglasses with UV protection",
      features: ["Polarized", "UV Protection", "Lightweight"],
      stock: 25,
      brand: "Ray-Ban",
      discount: 25
    },
    {
      id: 17,
      name: "Robot Vacuum",
      old_price: 399.99,
      new_price: 299.99,
      category: "home",
      rating: 4.2,
      image: p17_img,
      description: "Smart robot vacuum with mapping technology",
      features: ["Smart Mapping", "App Control", "Self-Charging"],
      stock: 7,
      brand: "iRobot",
      discount: 25
    },
    {
      id: 18,
      name: "Yoga Blocks",
      old_price: 29.99,
      new_price: 19.99,
      category: "sports",
      rating: 4.1,
      image: p18_img,
      description: "Set of 2 high-density foam yoga blocks",
      features: ["High-Density Foam", "Lightweight", "Non-Slip"],
      stock: 36,
      brand: "Gaiam",
      discount: 33
    },
    {
      id: 19,
      name: "External SSD",
      old_price: 189.99,
      new_price: 149.99,
      category: "electronics",
      rating: 4.8,
      image: p19_img,
      description: "High-speed external SSD with USB-C connectivity",
      features: ["1TB Storage", "USB-C", "Shock Resistant"],
      stock: 16,
      brand: "Samsung",
      discount: 21
    },
    {
      id: 20,
      name: "Running Shorts",
      old_price: 49.99,
      new_price: 34.99,
      category: "clothing",
      rating: 4.4,
      image: p20_img,
      description: "Lightweight running shorts with moisture-wicking fabric",
      features: ["Moisture-Wicking", "Lightweight", "Pocket"],
      stock: 29,
      brand: "Under Armour",
      discount: 30
    },
    {
      id: 21,
      name: "Stand Mixer",
      old_price: 399.99,
      new_price: 329.99,
      category: "home",
      rating: 4.7,
      image: p21_img,
      description: "Powerful stand mixer with multiple attachments",
      features: ["10 Speeds", "Multiple Attachments", "Durable"],
      stock: 5,
      brand: "KitchenAid",
      discount: 18
    },
    {
      id: 22,
      name: "Resistance Bands",
      old_price: 34.99,
      new_price: 24.99,
      category: "sports",
      rating: 4.3,
      image: p22_img,
      description: "Set of 5 resistance bands with different tension levels",
      features: ["5 Resistance Levels", "Portable", "Durable"],
      stock: 42,
      brand: "Fit Simplify",
      discount: 29
    },
    {
      id: 23,
      name: "Tablet",
      old_price: 499.99,
      new_price: 399.99,
      category: "electronics",
      rating: 4.6,
      image: p23_img,
      description: "10-inch tablet with high-resolution display",
      features: ["10-inch Display", "64GB Storage", "Long Battery"],
      stock: 11,
      brand: "Samsung",
      discount: 20
    },
    {
      id: 24,
      name: "Hoodie",
      old_price: 69.99,
      new_price: 49.99,
      category: "clothing",
      rating: 4.5,
      image: p24_img,
      description: "Comfortable hoodie with fleece lining",
      features: ["Fleece Lining", "Kangaroo Pocket", "Soft"],
      stock: 31,
      brand: "Champion",
      discount: 29
    },
    {
      id: 25,
      name: "Air Fryer",
      old_price: 129.99,
      new_price: 99.99,
      category: "home",
      rating: 4.4,
      image: p25_img,
      description: "Digital air fryer with multiple cooking functions",
      features: ["Digital Display", "Multiple Functions", "Non-Stick"],
      stock: 14,
      brand: "Ninja",
      discount: 23
    },
    {
      id: 26,
      name: "Jump Rope",
      old_price: 19.99,
      new_price: 14.99,
      category: "sports",
      rating: 4.2,
      image: p26_img,
      description: "Adjustable speed jump rope with ball bearings",
      features: ["Adjustable", "Ball Bearings", "Lightweight"],
      stock: 47,
      brand: "Crossrope",
      discount: 25
    },
    {
      id: 27,
      name: "Gaming Headset",
      old_price: 99.99,
      new_price: 79.99,
      category: "electronics",
      rating: 4.3,
      image: p27_img,
      description: "Surround sound gaming headset with microphone",
      features: ["Surround Sound", "Noise-Canceling Mic", "Comfortable"],
      stock: 20,
      brand: "SteelSeries",
      discount: 20
    },
    {
      id: 28,
      name: "Denim Jacket",
      old_price: 119.99,
      new_price: 89.99,
      category: "clothing",
      rating: 4.6,
      image: p28_img,
      description: "Classic denim jacket with vintage wash",
      features: ["Classic Fit", "Vintage Wash", "Durable"],
      stock: 18,
      brand: "Levi's",
      discount: 25
    },
    {
      id: 29,
      name: "Food Processor",
      old_price: 159.99,
      new_price: 129.99,
      category: "home",
      rating: 4.5,
      image: p29_img,
      description: "Multi-functional food processor with various blades",
      features: ["Multi-Functional", "Various Blades", "Easy Clean"],
      stock: 10,
      brand: "Cuisinart",
      discount: 19
    },
    {
      id: 30,
      name: "Yoga Strap",
      old_price: 17.99,
      new_price: 12.99,
      category: "sports",
      rating: 4.0,
      image: p30_img,
      description: "Durable yoga strap for stretching and flexibility",
      features: ["Durable", "Adjustable", "Lightweight"],
      stock: 52,
      brand: "Manduka",
      discount: 28
    },
    {
      id: 31,
      name: "Wireless Charger",
      old_price: 49.99,
      new_price: 39.99,
      category: "electronics",
      rating: 4.2,
      image: p31_img,
      description: "Fast wireless charger with LED indicator",
      features: ["Fast Charging", "LED Indicator", "Universal"],
      stock: 24,
      brand: "Anker",
      discount: 20
    },
    {
      id: 32,
      name: "Beanie",
      old_price: 29.99,
      new_price: 19.99,
      category: "clothing",
      rating: 4.3,
      image: p32_img,
      description: "Warm beanie made from acrylic wool blend",
      features: ["Warm", "Stretchy", "Soft"],
      stock: 38,
      brand: "Carhartt",
      discount: 33
    },
    {
      id: 33,
      name: "Toaster",
      old_price: 69.99,
      new_price: 49.99,
      category: "home",
      rating: 4.1,
      image: p33_img,
      description: "2-slice toaster with multiple browning settings",
      features: ["2-Slice", "Browning Control", "Crumb Tray"],
      stock: 22,
      brand: "Breville",
      discount: 29
    },
    {
      id: 34,
      name: "Foam Roller",
      old_price: 39.99,
      new_price: 29.99,
      category: "sports",
      rating: 4.4,
      image: p34_img,
      description: "High-density foam roller for muscle recovery",
      features: ["High-Density", "Textured Surface", "Durable"],
      stock: 27,
      brand: "TriggerPoint",
      discount: 25
    }
  ];
  export default data_product