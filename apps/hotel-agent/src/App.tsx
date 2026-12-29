import React, { useEffect, useMemo, useState } from "react";
import { Building2, Calendar, CheckCircle2, MapPin, ShieldCheck, Star, Users } from "lucide-react";
import { AgentAppMount, PageHeader, StatusBadge } from "../../../packages/shared-ui/src/index";
import { HOTELS, searchHotels, validateDemoBooking } from "../public/domain/hotels.js";
import type { DemoHotelBooking, HotelRecord } from "../../../packages/shared-types/src/index";

declare global {
  var __tripweaveHotelPage:
    | {
        getState: () => {
          selectedDestination: string;
          maxBudget: number;
          guests: number;
          resultsCount: number;
          latestBooking: DemoHotelBooking | null;
        };
        applySearch: (params: { destination?: string; maxPricePerNight?: number; guests?: number }) => HotelRecord[];
        recordDemoBooking: (booking: DemoHotelBooking) => void;
      }
    | undefined;
}

const DIALOGS = {
  create_demo_booking: {
    title: "Confirm Demo Hotel Booking?",
    sentence: "This creates a demonstration hotel reservation (no real payment or external reservation is made).",
    confirm: "Confirm Demo Booking",
    decline: "Keep Browsing",
  },
};

export default function App() {
  const [destination, setDestination] = useState<string>("Ooty");
  const [maxBudget, setMaxBudget] = useState<number>(7000);
  const [guests, setGuests] = useState<number>(2);
  const [selectedHotel, setSelectedHotel] = useState<HotelRecord | null>(HOTELS[0]);
  const [guestName, setGuestName] = useState<string>("");
  const [checkIn, setCheckIn] = useState<string>("2027-01-15");
  const [checkOut, setCheckOut] = useState<string>("2027-01-18");
  const [bookings, setBookings] = useState<DemoHotelBooking[]>([]);
  const [formMsg, setFormMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const filteredHotels = useMemo(
    () => searchHotels({ destination: destination === "All" ? "" : destination, maxPricePerNight: maxBudget, guests }),
    [destination, maxBudget, guests]
  );

  useEffect(() => {
    globalThis.__tripweaveHotelPage = {
      getState: () => ({
        selectedDestination: destination,
        maxBudget,
        guests,
        resultsCount: filteredHotels.length,
        latestBooking: bookings[0] || null,
      }),
      applySearch: (params) => {
        if (params.destination) setDestination(params.destination);
        if (typeof params.maxPricePerNight === "number") setMaxBudget(params.maxPricePerNight);
        if (typeof params.guests === "number") setGuests(params.guests);
        return searchHotels(params);
      },
      recordDemoBooking: (booking) => {
        setBookings((prev) => [booking, ...prev]);
        setFormMsg({ ok: true, text: `Demo booking confirmed: ${booking.bookingRef} at ${booking.hotelName}` });
      },
    };
    return () => {
      delete globalThis.__tripweaveHotelPage;
    };
  }, [destination, maxBudget, guests, filteredHotels.length, bookings]);

  const handleManualBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHotel) return;
    const check = validateDemoBooking({
      hotelId: selectedHotel.id,
      roomType: selectedHotel.roomTypes[0].type,
      checkIn,
      checkOut,
      guests,
      guestName,
    });
    if (!check.ok) {
      setFormMsg({ ok: false, text: check.reason || "Invalid booking details." });
      return;
    }
    const booking: DemoHotelBooking = {
      bookingRef: `TW-HTL-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      hotelId: check.hotel!.id,
      hotelName: check.hotel!.name,
      roomType: check.selectedRoom!.type,
      destination: check.hotel!.destination,
      checkIn,
      checkOut,
      guests: check.guests!,
      nights: check.nights!,
      totalIndicativeInr: check.totalIndicativeInr!,
      guestName: check.guestName!,
      status: "Confirmed (Demo)",
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [booking, ...prev]);
    setFormMsg({ ok: true, text: `Confirmed Demo Booking ${booking.bookingRef} (₹${booking.totalIndicativeInr.toLocaleString("en-IN")} indicative).` });
    setGuestName("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 text-slate-900">
      <PageHeader
        subtitle="Independent Hotel Agentic Website"
        rightSlot={
          <div className="flex items-center gap-3 text-xs">
            <StatusBadge label="Network: tripweave_hotel" tone="emerald" />
            <a href="./agent-manifest.json" className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono transition">
              agent-manifest.json
            </a>
          </div>
        }
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Accommodation Discovery</h1>
                <p className="text-sm text-slate-600">
                  Filter static demonstration hotel inventory across Ooty, Kodaikanal, Coimbatore, Chennai, and Bengaluru.
                </p>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800 font-medium shrink-0">
                Static Demo Data
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Destination</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-lg bg-slate-50 border border-slate-300 px-3 py-2 text-sm text-slate-900"
                >
                  {["All", "Ooty", "Kodaikanal", "Coimbatore", "Chennai", "Bengaluru"].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Max Nightly Budget (₹{maxBudget})</label>
                <input
                  type="range"
                  min={1500}
                  max={10000}
                  step={250}
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="w-full accent-emerald-600 mt-2"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Guests</label>
                <input
                  type="number"
                  min={1}
                  max={4}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full rounded-lg bg-slate-50 border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredHotels.map((hotel) => (
              <div
                key={hotel.id}
                onClick={() => setSelectedHotel(hotel)}
                className={`cursor-pointer rounded-2xl border p-5 transition ${
                  selectedHotel?.id === hotel.id
                    ? "border-emerald-500 bg-emerald-50/30 shadow-md shadow-emerald-100"
                    : "border-slate-200 bg-white hover:border-cyan-400 shadow-sm"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-emerald-600" />
                      <h2 className="text-lg font-semibold text-slate-900">{hotel.name}</h2>
                      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                        <Star className="w-3 h-3 fill-emerald-500 text-emerald-500" /> {hotel.rating}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-cyan-600" /> {hotel.area}, {hotel.destination} •{" "}
                      <Users className="w-3.5 h-3.5 text-cyan-600" /> Up to {hotel.maxGuests} guests
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-emerald-700">
                      ₹{hotel.pricePerNightInr.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[11px] text-slate-500">Indicative / night</div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mt-3">{hotel.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {hotel.amenities.map((am) => (
                    <span key={am} className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      {am}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {selectedHotel && (
            <form onSubmit={handleManualBook} className="rounded-2xl border border-emerald-200 bg-white shadow-sm p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Demo Booking Request — {selectedHotel.name}
                </h3>
                <span className="text-xs font-medium text-cyan-700">{selectedHotel.roomTypes[0].type}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Guest Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Priya Nair"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full rounded-lg bg-slate-50 border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Check-in
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full rounded-lg bg-slate-50 border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Check-out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full rounded-lg bg-slate-50 border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>
              {formMsg && (
                <p className={`text-xs px-3 py-2 rounded-lg ${formMsg.ok ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : "bg-rose-50 text-rose-800 border border-rose-200"}`}>
                  {formMsg.text}
                </p>
              )}
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-sm font-medium transition shadow-sm"
              >
                Create Confirmed Demo Booking
              </button>
            </form>
          )}

          {bookings.length > 0 && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 space-y-2">
              <h3 className="text-sm font-semibold text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Confirmed Demo Bookings
              </h3>
              {bookings.map((b) => (
                <div key={b.bookingRef} className="text-xs text-slate-700 flex flex-wrap justify-between gap-2 border-t border-emerald-200 pt-2">
                  <span>
                    <strong>{b.bookingRef}</strong> — {b.hotelName} ({b.roomType}) for {b.guestName}
                  </span>
                  <span className="text-emerald-700 font-medium">
                    {b.checkIn} → {b.checkOut} • ₹{b.totalIndicativeInr.toLocaleString("en-IN")} (Indicative)
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <AgentAppMount
            title="Ask TripWeave Hotel Agent"
            greeting="I can search accommodation by destination and budget, inspect room details, and create a confirmed demo hotel booking."
            dialogs={DIALOGS}
            reviewDetails={(item) => {
              const args = item.arguments as {
                hotelId?: string;
                roomType?: string;
                checkIn?: string;
                checkOut?: string;
                guests?: number;
                guestName?: string;
              };
              const check = validateDemoBooking({
                hotelId: args.hotelId,
                roomType: args.roomType,
                checkIn: args.checkIn,
                checkOut: args.checkOut,
                guests: args.guests,
                guestName: args.guestName,
              });
              if (!check.ok) return { refusal: check.reason };
              return {
                details: [
                  ["Hotel", check.hotel!.name],
                  ["Room", check.selectedRoom!.type],
                  ["Dates", `${args.checkIn} to ${args.checkOut} (${check.nights} nights)`],
                  ["Guest", `${check.guestName} (${check.guests} guests)`],
                  ["Indicative Total", `₹${check.totalIndicativeInr!.toLocaleString("en-IN")} (Demo)`],
                ],
              };
            }}
          />
        </div>
      </main>
    </div>
  );
}
