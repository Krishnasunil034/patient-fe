import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import { CgDetailsMore } from "react-icons/cg";


const Header = () => {
  return (
     <Box sx={{  flexGrow: 1  }}>
      <AppBar position="static"
       sx={{ 
    backgroundColor: "#2E8B57", color: "#fff"
  }}
>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ backgroundColor: "#4CAF50"  }}
          >
           <CgDetailsMore />
          </IconButton>

          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
         Patient Details
          </Typography>

          <Box>
         
            <Tooltip
              title="A Patient Management System (PMS) is a healthcare software solution designed to streamline and organize all aspects of patient care and hospital administration. It acts as a centralized platform where doctors, nurses, administrative staff, and patients can interact with medical data and workflows efficiently
"
            >
              <Button className="text-light btn btn-secondary" color="white">
                About
              </Button>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header