import React, { useState } from "react";
import { createFlight } from "../services/api";

export default function AddFlightForm() {
  const [form, setForm] = useState({
    flight_number: "",
    destination: "",
    departure_time: "",
    seats: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createFlight(form);
    alert("Flight added!");
  };

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Add Flight</h2>

      <form onSubmit={handleSubmit} className="space-y-3">

        <input
          type="text"
          placeholder="Flight Number"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({ ...form, flight_number: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Destination"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({ ...form, destination: e.target.value })
          }
        />

        <input
          type="datetime-local"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({ ...form, departure_time: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Seats"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({ ...form, seats: e.target.value })
          }
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Add
        </button>
      </form>
    </div>
  );
}
