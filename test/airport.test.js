import { Airport } from "../classes/airportClass.js";
import {
  RegularPassenger,
  StudentPassenger,
} from "../classes/passengersClass.js";
import assert from "node:assert";
import { describe, test } from "node:test";



describe("airport management", () => {
  test("passenger tries to buy ticket with not enough money", () => {
    const airport = new Airport();
    airport.add3Flight();
    airport.createTicket();
    const regular = new RegularPassenger("yehouda", 123, 25, "uytf", true);

    const result = regular.buyTicket(airport, "Flight 101", "regular");
    assert.strictEqual(result, false);
    test("passenger tries to buy ticket with enough money and the tickey match the passenger name",()=>{
        const airport = new Airport();
    airport.add3Flight();
    airport.createTicket();
    const regular = new RegularPassenger("yehouda", 123, 5000, "uytf", true);

    const result = regular.buyTicket(airport, "Flight 101", "regular");
    
    const flight = airport.flightList.find(flight => flight.name === "Flight 101");
    const ticket = flight.ticketList.find(t => t.username === "yehouda");
    assert.ok(ticket);
    test("passenger tries to buy ticket with enough money and passengers money is reduced by the correct ticket price",()=>{
        const airport = new Airport();
    airport.add3Flight();
    airport.createTicket();
    const regular = new RegularPassenger("yehouda", 123, 500, "uytf", false);

    const result = regular.buyTicket(airport, "Flight 101", "regular");
    const flight = airport.flightList.find(flight => flight.name === "Flight 101");
    const ticket = flight.ticketList.find(t => t.username === "yehouda");
    const ticketPrice = ticket.price;
    const AmountOfMoney = 500 - ticketPrice;
    assert.strictEqual(regular.amountOfMoney, AmountOfMoney);



    })
    
    

    })

  });
});
