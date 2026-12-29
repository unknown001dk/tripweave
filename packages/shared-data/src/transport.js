export const TRANSPORT_OPTIONS = [
  // Ooty
  {
    id: "trn-ooty-1",
    category: "train",
    operator: "Indian Railways (Nilgiri Mountain Railway)",
    name: "Mettupalayam – Ooty Heritage Toy Train",
    origin: "Coimbatore / Mettupalayam",
    destination: "Ooty",
    departureTime: "07:10",
    arrivalTime: "12:00",
    durationHours: 4.8,
    indicativePriceInr: 495,
    comfortClass: "First Class Heritage Coach",
    frequency: "Daily",
    notes: "UNESCO World Heritage scenic rack-and-pinion railway.",
    dataProvenance: "Static Demo Data"
  },
  {
    id: "bus-ooty-1",
    category: "bus",
    operator: "TNSTC / KPN Volvo AC",
    name: "Bengaluru – Ooty Overnight Sleeper/Seater",
    origin: "Bengaluru",
    destination: "Ooty",
    departureTime: "22:00",
    arrivalTime: "05:30",
    durationHours: 7.5,
    indicativePriceInr: 950,
    comfortClass: "AC Semi-Sleeper",
    frequency: "Daily Nightly",
    notes: "Drops at Ooty Central Bus Stand.",
    dataProvenance: "Static Demo Data"
  },
  {
    id: "car-ooty-1",
    category: "car",
    operator: "Nilgiri Cab Collective",
    name: "Coimbatore Airport/Junction – Ooty Private Sedan",
    origin: "Coimbatore",
    destination: "Ooty",
    departureTime: "Flexible",
    arrivalTime: "+3h 15m",
    durationHours: 3.25,
    indicativePriceInr: 3200,
    comfortClass: "Private AC Sedan (up to 4 pax)",
    frequency: "On Demand",
    notes: "Includes 36 hairpin-bend hill drive via Coonoor.",
    dataProvenance: "Indicative Price"
  },
  // Kodaikanal
  {
    id: "bus-kodai-1",
    category: "bus",
    operator: "Parveen Travels",
    name: "Chennai – Kodaikanal AC Sleeper",
    origin: "Chennai",
    destination: "Kodaikanal",
    departureTime: "21:15",
    arrivalTime: "06:45",
    durationHours: 9.5,
    indicativePriceInr: 1350,
    comfortClass: "AC Sleeper",
    frequency: "Daily",
    notes: "Direct hill-climb coach to Kodai Lake.",
    dataProvenance: "Static Demo Data"
  },
  {
    id: "train-kodai-1",
    category: "train",
    operator: "Southern Railway",
    name: "Pandian Express (to Kodai Road) + Shuttle",
    origin: "Chennai",
    destination: "Kodaikanal",
    departureTime: "21:40",
    arrivalTime: "08:15",
    durationHours: 10.5,
    indicativePriceInr: 820,
    comfortClass: "3AC + Hill Cab",
    frequency: "Daily",
    notes: "Train to Kodai Road (KQN) followed by 2h hill transfer.",
    dataProvenance: "Static Demo Data"
  },
  {
    id: "car-kodai-1",
    category: "car",
    operator: "Palani Hills Cabs",
    name: "Coimbatore – Kodaikanal Private SUV",
    origin: "Coimbatore",
    destination: "Kodaikanal",
    departureTime: "Flexible",
    arrivalTime: "+4h 30m",
    durationHours: 4.5,
    indicativePriceInr: 4400,
    comfortClass: "Private AC SUV (up to 6 pax)",
    frequency: "On Demand",
    notes: "Scenic Palani Ghat route.",
    dataProvenance: "Indicative Price"
  },
  // Coimbatore
  {
    id: "trn-cbe-1",
    category: "train",
    operator: "Southern Railway",
    name: "Vande Bharat Express (MAS – CBE)",
    origin: "Chennai",
    destination: "Coimbatore",
    departureTime: "14:25",
    arrivalTime: "20:15",
    durationHours: 5.8,
    indicativePriceInr: 1215,
    comfortClass: "AC Chair Car",
    frequency: "6 Days/Week",
    notes: "High-speed daytime rail link.",
    dataProvenance: "Static Demo Data"
  },
  {
    id: "bus-cbe-1",
    category: "bus",
    operator: "KSRTC Airavat Club Class",
    name: "Bengaluru – Coimbatore AC Volvo",
    origin: "Bengaluru",
    destination: "Coimbatore",
    departureTime: "07:30",
    arrivalTime: "14:00",
    durationHours: 6.5,
    indicativePriceInr: 890,
    comfortClass: "Volvo Multi-Axle AC",
    frequency: "Hourly",
    notes: "Via Hosur – Salem – Avinashi highway.",
    dataProvenance: "Static Demo Data"
  },
  // Chennai
  {
    id: "trn-chn-1",
    category: "train",
    operator: "Southern Railway",
    name: "Shatabdi Express (SBC – MAS)",
    origin: "Bengaluru",
    destination: "Chennai",
    departureTime: "06:00",
    arrivalTime: "11:00",
    durationHours: 5.0,
    indicativePriceInr: 980,
    comfortClass: "AC Chair Car (Meals Included)",
    frequency: "Daily",
    notes: "Fastest morning rail between Bengaluru and Chennai.",
    dataProvenance: "Static Demo Data"
  },
  {
    id: "car-chn-1",
    category: "car",
    operator: "Coromandel Intercity Cabs",
    name: "Bengaluru – Chennai Expressway Sedan",
    origin: "Bengaluru",
    destination: "Chennai",
    departureTime: "Flexible",
    arrivalTime: "+5h 45m",
    durationHours: 5.75,
    indicativePriceInr: 4900,
    comfortClass: "Private AC Sedan",
    frequency: "On Demand",
    notes: "Door-to-door pickup.",
    dataProvenance: "Indicative Price"
  },
  // Bengaluru
  {
    id: "trn-blr-1",
    category: "train",
    operator: "South Western Railway",
    name: "Brindavan Express (MAS – SBC)",
    origin: "Chennai",
    destination: "Bengaluru",
    departureTime: "07:40",
    arrivalTime: "13:40",
    durationHours: 6.0,
    indicativePriceInr: 540,
    comfortClass: "AC Chair Car",
    frequency: "Daily",
    notes: "Reliable daytime express.",
    dataProvenance: "Static Demo Data"
  },
  {
    id: "bus-blr-1",
    category: "bus",
    operator: "Zingbus Electric",
    name: "Coimbatore – Bengaluru EV Sleeper",
    origin: "Coimbatore",
    destination: "Bengaluru",
    departureTime: "23:00",
    arrivalTime: "05:30",
    durationHours: 6.5,
    indicativePriceInr: 999,
    comfortClass: "AC Electric Sleeper",
    frequency: "Daily",
    notes: "Zero-emission overnight coach.",
    dataProvenance: "Static Demo Data"
  }
];

