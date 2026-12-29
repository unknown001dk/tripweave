export const RESTAURANTS = [
  // Ooty
  {
    id: "rst-ooty-1",
    name: "Earl's Secret",
    destination: "Ooty",
    area: "Havelock Road",
    cuisines: ["Continental", "South Indian", "Nilgiri"],
    dietaryOptions: ["Vegetarian", "Non-Veg", "Gluten-Free"],
    avgCostForTwoInr: 1100,
    rating: 4.6,
    openingHours: "12:00 – 22:00",
    description: "Glasshouse-style heritage dining serving Nilgiri pepper chicken, wood-fired pasta, and herb-roasted vegetables.",
    menu: [
      { item: "Nilgiri Herb Mushroom Risotto", category: "Main", priceInr: 420, dietary: ["Vegetarian", "Gluten-Free"] },
      { item: "Coonoor Pepper Chicken Roast", category: "Main", priceInr: 490, dietary: ["Non-Veg", "Gluten-Free"] },
      { item: "Homemade Strawberry Tart", category: "Dessert", priceInr: 260, dietary: ["Vegetarian"] }
    ],
    dataProvenance: "Static Demo Data"
  },
  {
    id: "rst-ooty-2",
    name: "Adayar Ananda Bhavan (A2B) Ooty",
    destination: "Ooty",
    area: "Commercial Road",
    cuisines: ["South Indian", "North Indian"],
    dietaryOptions: ["Vegetarian", "Jain", "Vegan"],
    avgCostForTwoInr: 550,
    rating: 4.3,
    openingHours: "07:00 – 22:30",
    description: "Popular pure-vegetarian family restaurant known for crisp ghee roast dosa, filter coffee, and Jain thalis.",
    menu: [
      { item: "Ghee Masala Dosa", category: "Tiffin", priceInr: 165, dietary: ["Vegetarian"] },
      { item: "Jain Mini Meals", category: "Thali", priceInr: 240, dietary: ["Vegetarian", "Jain"] },
      { item: "Nilgiri Filter Coffee", category: "Beverage", priceInr: 60, dietary: ["Vegetarian"] }
    ],
    dataProvenance: "Static Demo Data"
  },
  {
    id: "rst-ooty-3",
    name: "Place To Bee",
    destination: "Ooty",
    area: "Club Road",
    cuisines: ["Italian", "Cafe", "Healthy"],
    dietaryOptions: ["Vegetarian", "Vegan", "Gluten-Free"],
    avgCostForTwoInr: 950,
    rating: 4.5,
    openingHours: "11:00 – 21:30",
    description: "Sustainable slow-food cafe partnering with local Toda honey & organic Nilgiri farms.",
    menu: [
      { item: "Wood-Fired Margherita Pizza", category: "Pizza", priceInr: 440, dietary: ["Vegetarian"] },
      { item: "Wild Honey & Millet Bowl", category: "Healthy", priceInr: 360, dietary: ["Vegetarian", "Gluten-Free"] },
      { item: "Vegan Avocado Toast", category: "Cafe", priceInr: 320, dietary: ["Vegan"] }
    ],
    dataProvenance: "Static Demo Data"
  },
  // Kodaikanal
  {
    id: "rst-kodai-1",
    name: "Cloud Street",
    destination: "Kodaikanal",
    area: "PT Road",
    cuisines: ["Wood-Fired Pizza", "Cafe", "European"],
    dietaryOptions: ["Vegetarian", "Non-Veg"],
    avgCostForTwoInr: 850,
    rating: 4.5,
    openingHours: "11:30 – 21:30",
    description: "Cozy stone-walled bistro famous for sourdough pizzas and hot spiced apple cider.",
    menu: [
      { item: "Four Cheese Sourdough Pizza", category: "Pizza", priceInr: 460, dietary: ["Vegetarian"] },
      { item: "Hot Spiced Apple Cider", category: "Beverage", priceInr: 150, dietary: ["Vegetarian", "Vegan"] }
    ],
    dataProvenance: "Static Demo Data"
  },
  // Coimbatore
  {
    id: "rst-cbe-1",
    name: "Sree Annapoorna Gowrishankar",
    destination: "Coimbatore",
    area: "RS Puram",
    cuisines: ["Kongunadu", "South Indian"],
    dietaryOptions: ["Vegetarian", "Jain"],
    avgCostForTwoInr: 480,
    rating: 4.7,
    openingHours: "06:30 – 22:30",
    description: "Iconic Coimbatore institution serving authentic Kongunadu tiffin and brass-cup filter coffee.",
    menu: [
      { item: "Annapoorna Special Ghee Roast", category: "Tiffin", priceInr: 145, dietary: ["Vegetarian"] },
      { item: "Arisi Paruppu Sadam", category: "Traditional", priceInr: 160, dietary: ["Vegetarian", "Gluten-Free"] }
    ],
    dataProvenance: "Static Demo Data"
  },
  // Chennai
  {
    id: "rst-chn-1",
    name: "Murugan Idli Shop",
    destination: "Chennai",
    area: "T. Nagar",
    cuisines: ["Chettinad", "South Indian"],
    dietaryOptions: ["Vegetarian", "Vegan", "Gluten-Free"],
    avgCostForTwoInr: 420,
    rating: 4.6,
    openingHours: "07:00 – 22:30",
    description: "Beloved Chennai classic serving fluffy mallige idlis with four signature chutneys and jigarthanda.",
    menu: [
      { item: "Ghee Podi Idli (2 pcs)", category: "Tiffin", priceInr: 130, dietary: ["Vegetarian", "Gluten-Free"] },
      { item: "Madurai Jigarthanda", category: "Dessert", priceInr: 140, dietary: ["Vegetarian"] }
    ],
    dataProvenance: "Static Demo Data"
  },
  // Bengaluru
  {
    id: "rst-blr-1",
    name: "MTR (Mavalli Tiffin Rooms)",
    destination: "Bengaluru",
    area: "Lalbagh Road",
    cuisines: ["Karnataka", "South Indian"],
    dietaryOptions: ["Vegetarian"],
    avgCostForTwoInr: 500,
    rating: 4.8,
    openingHours: "06:30 – 11:00, 12:30 – 20:30",
    description: "Century-old Bengaluru heritage eatery famous for crispy Masala Dosa, Rava Idli, and Bisibelebath.",
    menu: [
      { item: "MTR Rava Idli", category: "Tiffin", priceInr: 110, dietary: ["Vegetarian"] },
      { item: "Chandrahara & Filter Coffee", category: "Combo", priceInr: 160, dietary: ["Vegetarian"] }
    ],
    dataProvenance: "Static Demo Data"
  }
];

