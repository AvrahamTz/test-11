const assert = require('node:assert/strict');
const { RegularTicket, VIPTicket } = require('./tickets.js');
assert.deepStrictEqual(new RegularTicket.buyTicket(399),false)
assert.deepStrictEqual(new VIPTicket.buyTicket(670),false)
assert.deepStrictEqual(new RegularTicket.buyTicket(600),200)
assert.deepStrictEqual(new VIPTicket.buyTicket(1050),150)