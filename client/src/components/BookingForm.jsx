import React, { useEffect, useState } from "react";
import { getFlights, getPassengers, bookFlight } from "../services/api";

export default function BookingForm() {
  const [flights, setFlights] = useState([]);
  const [passengers, setPassengers] = useState([]);
  const [flight_id, setFlightID] = useState("");
  const [passenger_id, setPassengerID] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const f = await getFlights();
    const p = await getPassengers();
    setFlights(f.data);
    setPassengers(p.data);
  };

  const handleBook = async (e) => {
    e.preventDefault();
    await bookFlight({ flight_id, passenger_id });
    alert("Booking successful!");
  };

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Book Flight</h2>

      <form onSubmit={handleBook} className="space-y-3">

        <select
          className="w-full border p-2"
          onChange={(e) => setFlightID(e.target.value)}
        >
          <option>Select Flight</option>
          {flights.map((f) => (
            <option key={f.id} value={f.id}>
              {f.flight_number}
            </option>
          ))}
        </select>

        <select
          className="w-full border p-2"
          onChange={(e) => setPassengerID(e.target.value)}
        >
          <option>Select Passenger</option>
          {passengers.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Book
        </button>
      </form>
    </div>
  );
}
