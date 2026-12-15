
import {lessthan,greaterthan,lessthanorequals,greaterthanorequals,equals,notequals} from './operatorsLogic'
import {add} from '../calculator/logicalCalc'

/* let a:number =100
let b:number =400

let result:boolean= lessthan(a,b)
console.log(result)

let result1 :boolean= greaterthan(a,b)
console.log(result1)

let result2 :boolean= lessthanorequals(a,b)
console.log(result2)

let result3 :boolean= greaterthanorequals(a,b)
console.log(result3)

let result4 :boolean= equals(a,b)
console.log(result4)

let result5 :boolean= notequals(a,b)
console.log(result5) */


let colleague1:number = 50000
let colleague2:number =80000
let myself:number =100000

let addsalary:number= add(colleague1,colleague2) 

let result6 :boolean = lessthan(myself,addsalary)

console.log(result6)

 
