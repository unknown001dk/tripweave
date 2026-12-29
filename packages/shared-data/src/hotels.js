export const HOTELS = [
  // Ooty
  {
    id: "htl-ooty-1",
    name: "Nilgiri Mist Retreat",
    destination: "Ooty",
    area: "Charring Cross",
    rating: 4.5,
    pricePerNightInr: 3400,
    maxGuests: 4,
    roomTypes: [
      { type: "Valley View Deluxe", pricePerNightInr: 3400, capacity: 2, amenities: ["Heater", "Balcony", "Breakfast", "Wi-Fi"] },
      { type: "Family Pine Suite", pricePerNightInr: 5200, capacity: 4, amenities: ["Fireplace", "2 Queen Beds", "Breakfast", "Wi-Fi"] }
    ],
    amenities: ["Free Wi-Fi", "Breakfast Included", "Room Heater", "Parking", "Mountain View"],
    checkInTime: "13:00",
    checkOutTime: "11:00",
    cancellationPolicy: "Free demo cancellation up to 24h before check-in.",
    description: "Cozy hillside boutique stay 1.2 km from Ooty Botanical Gardens with panoramic Nilgiri views.",
    dataProvenance: "Static Demo Data"
  },
  {
    id: "htl-ooty-2",
    name: "Savoy Heritage Cottage",
    destination: "Ooty",
    area: "Sylks Road",
    rating: 4.8,
    pricePerNightInr: 6800,
    maxGuests: 3,
    roomTypes: [
      { type: "Colonial Garden Room", pricePerNightInr: 6800, capacity: 2, amenities: ["Heritage Decor", "Heater", "Breakfast", "Tea Service"] },
      { type: "Heritage Manor Suite", pricePerNightInr: 9500, capacity: 3, amenities: ["Private Lawn", "Fireplace", "All Meals Option"] }
    ],
    amenities: ["Heritage Property", "Spa", "Garden Dining", "Bonfire", "Wi-Fi"],
    checkInTime: "14:00",
    checkOutTime: "12:00",
    cancellationPolicy: "Free demo cancellation up to 48h before check-in.",
    description: "19th-century colonial cottage surrounded by manicured tea-garden lawns.",
    dataProvenance: "Static Demo Data"
  },
  {
    id: "htl-ooty-3",
    name: "Pinecrest Budget Inn",
    destination: "Ooty",
    area: "Ettines Road",
    rating: 4.1,
    pricePerNightInr: 1850,
    maxGuests: 3,
    roomTypes: [
      { type: "Standard Cozy Room", pricePerNightInr: 1850, capacity: 2, amenities: ["Hot Water", "Wi-Fi", "Kettle"] },
      { type: "Triple Hill Room", pricePerNightInr: 2500, capacity: 3, amenities: ["Hot Water", "Wi-Fi", "Extra Bed"] }
    ],
    amenities: ["Free Wi-Fi", "24h Hot Water", "Travel Desk", "Near Bus Stand"],
    checkInTime: "12:00",
    checkOutTime: "10:00",
    cancellationPolicy: "Flexible demo cancellation.",
    description: "Clean, centrally located budget accommodation walking distance from Ooty Lake.",
    dataProvenance: "Static Demo Data"
  },
  // Kodaikanal
  {
    id: "htl-kodai-1",
    name: "Kodai Lakefront Villa",
    destination: "Kodaikanal",
    area: "Lake Road",
    rating: 4.6,
    pricePerNightInr: 3900,
    maxGuests: 4,
    roomTypes: [
      { type: "Lake Breeze Room", pricePerNightInr: 3900, capacity: 2, amenities: ["Lake View", "Heater", "Breakfast"] },
      { type: "Cedar Family Suite", pricePerNightInr: 5800, capacity: 4, amenities: ["2 Bedrooms", "Balcony", "Breakfast"] }
    ],
    amenities: ["Lake View", "Bicycle Rental", "Breakfast Included", "Bonfire"],
    checkInTime: "13:00",
    checkOutTime: "11:00",
    cancellationPolicy: "Free demo cancellation up to 24h before check-in.",
    description: "Serene lakefront property 300m from Kodai Lake boating pier.",
    dataProvenance: "Static Demo Data"
  },
  {
    id: "htl-kodai-2",
    name: "Cloudwalk Eco Lodge",
    destination: "Kodaikanal",
    area: "Vattakanal",
    rating: 4.3,
    pricePerNightInr: 2200,
    maxGuests: 2,
    roomTypes: [
      { type: "Shola Cabin", pricePerNightInr: 2200, capacity: 2, amenities: ["Valley Deck", "Wi-Fi", "Organic Breakfast"] }
    ],
    amenities: ["Eco-Friendly", "Organic Cafe", "Guided Treks", "Wi-Fi"],
    checkInTime: "12:00",
    checkOutTime: "10:30",
    cancellationPolicy: "Free demo cancellation up to 24h before check-in.",
    description: "Quiet wooden cabins overlooking the Dolphin's Nose valley.",
    dataProvenance: "Static Demo Data"
  },
  // Coimbatore
  {
    id: "htl-cbe-1",
    name: "Kovai Residency & Suites",
    destination: "Coimbatore",
    area: "RS Puram",
    rating: 4.4,
    pricePerNightInr: 2900,
    maxGuests: 3,
    roomTypes: [
      { type: "Executive King", pricePerNightInr: 2900, capacity: 2, amenities: ["AC", "Breakfast", "Workspace", "Wi-Fi"] },
      { type: "Junior Suite", pricePerNightInr: 4300, capacity: 3, amenities: ["AC", "Lounge", "Breakfast", "Airport Shuttle"] }
    ],
    amenities: ["AC", "Fitness Center", "South Indian Breakfast", "Parking"],
    checkInTime: "14:00",
    checkOutTime: "12:00",
    cancellationPolicy: "Free demo cancellation until 18:00 on check-in day.",
    description: "Modern business and transit hotel in upscale RS Puram, 20 mins from Coimbatore Junction.",
    dataProvenance: "Static Demo Data"
  },
  // Chennai
  {
    id: "htl-chn-1",
    name: "Marina Breeze Residency",
    destination: "Chennai",
    area: "Mylapore",
    rating: 4.5,
    pricePerNightInr: 4200,
    maxGuests: 4,
    roomTypes: [
      { type: "Coastal Deluxe", pricePerNightInr: 4200, capacity: 2, amenities: ["AC", "Breakfast", "Wi-Fi", "City View"] },
      { type: "Mylapore Family Suite", pricePerNightInr: 6400, capacity: 4, amenities: ["AC", "2 Rooms", "Breakfast"] }
    ],
    amenities: ["AC", "Rooftop Dining", "Wi-Fi", "Near Marina Beach"],
    checkInTime: "14:00",
    checkOutTime: "12:00",
    cancellationPolicy: "Free demo cancellation up to 24h before check-in.",
    description: "Contemporary stay steps away from Kapaleeshwarar Temple and Marina Beach.",
    dataProvenance: "Static Demo Data"
  },
  // Bengaluru
  {
    id: "htl-blr-1",
    name: "Indiranagar Gardenia Stay",
    destination: "Bengaluru",
    area: "Indiranagar",
    rating: 4.6,
    pricePerNightInr: 4600,
    maxGuests: 3,
    roomTypes: [
      { type: "Urban Loft", pricePerNightInr: 4600, capacity: 2, amenities: ["AC", "High-Speed Wi-Fi", "Breakfast", "Metro Access"] },
      { type: "Terrace Studio", pricePerNightInr: 6200, capacity: 3, amenities: ["AC", "Kitchenette", "Balcony", "Breakfast"] }
    ],
    amenities: ["AC", "Coworking Lounge", "Cafe", "Metro 400m"],
    checkInTime: "14:00",
    checkOutTime: "11:00",
    cancellationPolicy: "Free demo cancellation up to 24h before check-in.",
    description: "Tree-lined boutique hotel in vibrant Indiranagar near cafes and Namma Metro.",
    dataProvenance: "Static Demo Data"
  }
];

