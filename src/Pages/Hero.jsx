import React from "react";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SchoolIcon from '@mui/icons-material/School';
import Firstimg from '../img/Firstimg.png';

const Hero = () => {
  return (
    <Box className="hero">
      <Box className="container hero-wrapper">

        {/* Left Content */}
        <Box className="hero-left">

          <Typography className="badge">
            Champion World-Class Education
          </Typography>

          <Typography variant="h3" className="hero-title">
            Become an Exeed <br /> Ambassador
          </Typography>

          <Typography className="hero-desc">
            At Exeed College, we believe in the transformative power of<br />
            knowledge and its accessibility to all.
            <br />
            <br />
            <Box className="line"></Box>
            <br />
            Our mission is to provide affordable, accessible, and flexible higher<br />
            education to learners worldwide, regardless of their background or<br />
            profession. To help achieve this goal, we have launched the Exeed<br />
            Ambassador Program.
          </Typography>

          <button className="custom-btn">
            <span className="btn-text">Get Started<span className="btn-icon"><ArrowForwardIcon /></span></span>
          </button>
        </Box>

        {/* Right Image Section */}
        <Box className="hero-right">

          <img src={Firstimg} alt="students" />

          {/* Top Labels */}
          <Box className="top-labels">
            <Typography className="small-label">
              THE PROGRAM IS OPEN TO ALL
            </Typography>
            <Typography className="small-label">
              REFERRAL OPPORTUNITY
            </Typography>
          </Box>

          {/* Offer Card */}
          <Box className="offer-card">

            <Box className="offer-left">
              <Typography className="offer-title">
                40% OFF
              </Typography>
              <Typography className="offer-sub">
                Offer unlocked!
              </Typography>

              <Box className="avatars">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" />
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="" />
                <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="" />
                <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="" />
              </Box>
            </Box>

            <Box className="offer-right">
              <Box className="icon-circle"><SchoolIcon /></Box>
              <Typography className="congrats">
                Congratulations
              </Typography>
              <Typography className="ambassador">
                You are an ambassador
              </Typography>
            </Box>

          </Box>

        </Box>

      </Box>
    </Box>
  );
};

export default Hero;