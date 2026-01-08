export class Flights{
    constructor(flightName,airline,flightNumber){
        this.flightName = flightName
        this.airline = airline
        this.flightNumber = flightNumber
        this.maximumNumberOfPassengers = 0
        this.regularTicketPrice = 0
        this.VIPTicketPrice = 0
        this.ticketsList = []
    }
    airPlainCapacity(num){
        this.maximumNumberOfPassengers += num
    }
    setRegularTicketsPrice(num){
        this.regularTicketPrice += num
    }
    setVIPTicketsPrice(num){
        this.VIPTicketPrice += num
    }
    addAPassenger(ownerName){
        if (this.ticketsList.length < this.maximumNumberOfPassengers) 
            this.ticketsList.push(ownerName)
        console.log("the plain is full");
    }
    

}
