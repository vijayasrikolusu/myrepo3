
class Employee {
empID:number
empName:string
empEmail:string
empDesig:string
empGender:string
empAddress:string
empPhone:string
empStatus:boolean
static company:string="Infosys"
trainingInstitute:string

constructor (empID:number,empName:string,empEmail:string,empDesig:string,empGender:string,empAddress:string,empPhone:string,empStatus:boolean,trainingInstitute:string )
{
    this.empID=empID;
    this.empName=empName;
    this.empEmail=empEmail;
    this.empDesig=empDesig;
    this.empGender=empGender;
    this.empAddress=empAddress;
    this.empPhone=empPhone;
    this.empStatus=empStatus;
    this.trainingInstitute=trainingInstitute;
}

displayDetails() 
{ 
console.log( this.empID);
console.log(this.empName);
console.log(this.empEmail);
console.log( this.empDesig);
console.log( this.empGender);
console.log( this.empAddress);
console.log( this.empPhone);
console.log(this.empStatus);
console.log( this.trainingInstitute);
}
}
let emp1:Employee=new Employee(1,"Ajay","ajay@gmail.com","IT","male","Hyderabad","998775678", true,"NextIT")
emp1.displayDetails()
let emp2:Employee=new Employee(2, "Scott","scott@gmail.com", "Software","male","Hyderabad","933545478", true,"NextIT")
emp2.displayDetails()


