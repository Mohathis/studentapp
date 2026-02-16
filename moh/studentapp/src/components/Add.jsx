import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Add = () => {
  var Navigate=useNavigate()  
  var location=useLocation()
  console.log(location.state)
    var [student,setStudent]=useState({
        Name:"",
        Age:"",
        Department:"",
        Mark:""
    })
      const HandleSubmit=()=>{  
    console.log()
    if(location.state!==null){
      axios.put('http://localhost:3004/update/'+location.state.val._id,student)
      .then((res)=>{
        alert(res.data)
        Navigate('/view') 
    
      })}
      else{
        axios.post('http://localhost:3004/add',student)
        .then((res)=>{
          alert(res.data)
          Navigate('/view')
        })
      }
    } 

    const HandleInput=(e)=>{
      setStudent({...student,[e.target.name]:e.target.value})
      console.log(student)
      
    }
    if(location.state!==null){
      useEffect(()=>{
        setStudent({...student,
          Name:location.state.val.Name,
          Age:location.state.val.Age,
          Department:location.state.val.Department,
          Mark:location.state.val.Mark
        })  
        
      },[])

    }

    
  return (
    <div>
        <h1>Add Student</h1><br></br>
    <TextField name="Name" label="Name" variant="outlined" value={student.Name} onChange={HandleInput}/><br></br><br></br>  
    <TextField name="Age" label="Age" variant="outlined" value={student.Age} onChange={HandleInput}/><br></br><br></br>  
    <TextField name="Department" label="Department" variant="outlined" value={student.Department} onChange={HandleInput}/><br></br><br></br>  
    <TextField name="Mark" label="Mark" variant="outlined" value={student.Mark} onChange={HandleInput} /><br></br>  <br></br>  

    <Button variant='contained' onClick={()=>{HandleSubmit()}}>Submit</Button>  
    </div>
  )
}

export default Add