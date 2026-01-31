/*

OOPS: 
 
4 pillars of oops:
1. Inheritance
2. Polymorphism
3. Abstraction
4. Encapsulation

1--> class, object, inheritance outline
class ---> Blue print --> car, human 
Oject --> behaviour and values 
Inheritance --> acquire  propreties from the parent 
*/
//super keyword--> abstraction, encapsulation
//class: class is a keyword ---> syntax: class Class Name{}
class Human {

    constructor(fname,lname,email){
        this.fname = fname
        this.lname=lname
        this.email=email
    }

    display(){
        console.log(this.fname+" "+this.lname+" "+this.email)
    }
    //setters and getters
    //setters--> value assign
    //getters --> results-->print-->display #Human { fname: 'hello', lname: 'world', email: 'hello@gmail.com' }
    //setters ---> set key 
    set setName(text){
        this.fname=text
    }
    set setLname(text){
        this.lname=text
    }
    set setEmail(text){
        this.email=text
    }
    //getters --> get--> return
    get showDetails(){
        console.log("First Name "+this.fname+"Last Name: "+this.lname+" "+"Email: "+this.email)
    }
  
}
class A extends Human{
    A(){
        super.showDetails
        console.log("Hello A")
    }
}

const user = new Human('hello','world','hello@gmail.com')
user.setName='MSD' //#Human { fname: 'MSD', lname: 'world', email: 'hello@gmail.com' }
user.setLname='INDIA'
user.setEmail="sasi@gmail.com"
console.log(user.fullDetails)
console.log(user)

const test = new A('One','Two','One@gmail.com')
test.display()
test.A()

//compile--> node filename.js



