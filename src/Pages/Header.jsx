import React from "react";
import { AppBar, Toolbar, Box, Button } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Logo from '../img/Logo.png';
const Header = () => {
  return (
    <>
      <Box className='header'>
        <Box className="toolbar">
          <Box className="logo">
            <img
              src={Logo}
              alt="logo"
            />
          </Box>
          <ul>
            <li> <a href="#">Courses <KeyboardArrowDownIcon className="arrow" /></a></li>
            <li> <a href="#">About Us <KeyboardArrowDownIcon className="arrow" /></a></li>
            <li> <a href="#">Media Center <KeyboardArrowDownIcon className="arrow" /></a></li>
            <li> <a href="#">Career Support</a></li>
            <li> <a href="#">Student Life <KeyboardArrowDownIcon className="arrow" /></a></li>
          </ul>
          <Box className="contact-btn">
            <button> Contact US</button>
          </Box>
        </Box>
      </Box>

    </>
  );
}

export default Header;