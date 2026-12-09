import {useEffect,useState} from 'react'
import StudentCard from '../components/StudentCard'
import {Button} from "@/components/ui/button"
import StudentDetails from '@/components/StudentDetails'
import StudentForm from '@/components/StudentForm'
import socket from "../services/socket";
 function DashBoard(){
/*
    const[students,setStudents]=useState([]);
    useEffect(()=>{
        document.title=`Student count: ${students.length}`
    },[students])
    const addStudent=(student)=>{
        setStudents([...students,student])
    }
*/
    useEffect(()=>{
        
        //Connect to backend
        socket.on("connect",()=>{
            console.log("connected to socket",socket.id);
        });

        //Check connection error
        socket.on("connect_error",(err)=>{
            console.log("Connection Error:",err.message);
        });

        //cleanup when component closes
        return ()=>{
            socket.off("connect");
            socket.off("connect_error");
        };
    },[]);

    return(
        <div>
            <h1>Student Dashboard</h1>
            <p>Welcome to Student Managemnt System!</p>
            <p>Check the browser console for Socket.IO  </p>
            
        </div>
    )
    return(
        //<div className='flex-1 bg-gray-100 p-6'>
          //  <h2 className='mb-5 text-2xl font-bold'> Dashboard</h2>
           //<div className='grid grid-cols-3 shadow'> 
          //  <StudentCard name="nandhu" roll="123" />
          //  <StudentCard name=" nithya" roll="234" />
            // <StudentCard name="kavitha" roll="678"/>

          // </div>
        //  <Button>Add Student</Button>

        //</div>
        <>
            <h1>Dashboard</h1>
            <p>Student Count:{students.length}</p>
            <StudentForm addOn={addStudent}/>
            <>
                {students.map((s,index)=>(
                <StudentDetails key={index}{...s}/>
                )
            
                )}
            </>
        </>
    
    )
 }
 export default DashBoard