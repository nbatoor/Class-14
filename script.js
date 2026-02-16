class student
{
constructor(name,year)
 {
this.name=name
this.year=year
 }   
age()
{
let date=new Date();
return date.getFullYear()-this.year
}
}

var fiobbj=new student("Noyan",2016)
document.write("student name= ",fiobbj.name+"<br>")
document.write("student age is = ",fiobbj.age()+"<br>")

var seobj=new student("Alexander",2013)
document.write("student name= ",seobj.name+"<br>")
document.write("student age is = ",seobj.age()+"<br>")

class employee extends student
  {

  }
  var fiobbj=new employee("Noyan",2016)
document.write("employee name= ",fiobbj.name+"<br>")
document.write("employee age is = ",fiobbj.age()+"<br>")
