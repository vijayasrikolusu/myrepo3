
// Print primenumbers between 1 to 50

for( let i:number =2; i<=50; i++)
{
let flag:boolean=true
for (let j:number=2 ; j<i ; j++){
    if (i%j==0){
        flag=false
    }
}
if(flag){
    console.log(""+i+" is a prime number")
}
else {
    console.log(""+i+" is not a prime number")

}
}