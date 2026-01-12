let student={
    stuName :"shobha",
    stuDOB:"23-09-2023",
    stuEmail:"shobha@gmail.com",
    stuNumber:987654321,
    stuEducation:
    {
        ssc:8.8,
        inter:9.1,
        eng:6.2,
        masters:{
            ratio:3.4,
            interviews:7
        }
    }
}
console.log(student.stuEmail);
console.log(student.stuEducation.eng);
console.log(student.stuEducation.masters.interviews);
//-------------------------------------------------------------------------------------------------------------------
let employee =
{
  empName :"raju",
  empDOB:"15-12-2001",
  empId:"tcs1234",
  empSalary:230000,
  empSkills:["java","web","sql"],
  empAddress:
  {
    Street:"NTR colony",
    Area:"West",
    city:"Eluru",
    State:"AP",
    pincode:534001

  },
  empPunchTime:function()
  {
    console.log("09:23:20 AM");
  }
}
console.log(employee.empSkills[2]);
console.log(employee.empPunchTime());
for(let i=0;i<=employee.length;i++)
{
    console.log(employee[i].empName);

}
for(let i=0;i<employee.length;i++)
{
    console.log(i.empSkills);
}
//----------------------------------------------------------------------------------------------------------------------