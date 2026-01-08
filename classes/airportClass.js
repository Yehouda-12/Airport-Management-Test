import {Flight} from './flightClass.js'
import { RegularPassenger ,StudentPassenger,Passenger} from './passengersClass.js';
import { Ticket, VIPTicket } from './ticketClass.js';


export class Airport {
  constructor(flightList = []) {
    this.flightList = flightList;
  }
  add3Flight() {
    const fly1 = new Flight("Flight 101", "Airline 1", "1234", 100, 50, 80);
    const fly2 = new Flight("Flight 202", "Airline 2", "5678", 100, 50, 80);
    const fly3 = new Flight("FLIGHT 303", "Airline 3", "9632", 100, 50, 80);
    this.flightList.push(fly1, fly2, fly3);
  }
  createTicket() {
    this.flightList.forEach((flight) => {
      const totalTickets = flight.maxPassengers;
      const vipTicketsCount = totalTickets * 0.1;
      const regularTicketCount = totalTickets * 0.9;
      for (let i = 0; i < vipTicketsCount; i++) {
        const vipTicket = new VIPTicket(
          flight.VIPTicketPrice,
          `VIP  ${i + 1}`,
          ["Free alcohol", "Free food", "Hot towels"]
        );
        flight.addTicket(vipTicket);
      }
      for (let j = 0; j < regularTicketCount; j++) {
        const regularTicket = new Ticket(
          flight.regularTicketPrice,
          `regular ${j + 100}`
        );
        flight.addTicket(regularTicket);
      }
    });
  }
}

