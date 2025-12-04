import p1_img from "./cloth_1.png";
import p2_img from "./cloth_2.png";
import p3_img from "./cloth_3.png";
import p4_img from "./cloth_4.png";
import p5_img from "./cloth_5.png";
import p6_img from "./cloth_6.png";
import p7_img from "./cloth_7.png";
import p8_img from "./cloth_8.png";
import p9_img from "./cloth_9.png";
import p10_img from "./cloth_10.png";
import p11_img from "./cloth_11.png";
import p12_img from "./cloth_12.png";
import p13_img from "./cloth_13.png";
import p14_img from "./cloth_14.png";
import p15_img from "./cloth_15.png";
import p16_img from "./cloth_16.png";
import p17_img from "./cloth_17.png";
import p18_img from "./cloth_18.png";
import p19_img from "./cloth_19.png";
import p20_img from "./cloth_20.png";
import p21_img from "./cloth_21.png";
import p22_img from "./cloth_22.png";
import p23_img from "./cloth_23.png";
import p24_img from "./cloth_24.png";
import p25_img from "./cloth_25.png";
import p26_img from "./cloth_26.png";
import p27_img from "./cloth_27.png";
import p28_img from "./cloth_28.png";
import p29_img from "./cloth_29.png";
import p30_img from "./cloth_30.png";
import p31_img from "./cloth_31.png";
import p32_img from "./cloth_32.png";
import p33_img from "./cloth_33.png";
import p34_img from "./cloth_34.png";
import p35_img from "./cloth_35.png";
import p36_img from "./cloth_36.png";

