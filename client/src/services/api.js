import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

// Flights
export const getFlights = () => API.get("/flights");
export const createFlight = (data) => API.post("/flights", data);
export const updateFlight = (id, data) => API.put(`/flights/${id}`, data);
export const deleteFlight = (id) => API.delete(`/flights/${id}`);

// Passengers
export const getPassengers = () => API.get("/passengers");

// Booking
export const bookFlight = (data) => API.post("/book", data);

export default API;