export function searchHotels({ destination, maxPricePerNight, guests = 2 } = {}) {
  const destNorm = (destination || "").trim().toLowerCase();
  return HOTELS.filter((h) => {
    if (destNorm && h.destination.toLowerCase() !== destNorm) return false;
    if (typeof maxPricePerNight === "number" && maxPricePerNight > 0 && h.pricePerNightInr > maxPricePerNight) return false;
    if (typeof guests === "number" && guests > 0 && h.maxGuests < guests) return false;
    return true;
  }).map((h) => ({ ...h }));
}

export function getHotelById(hotelId) {
  const found = HOTELS.find((h) => h.id === hotelId);
  return found ? { ...found } : null;
}

export function validateDemoBooking({ hotelId, roomType, checkIn, checkOut, guests, guestName }) {
  const hotel = getHotelById(hotelId);
  if (!hotel) {
    return { ok: false, reason: `Hotel '${hotelId}' was not found in the catalog.`, field: "hotelId" };
  }
  const cleanName = (guestName || "").trim();
  if (cleanName.length < 2) {
    return { ok: false, reason: "Guest name must be at least 2 characters.", field: "guestName" };
  }
  const guestCount = Number(guests);
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > hotel.maxGuests) {
    return { ok: false, reason: `Guests must be between 1 and ${hotel.maxGuests} for ${hotel.name}.`, field: "guests" };
  }
  const selectedRoom = hotel.roomTypes.find((r) => r.type.toLowerCase() === (roomType || "").trim().toLowerCase()) || hotel.roomTypes[0];
  if (guestCount > selectedRoom.capacity) {
    return { ok: false, reason: `${selectedRoom.type} fits up to ${selectedRoom.capacity} guests.`, field: "guests" };
  }
  const inDate = new Date(checkIn);
  const outDate = new Date(checkOut);
  if (!checkIn || !checkOut || Number.isNaN(inDate.getTime()) || Number.isNaN(outDate.getTime()) || outDate <= inDate) {
    return { ok: false, reason: "Check-out date must be after check-in date (YYYY-MM-DD).", field: "checkOut" };
  }
  const nights = Math.max(1, Math.round((outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24)));
  if (nights > 30) {
    return { ok: false, reason: "Demo bookings support up to 30 nights.", field: "checkOut" };
  }
  return {
    ok: true,
    hotel,
    selectedRoom,
    nights,
    totalIndicativeInr: selectedRoom.pricePerNightInr * nights,
    guestName: cleanName,
    guests: guestCount
  };
}
