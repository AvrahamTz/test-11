import { Airport } from "./airport.js";
import { RegularPassenger, StudentPassenger } from "./passenger.js";
const  airport = new Airport()
const regular = new RegularPassenger('avraham',70543754,6789,"analiza",false)
const student = new StudentPassenger("momo",750432548,1400,"kodkod")
airport.getAPlace("avraham","regular","worker",false,"analiza",6789,70543754)
airport.getAPlace("momo","vip","student",false,"kodkod",1400,750432548)
