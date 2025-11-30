import React, { useEffect, useState } from "react";
import { getPassengers } from "../services/api";

export default function PassengersList() {
  const [passengers, setPassengers] = useState([]);

  useEffect(() => {
    fetchPassengers();
  }, []);

  const fetchPassengers = async () => {
    const res = await getPassengers();
    setPassengers(res.data);
  };

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Passengers</h2>
      <ul className="list-disc pl-5">
        {passengers.map((p) => (
          <li key={p.id}>
            {p.name} — {p.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
