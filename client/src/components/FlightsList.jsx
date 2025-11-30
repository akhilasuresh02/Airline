import React, { useEffect, useState } from "react";
import { getFlights, deleteFlight } from "../services/api";

export default function FlightsList() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    const res = await getFlights();
    setFlights(res.data); // backend sends array directly
  };

  const handleDelete = async (id) => {
    await deleteFlight(id);
    fetchFlights();
  };

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Flights</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Flight No</th>
            <th className="p-2 border">Destination</th>
            <th className="p-2 border">Departure</th>
            <th className="p-2 border">Seats</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {flights.map((f) => (
            <tr key={f.id}>
              <td className="p-2 border">{f.flight_number}</td>
              <td className="p-2 border">{f.destination}</td>
              <td className="p-2 border">{f.departure_time}</td>
              <td className="p-2 border">{f.seats}</td>
              <td className="p-2 border">
                <button
                  onClick={() => handleDelete(f.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
