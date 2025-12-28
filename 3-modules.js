// Modules

const names = require('./4-names.js')
const sayHi = require('./5-utils')
const persons = require("./6-alternative-flavor.js").items

sayHi(names.john)
sayHi(names.peter)

require("./7-mind-grenade.js")