let all_product = [
  // Women's Products (12 items)
  {
    id: 1,
    name: "Floral Summer Dress",
    old_price: 69.99,
    new_price: 49.99,
    category: "women",
    rating: 4.5,
    image: p1_img,
    description: "Lightweight floral dress perfect for summer days",
    features: ["Lightweight", "Breathable", "Floral Print"],
    stock: 15,
    brand: "Zara"
  },
  {
    id: 2,
    name: "Maxi Evening Gown",
    old_price: 159.99,
    new_price: 129.99,
    category: "women",
    rating: 4.7,
    image: p2_img,
    description: "Elegant maxi gown for formal events",
    features: ["Floor-Length", "Flowy", "Evening Wear"],
    stock: 8,
    brand: "Reformation"
  },
  {
    id: 3,
    name: "Wrap Midi Dress",
    old_price: 79.99,
    new_price: 65.99,
    category: "women",
    rating: 4.6,
    image: p3_img,
    description: "Flattering wrap dress with midi length",
    features: ["Wrap Style", "Flattering Fit", "Midi Length"],
    stock: 32,
    brand: "Anthropologie"
  },
  {
    id: 4,
    name: "Bodycon Cocktail Dress",
    old_price: 69.99,
    new_price: 54.99,
    category: "women",
    rating: 4.5,
    image: p4_img,
    description: "Fitted bodycon dress for night out",
    features: ["Bodycon", "Knee-Length", "Stretchy"],
    stock: 19,
    brand: "H&M"
  },
  {
    id: 5,
    name: "Off-Shoulder Summer Dress",
    old_price: 59.99,
    new_price: 45.99,
    category: "women",
    rating: 4.2,
    image: p5_img,
    description: "Flirty off-shoulder dress for summer",
    features: ["Off-Shoulder", "Ruffled", "Summer"],
    stock: 28,
    brand: "ASOS"
  },
  {
    id: 6,
    name: "Casual Denim Dress",
    old_price: 64.99,
    new_price: 49.99,
    category: "women",
    rating: 4.3,
    image: p6_img,
    description: "Comfortable denim dress for everyday wear",
    features: ["Denim", "Button Front", "Casual"],
    stock: 22,
    brand: "Gap"
  },
  {
    id: 7,
    name: "Elegant Blouse",
    old_price: 45.99,
    new_price: 35.99,
    category: "women",
    rating: 4.4,
    image: p7_img,
    description: "Silky blouse for office or evening wear",
    features: ["Silk Blend", "Elegant", "Versatile"],
    stock: 18,
    brand: "Mango"
  },
  {
    id: 8,
    name: "Winter Sweater Dress",
    old_price: 89.99,
    new_price: 74.99,
    category: "women",
    rating: 4.6,
    image: p8_img,
    description: "Warm and cozy sweater dress for winter",
    features: ["Warm", "Knit", "Winter"],
    stock: 12,
    brand: "Free People"
  },
  {
    id: 9,
    name: "Bohemian Maxi Dress",
    old_price: 79.99,
    new_price: 64.99,
    category: "women",
    rating: 4.5,
    image: p9_img,
    description: "Flowy bohemian style maxi dress",
    features: ["Bohemian", "Flowy", "Maxi Length"],
    stock: 25,
    brand: "Urban Outfitters"
  },
  {
    id: 10,
    name: "Office Pencil Skirt",
    old_price: 49.99,
    new_price: 39.99,
    category: "women",
    rating: 4.3,
    image: p10_img,
    description: "Professional pencil skirt for office wear",
    features: ["Professional", "Tailored", "Office Appropriate"],
    stock: 20,
    brand: "Ann Taylor"
  },
  {
    id: 11,
    name: "Casual T-Shirt Dress",
    old_price: 39.99,
    new_price: 29.99,
    category: "women",
    rating: 4.1,
    image: p11_img,
    description: "Comfortable t-shirt dress for casual days",
    features: ["Cotton", "Comfortable", "Casual"],
    stock: 30,
    brand: "Old Navy"
  },
  {
    id: 12,
    name: "Evening Sequin Dress",
    old_price: 129.99,
    new_price: 99.99,
    category: "women",
    rating: 4.8,
    image: p12_img,
    description: "Sparkling sequin dress for special occasions",
    features: ["Sequin", "Sparkling", "Evening Wear"],
    stock: 10,
    brand: "Lulus"
  },

  // Men's Products (12 items)
  {
    id: 13,
    name: "Classic Men's Suit",
    old_price: 299.99,
    new_price: 249.99,
    category: "men",
    rating: 4.8,
    image: p13_img,
    description: "Elegant suit for formal occasions",
    features: ["Wool Blend", "Tailored Fit", "Includes Jacket & Pants"],
    stock: 12,
    brand: "Hugo Boss"
  },
  {
    id: 14,
    name: "Men's Denim Jacket",
    old_price: 89.99,
    new_price: 79.99,
    category: "men",
    rating: 4.4,
    image: p14_img,
    description: "Classic denim jacket for casual wear",
    features: ["Denim", "Classic Fit", "Versatile"],
    stock: 20,
    brand: "Levi's"
  },
  {
    id: 15,
    name: "Men's Casual Shirt",
    old_price: 54.99,
    new_price: 44.99,
    category: "men",
    rating: 4.3,
    image: p15_img,
    description: "Comfortable casual shirt for everyday wear",
    features: ["Cotton", "Button-Down", "Regular Fit"],
    stock: 25,
    brand: "Uniqlo"
  },
  {
    id: 16,
    name: "Men's Chino Pants",
    old_price: 69.99,
    new_price: 59.99,
    category: "men",
    rating: 4.4,
    image: p16_img,
    description: "Versatile chino pants for various occasions",
    features: ["Cotton Blend", "Slim Fit", "Versatile"],
    stock: 28,
    brand: "Banana Republic"
  },
  {
    id: 17,
    name: "Men's Leather Jacket",
    old_price: 249.99,
    new_price: 199.99,
    category: "men",
    rating: 4.7,
    image: p17_img,
    description: "Classic leather jacket for a rugged look",
    features: ["Genuine Leather", "Zipper Front", "Ribbed Cuffs"],
    stock: 10,
    brand: "Schott"
  },
  {
    id: 18,
    name: "Men's Polo Shirt",
    old_price: 39.99,
    new_price: 29.99,
    category: "men",
    rating: 4.2,
    image: p18_img,
    description: "Classic polo shirt for casual wear",
    features: ["Cotton", "Classic Fit", "Versatile"],
    stock: 35,
    brand: "Ralph Lauren"
  },
  {
    id: 19,
    name: "Men's Winter Coat",
    old_price: 199.99,
    new_price: 159.99,
    category: "men",
    rating: 4.6,
    image: p19_img,
    description: "Warm winter coat for cold weather",
    features: ["Insulated", "Water Resistant", "Warm"],
    stock: 15,
    brand: "The North Face"
  },
  {
    id: 20,
    name: "Men's Dress Shoes",
    old_price: 129.99,
    new_price: 99.99,
    category: "men",
    rating: 4.5,
    image: p20_img,
    description: "Classic dress shoes for formal occasions",
    features: ["Leather", "Comfortable", "Formal"],
    stock: 20,
    brand: "Cole Haan"
  },
  {
    id: 21,
    name: "Men's Athletic Shorts",
    old_price: 34.99,
    new_price: 24.99,
    category: "men",
    rating: 4.3,
    image: p21_img,
    description: "Comfortable athletic shorts for workouts",
    features: ["Moisture Wicking", "Lightweight", "Athletic"],
    stock: 40,
    brand: "Nike"
  },
  {
    id: 22,
    name: "Men's Sweater",
    old_price: 79.99,
    new_price: 64.99,
    category: "men",
    rating: 4.4,
    image: p22_img,
    description: "Warm sweater for casual winter wear",
    features: ["Wool Blend", "Warm", "Casual"],
    stock: 22,
    brand: "J.Crew"
  },
  {
    id: 23,
    name: "Men's Swim Trunks",
    old_price: 44.99,
    new_price: 34.99,
    category: "men",
    rating: 4.2,
    image: p23_img,
    description: "Quick-dry swim trunks for the beach",
    features: ["Quick-Dry", "Lightweight", "Beachwear"],
    stock: 30,
    brand: "Speedo"
  },
  {
    id: 24,
    name: "Men's Formal Shirt",
    old_price: 69.99,
    new_price: 54.99,
    category: "men",
    rating: 4.5,
    image: p24_img,
    description: "Crisp formal shirt for business occasions",
    features: ["Cotton", "Formal", "Professional"],
    stock: 18,
    brand: "Brooks Brothers"
  },

  // Kids' Products (12 items)
  {
    id: 25,
    name: "Kids' Dinosaur T-Shirt",
    old_price: 24.99,
    new_price: 19.99,
    category: "kids",
    rating: 4.6,
    image: p25_img,
    description: "Fun dinosaur print t-shirt for kids",
    features: ["Cotton", "Fun Print", "Comfortable"],
    stock: 45,
    brand: "Carter's"
  },
  {
    id: 26,
    name: "Kids' Jeans",
    old_price: 34.99,
    new_price: 27.99,
    category: "kids",
    rating: 4.3,
    image: p26_img,
    description: "Durable jeans for active kids",
    features: ["Denim", "Durable", "Stretch"],
    stock: 38,
    brand: "OshKosh"
  },
  {
    id: 27,
    name: "Kids' Winter Jacket",
    old_price: 59.99,
    new_price: 49.99,
    category: "kids",
    rating: 4.7,
    image: p27_img,
    description: "Warm winter jacket for cold days",
    features: ["Insulated", "Water Resistant", "Warm"],
    stock: 25,
    brand: "Columbia"
  },
  {
    id: 28,
    name: "Kids' Party Dress",
    old_price: 39.99,
    new_price: 29.99,
    category: "kids",
    rating: 4.5,
    image: p28_img,
    description: "Pretty party dress for special occasions",
    features: ["Sparkly", "Party Wear", "Comfortable"],
    stock: 20,
    brand: "Janie and Jack"
  },
  {
    id: 29,
    name: "Kids' Pajama Set",
    old_price: 29.99,
    new_price: 22.99,
    category: "kids",
    rating: 4.4,
    image: p29_img,
    description: "Comfortable pajama set for bedtime",
    features: ["Cotton", "Comfortable", "Fun Print"],
    stock: 50,
    brand: "Hanna Andersson"
  },
  {
    id: 30,
    name: "Kids' Rain Boots",
    old_price: 34.99,
    new_price: 27.99,
    category: "kids",
    rating: 4.6,
    image: p30_img,
    description: "Waterproof rain boots for puddle jumping",
    features: ["Waterproof", "Durable", "Fun Design"],
    stock: 30,
    brand: "Hunter"
  },
  {
    id: 31,
    name: "Kids' Athletic Shoes",
    old_price: 49.99,
    new_price: 39.99,
    category: "kids",
    rating: 4.5,
    image: p31_img,
    description: "Comfortable athletic shoes for active kids",
    features: ["Supportive", "Durable", "Lightweight"],
    stock: 35,
    brand: "Stride Rite"
  },
  {
    id: 32,
    name: "Kids' Swimwear Set",
    old_price: 29.99,
    new_price: 22.99,
    category: "kids",
    rating: 4.4,
    image: p32_img,
    description: "UV protective swimwear for beach days",
    features: ["UV Protection", "Quick-Dry", "Fun Print"],
    stock: 40,
    brand: "RuffleButts"
  },
  {
    id: 33,
    name: "Kids' Hooded Sweatshirt",
    old_price: 32.99,
    new_price: 26.99,
    category: "kids",
    rating: 4.3,
    image: p33_img,
    description: "Cozy hooded sweatshirt for cool days",
    features: ["Fleece", "Cozy", "Hooded"],
    stock: 42,
    brand: "Gap Kids"
  },
  {
    id: 34,
    name: "Kids' Formal Outfit",
    old_price: 49.99,
    new_price: 39.99,
    category: "kids",
    rating: 4.5,
    image: p34_img,
    description: "Adorable formal outfit for special events",
    features: ["Formal", "Comfortable", "Adjustable"],
    stock: 22,
    brand: "Childhoods Clothing"
  },
  {
    id: 35,
    name: "Kids' Leggings",
    old_price: 19.99,
    new_price: 15.99,
    category: "kids",
    rating: 4.4,
    image: p35_img,
    description: "Stretchy leggings for active play",
    features: ["Stretchy", "Comfortable", "Durable"],
    stock: 55,
    brand: "Cat & Jack"
  },
  {
    id: 36,
    name: "Kids' Winter Hat and Gloves Set",
    old_price: 24.99,
    new_price: 19.99,
    category: "kids",
    rating: 4.6,
    image: p36_img,
    description: "Warm hat and gloves set for winter",
    features: ["Warm", "Soft", "Matching Set"],
    stock: 35,
    brand: "Hatley"
  }
];

export default all_product;