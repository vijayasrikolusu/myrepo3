let a: number =10
let b: number =40

console.log(a+b)

function batchdetails(batchname:string,batchstartdate:number,batchenddate:number,batchtime:string,batchactive:boolean)
{
console.log("Batch Name:"+batchname)
console.log("Batch Start Date:"+batchstartdate)
console.log("Batch End Date:"+batchenddate)
console.log("Batch Time:"+batchtime)
console.log("Batch Active:"+batchactive)
}
batchdetails("playwright",5,30,"10:00AM to 11:00AM",true)



function groundfloorinstructions(gfloorinstructions:string,gfloorcleaningtime:number,gfloorcleaningperiodactive:boolean)
{
 console.log("GroundFloor :"+gfloorinstructions)
console.log("GroundFloorCleaning Time :"+gfloorcleaningtime)
console.log("GroundFloorCleaning Period Active:"+gfloorcleaningperiodactive)
}
groundfloorinstructions("hi all groungfloorWet now,comeslowly when commingdown",1,true)

