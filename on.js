class Hello{

  constructor(fname,lname){
    this.fname = fname
    this.lname = lname
  }
  speak(){
    console.log("Hi i am Hello!")
  }
  fullDetails(){
    console.log(this.fname+' '+this.lname)
  }
  greet(){
    console.log("hellos!")
  }
  set setFname(text){
    this.fname = text
  }
  set setLname(text){
    this.lname = text
  }
  
}

class World extends Hello{
  
  dislays(){
    console.log("Worlds!")
  }
  speak(){
    super.speak()
    console.log("I am World!!")
  }
}

const a = new World()
a.dislays()
a.greet()
a.setFname='Sasi'
a.setLname='Kiran'
a.fullDetails()
a.speak()
