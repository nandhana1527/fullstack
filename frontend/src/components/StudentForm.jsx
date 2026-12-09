import React from 'react'
import { useForm } from 'react-hook-form'
import studentSchema from '@/lib/studentSchema'
import { zodResolver } from '@hookform/resolvers/zod'
const StudentForm = ({addOn}) => {
    const{
        register,
        handleSubmit,
        reset,
        formState:{errors},

    }=useForm({resolver:zodResolver(studentSchema)})

    const submit=(data)=>{
        addOn(data);
        reset();
    }
  return (
    <div>
        <form onSubmit={handleSubmit(submit)}>
            <input {...register ("name")} placeholder="enter the name" className="border border-gray-300 rounded-md p-2 w-full mb-4"/>
            <p>{errors.name?.message}</p>
            <input {...register ("email")} placeholder="enter the email" className="border border-gray-300 rounded-md p-2 w-full mb-4"/>
            <p>{errors.email?.message}</p>
            <input {...register ("age")} placeholder="enter the age" className="border border-gray-300 rounded-md p-2 w-full mb-4"/>
            <p>{errors.age?.message}</p>
            <select {...register ("course")}>
                <option> CSE</option>
                <option>IT</option>
                <option>CSBS</option>
                <option>ECE</option>

                </select>
            <p>{errors.course?.message}</p>
            <button type="submit">Add Student</button>
        </form>

            
    </div>
  )
}

export default StudentForm