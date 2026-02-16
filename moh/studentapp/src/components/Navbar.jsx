import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div>Navbar

        <AppBar>
            <Toolbar>

                <Link to='/add'>
                <Button color="inherit">Add </Button>
                </Link>    

                <Link to ='/view'>
                <Button color="inherit">View </Button>
                </Link>
            </Toolbar>
        </AppBar>
    </div>
  )
}

export default Navbar