export function searchTransport({ destination, origin, category = "all", maxPriceInr } = {}) {
  const destNorm = (destination || "").trim().toLowerCase();
  const origNorm = (origin || "").trim().toLowerCase();
  const catNorm = (category || "all").trim().toLowerCase();
  return TRANSPORT_OPTIONS.filter((t) => {
    if (destNorm && t.destination.toLowerCase() !== destNorm) return false;
    if (origNorm && !t.origin.toLowerCase().includes(origNorm)) return false;
    if (catNorm && catNorm !== "all" && t.category !== catNorm) return false;
    if (typeof maxPriceInr === "number" && maxPriceInr > 0 && t.indicativePriceInr > maxPriceInr) return false;
    return true;
  }).map((t) => ({ ...t }));
}

export function compareTransportOptions(ids = []) {
  const list = Array.isArray(ids) && ids.length > 0
    ? TRANSPORT_OPTIONS.filter((t) => ids.includes(t.id))
    : TRANSPORT_OPTIONS.slice(0, 4);
  const sortedByPrice = [...list].sort((a, b) => a.indicativePriceInr - b.indicativePriceInr);
  const sortedByDuration = [...list].sort((a, b) => a.durationHours - b.durationHours);
  return {
    comparedCount: list.length,
    cheapest: sortedByPrice[0] || null,
    fastest: sortedByDuration[0] || null,
    options: list.map((t) => ({ ...t }))
  };
}
