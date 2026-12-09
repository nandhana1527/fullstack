import {z} from "zod";

const clean=(text)=>text.replace(/[<>]/g,"");
const studentSchema=z.object({
    name:z.coerce
    .string()
    .trim()
    .min(4,"must need to be at least 4 characters")
    .max(20,"maximum 20 characters")
    .transform(clean),
    email:z
       .string()
       .trim()
       .toLowerCase()
       .email("Enter valid email"),
    age:z.coerce
      .number({message:"Age must be a number"})
      .int("Age must be a integer")
      .min(16,"Minimum age is must be a 16")
      .max(60,"Maximum age  is 60"),
    course:z.enum(["CSE","IT","CSBS","ECE"],{
         message:"Select a course",
    }),


});
export default studentSchema