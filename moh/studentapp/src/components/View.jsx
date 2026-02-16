import { Button, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const View = () => {
    const navigate=useNavigate()  
    var[user,setUser]=useState([])

  axios.get("http://localhost:3004/view").then((res)=>{
    console.log(res.data)
    setUser(res.data)
  })

  const Handledelete=(id)=>{
    console.log(id)
    axios.delete('http://localhost:3004/remove/'+id).then((res)=>{
        alert(res.data)
    })}
    const Handleupdate=(val)=>{
      console.log('data',val)
      navigate('/add',{state:{val}})
     
    }
  return (
    <div>
        <center>
        <h1>View Student</h1><br></br>

        <TableContainer>
            <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Age</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Mark</TableCell> 
                  
                </TableRow>
            </TableHead>
            <TableBody>
              {user.map((val)=> {
            return(
                <TableRow>
                    <TableCell>{val.Name}</TableCell>
                    <TableCell>{val.Age}</TableCell>
                    <TableCell>{val.Department}</TableCell>
                    <TableCell>{val.Mark}</TableCell>
                   <Button variant='contained' onClick={()=>{Handledelete(val._id)}}>Delete</Button>
                  <Button variant='contained' onClick={()=> {Handleupdate(val)}}>Update</Button>
                </TableRow>
            )
            
        })}
            </TableBody>
        </TableContainer>
        </center>
    </div>
  )
}

export default View