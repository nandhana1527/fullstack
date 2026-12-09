import Recat from 'react'
const StudentDetails=({name,email,age,course})=>{
    return(
        <div>
            <h3>{name}</h3>
            <p>{email}</p>
            <p>{age}</p>
            <p>{course}</p>
        </div>
    )
}
export default StudentDetails
