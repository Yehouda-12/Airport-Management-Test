import { Airport } from "./classes/airportClass.js";
import {
  RegularPassenger,
  StudentPassenger,
} from "./classes/passengersClass.js";

function main() {
  const airport = new Airport();
  airport.add3Flight();
  airport.createTicket();
  const regular = new RegularPassenger("yehouda", 123, 5000, "uytf", true);
  const student = new StudentPassenger("YEHIEL", 1235, 9878, "IUG");
  cconsole.log(regular.buyTicket(airport, "Flight 101", "regular"));

  console.log(student.buyTicket(airport, "Flight 101", "VIP"));
  
}
main();