export function searchRestaurants({ destination, cuisine, dietary, maxCostForTwoInr } = {}) {
  const destNorm = (destination || "").trim().toLowerCase();
  const cuisNorm = (cuisine || "").trim().toLowerCase();
  const dietNorm = (dietary || "").trim().toLowerCase();
  return RESTAURANTS.filter((r) => {
    if (destNorm && r.destination.toLowerCase() !== destNorm) return false;
    if (cuisNorm && !r.cuisines.some((c) => c.toLowerCase().includes(cuisNorm))) return false;
    if (dietNorm && dietNorm !== "all" && !r.dietaryOptions.some((d) => d.toLowerCase() === dietNorm)) return false;
    if (typeof maxCostForTwoInr === "number" && maxCostForTwoInr > 0 && r.avgCostForTwoInr > maxCostForTwoInr) return false;
    return true;
  }).map((r) => ({ ...r }));
}

export function getRestaurantMenu(restaurantId) {
  const found = RESTAURANTS.find((r) => r.id === restaurantId);
  if (!found) return null;
  return {
    id: found.id,
    name: found.name,
    destination: found.destination,
    cuisines: found.cuisines,
    dietaryOptions: found.dietaryOptions,
    avgCostForTwoInr: found.avgCostForTwoInr,
    menu: found.menu,
    dataProvenance: found.dataProvenance
  };
}
