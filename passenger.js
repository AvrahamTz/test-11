import { RegularTicket, VIPTicket } from "./tickets.js"

export class Passenger{
    constructor(name,IDNumber,amountOfMoney){
        this.name = name 
        this.IDNumber = IDNumber
        this.amountOfMoney = amountOfMoney
    }
    buyATicket(money){
      const buy  = new RegularTicket(this.name,this.IDNumber)
      buy.buyTicket(money)
      return buy
    }
    buyAVIP(money){
        const buy  = new VIPTicket(this.name)
        buy.buyTicket(money)
        return buy
    }
    }



class StudentPassenger extends Passenger{
     constructor(name,IDNumber,amountOfMoney,schoolOrUniversity){
        super(name,IDNumber,amountOfMoney)
        this.schoolOrUniversity = schoolOrUniversity
        this.buyATicket(this.amountOfMoney-this.discount())
        this.buyAVIP(this.amountOfMoney)
    }
    discount(){
        return this.amountOfMoney*0.1
    }
}

class RegularPassenger extends Passenger{
     constructor(name,IDNumber,amountOfMoney,workPlace,knowsAnAirportEmployee){
        super(name,IDNumber,amountOfMoney)
        this.workPlace = workPlace
        this.knowsAnAirportEmployee = knowsAnAirportEmployee
        this.buyATicket(this.amountOfMoney-this.friendsDiscountRegularTicket())
        this.buyAVIP(this.amountOfMoney-this.friendsDiscountVipTicket())
    }
    friendsDiscountRegularTicket(){
        if (this.knowsAnAirportEmployee === true){
            return this.amountOfMoney*0.2
        }
    }
     friendsDiscountVipTicket(){
        if (this.knowsAnAirportEmployee === true){
            return this.amountOfMoney*0.15
        }
    }

}
export{
    RegularPassenger,
    StudentPassenger
}





