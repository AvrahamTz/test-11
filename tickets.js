

class Tickets{
    constructor(){
        this.price = 0
        this.ownerName = ""
    }
    addPrice(num){
        this.price += num
    }
    yourName(name){
        this.ownerName += name
    }
    buyTicket(badget){
        if(badget<this.price){
            return false
        }else{
            return badget -= price
        }
    }
}

class RegularTicket extends Tickets{
    constructor(ownerName){
        super()
        this.ticketNumber = Math.floor(Math.random()*99999999)
        this.addPrice(400)
        this.yourName(ownerName)
    
    }
}
class VIPTicket extends Tickets{
    constructor(ownerName,number){
        super()
        this.ticketNumber = number  
        this.addPrice(900)
        this.yourName(ownerName)
        this.benefits = ["free alcohol","free food","hot towels"]
    
    }
}
export{
    RegularTicket,
    VIPTicket
}