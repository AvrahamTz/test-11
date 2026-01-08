import { Flights } from "./flights.js";
import { RegularPassenger, StudentPassenger } from "./passenger.js"


export class Airport{
    constructor(){
        this.paris = new Flights("paris","israair",987)
        this.paris.airPlainCapacity(765)
        this.paris.setRegularTicketsPrice(400)
        this.paris.setVIPTicketsPrice(900)
        this.london= new Flights('london',"elal",764)
        this.london.airPlainCapacity(456)
        this.london.setRegularTicketsPrice(650)
        this.london.setVIPTicketsPrice(1200)
        this.berlin= new Flights('berlin',"airline",777)
        this.berlin.airPlainCapacity(654)
        this.berlin.setRegularTicketsPrice(680)
        this.berlin.setVIPTicketsPrice(1340)
    }
    getAPlace(name,typeOfTicket,state,knowSomebody,workPlace,badget,IDNumber){
        if (state === "student"){
            const passenger = new StudentPassenger(name,IDNumber,badget,workPlace)
            if (typeOfTicket === "vip"){
                passenger.buyAVIP
                if (passenger.buyAVIP)
                    this.berlin.addAPassenger(name)

            }else{
                passenger.buyATicket
                if(passenger.buyATicket){
                    this.berlin.addAPassenger(name)
                }
        }
        }else{
            const passenger =new RegularPassenger(name,IDNumber,badget,workPlace,knowSomebody)
             if (typeOfTicket === "vip"){
                passenger.buyAVIP
                if (passenger.buyAVIP)
                    this.berlin.addAPassenger(name)

            }else{
                passenger.buyATicket
                if(passenger.buyATicket){
                    this.berlin.addAPassenger(name)
                }
        }
        } 
        
    }
}