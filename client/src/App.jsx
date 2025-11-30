import React from "react";
import FlightsList from "./components/FlightsList.jsx";
import PassengersList from "./components/PassengersList.jsx";
import BookingForm from "./components/BookingForm.jsx";
import AddFlightForm from "./components/AddFlightForm.jsx";

export default function App() {
  return (
    <div className="p-8 bg-gray-100 min-h-screen space-y-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">Flight Booking System</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FlightsList />
        <PassengersList />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BookingForm />
        <AddFlightForm />
      </div>
    </div>
  );
}
