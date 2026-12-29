export type DestinationId =
  | "Ooty"
  | "Kodaikanal"
  | "Coimbatore"
  | "Chennai"
  | "Bengaluru";

export type DataProvenance =
  | "Static Demo Data"
  | "Indicative Price"
  | "Confirmed Demo Booking";

export interface TripRequest {
  destination: string;
  origin?: string;
  startDate: string;
  endDate: string;
  days: number;
  travellers: number;
  budgetInr: number;
  preferences: string[];
  rawQuery?: string;
}

export interface HotelRecord {
  id: string;
  name: string;
  destination: DestinationId;
  area: string;
  rating: number;
  pricePerNightInr: number;
  maxGuests: number;
  roomTypes: {
    type: string;
    pricePerNightInr: number;
    capacity: number;
    amenities: string[];
  }[];
  amenities: string[];
  checkInTime: string;
  checkOutTime: string;
  cancellationPolicy: string;
  description: string;
  dataProvenance: DataProvenance;
}

export interface DemoHotelBooking {
  bookingRef: string;
  hotelId: string;
  hotelName: string;
  roomType: string;
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  totalIndicativeInr: number;
  guestName: string;
  status: "Confirmed (Demo)";
  createdAt: string;
}

export interface TransportOption {
  id: string;
  category: "bus" | "train" | "car";
  operator: string;
  name: string;
  origin: string;
  destination: DestinationId;
  departureTime: string;
  arrivalTime: string;
  durationHours: number;
  indicativePriceInr: number;
  comfortClass: string;
  frequency: string;
  notes: string;
  dataProvenance: DataProvenance;
}

export interface AttractionRecord {
  id: string;
  name: string;
  destination: DestinationId;
  area: string;
  category: "Nature" | "Heritage" | "Adventure" | "Cultural" | "Viewpoint";
  durationHours: number;
  entryFeeInr: number;
  openingHours: string;
  bestTime: string;
  description: string;
  highlights: string[];
  dataProvenance: DataProvenance;
}

export interface RestaurantRecord {
  id: string;
  name: string;
  destination: DestinationId;
  area: string;
  cuisines: string[];
  dietaryOptions: ("Vegetarian" | "Vegan" | "Jain" | "Non-Veg" | "Gluten-Free")[];
  avgCostForTwoInr: number;
  rating: number;
  openingHours: string;
  description: string;
  menu: {
    item: string;
    category: string;
    priceInr: number;
    dietary: string[];
  }[];
  dataProvenance: DataProvenance;
}

export interface AgentActivityEvent {
  id: string;
  timestamp: string;
  source: string;
  target?: string;
  phase:
    | "analyzing"
    | "consent_requested"
    | "consent_granted"
    | "consent_declined"
    | "partner_called"
    | "partner_responded"
    | "tool_called"
    | "tool_completed"
    | "tool_failed"
    | "itinerary_generated"
    | "error";
  message: string;
  detail?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  diningSuggestion?: string;
}

export interface ConsolidatedItinerary {
  id: string;
  destination: string;
  durationDays: number;
  travellers: number;
  budgetInr: number;
  overview: string;
  accommodation?: {
    hotelName: string;
    roomType?: string;
    nights: number;
    indicativeTotalInr: number;
    sourceAgent: string;
    provenance: DataProvenance;
  };
  transportation?: {
    mode: string;
    operator: string;
    route: string;
    indicativeTotalInr: number;
    sourceAgent: string;
    provenance: DataProvenance;
  };
  days: ItineraryDay[];
  attractionsSummary: {
    name: string;
    area: string;
    entryFeeInr: number;
    sourceAgent: string;
  }[];
  restaurantsSummary: {
    name: string;
    cuisine: string;
    avgCostForTwoInr: number;
    sourceAgent: string;
  }[];
  costBreakdown: {
    accommodationInr: number;
    transportInr: number;
    attractionsInr: number;
    diningInr: number;
    estimatedTotalInr: number;
    withinBudget: boolean;
  };
  attributions: {
    agent: string;
    origin: string;
    status: "responded" | "declined" | "not_contacted";
  }[];
  generatedAt: string;
}
