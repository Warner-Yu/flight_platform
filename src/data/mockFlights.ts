import { Flight } from '../types/flight';
import { AIRLINES, AIRPORTS, AIRCRAFT_TYPES } from '../constants/airlines';

const generateRandomFlight = (index: number): Flight => {
  const airline = AIRLINES[Math.floor(Math.random() * AIRLINES.length)];
  const departureAirport = AIRPORTS[Math.floor(Math.random() * AIRPORTS.length)];
  const arrivalAirport = AIRPORTS.filter(a => a.city !== departureAirport.city)[
    Math.floor(Math.random() * (AIRPORTS.length - 1))
  ];
  
  const departureHour = Math.floor(Math.random() * 24);
  const departureMinute = Math.floor(Math.random() * 60);
  const durationHours = 2 + Math.floor(Math.random() * 5);
  const durationMinutes = Math.floor(Math.random() * 60);
  const totalDuration = durationHours * 60 + durationMinutes;
  
  const departureTime = new Date();
  departureTime.setHours(departureHour, departureMinute, 0, 0);
  
  const arrivalTime = new Date(departureTime.getTime() + totalDuration * 60000);
  
  const basePrice = 500 + Math.floor(Math.random() * 2000);
  const price = Math.floor(basePrice * (0.6 + Math.random() * 0.4));
  
  return {
    id: `flight-${index}`,
    flightNumber: `${airline.code}${1000 + Math.floor(Math.random() * 9000)}`,
    airline: airline.name,
    airlineCode: airline.code,
    aircraftType: AIRCRAFT_TYPES[Math.floor(Math.random() * AIRCRAFT_TYPES.length)],
    departure: {
      city: departureAirport.city,
      airport: departureAirport.name,
      terminal: ['T1', 'T2', 'T3'][Math.floor(Math.random() * 3)],
      time: `${departureHour.toString().padStart(2, '0')}:${departureMinute.toString().padStart(2, '0')}`,
      date: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    arrival: {
      city: arrivalAirport.city,
      airport: arrivalAirport.name,
      terminal: ['T1', 'T2', 'T3'][Math.floor(Math.random() * 3)],
      time: `${arrivalTime.getHours().toString().padStart(2, '0')}:${arrivalTime.getMinutes().toString().padStart(2, '0')}`,
      date: new Date(arrivalTime.getTime()).toISOString().split('T')[0],
    },
    duration: totalDuration,
    stops: Math.random() > 0.8 ? 1 : 0,
    price,
    basePrice,
    availableSeats: 5 + Math.floor(Math.random() * 50),
  };
};

export const mockFlights: Flight[] = Array.from({ length: 50 }, (_, i) => generateRandomFlight(i));

export const getFlightById = (id: string): Flight | undefined => {
  return mockFlights.find(f => f.id === id);
};

export const getFlightsByRoute = (departureCity: string, arrivalCity: string): Flight[] => {
  return mockFlights.filter(
    f => f.departure.city === departureCity && f.arrival.city === arrivalCity
  );
};