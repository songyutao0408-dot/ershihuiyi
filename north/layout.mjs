import {NORTH_HOUSE as N, DETAIL as D, TREES, WATER_VAT} from '../src/layout.js'
import {writeFileSync} from 'node:fs'
writeFileSync('layout.json',JSON.stringify({N,D,TREES,WATER_VAT},null,2))
