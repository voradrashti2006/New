
import { Box, Grid, Typography } from "@mui/material";
import EastIcon from '@mui/icons-material/East';
import StarIcon from "@mui/icons-material/Star";
import Avatar from '@mui/material/Avatar';
import Fourimg from '../img/Fourimg.png';
import React, { Component } from "react";
import Slider from "react-slick";
import ucam from '../img/ucam.png'
import marjon from '../img/marjon.png'
import woolf from '../img/woolf.png'
import unimarconi from '../img/unimarconi.png'
import cache from '../img/cache.png'
import sqa from '../img/sqa.png'
import acacia from '../img/acacia.png'
var settings = {
  dots: true,
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  pauseOnHover: true
};

const Media = () => {
  return (
    <>


      <Box className="rewards-section">

        {/* TITLE */}
        <Typography variant="h4" className="title">
          Schedule of rewards
        </Typography>

        <Grid container spacing={4} className="rewards-wrapper">

          {/* LEFT LOGOS */}
          <Grid item xs={12} md={4}>
            <Box className="logo-column">

              <Box className="logo-wrapper">

                <Box className="logo-card-active"><img src={ucam} alt="" /></Box>
                <Box className="logo-card"><img src={marjon} alt="" className="marjon" /></Box>
                <Box className="logo-card"><img src={woolf} alt="" className="woolf" /></Box>
                <Box className="logo-card"><img src={unimarconi} alt="" className="unimarconi" /></Box>
                <Box className="logo-card"><img src={cache} alt=""className="cache" /></Box>
                <Box className="logo-card"><img src={sqa} alt="" className="sqa"/></Box>
                <Box className="logo-card"><img src={acacia} alt="" className="acacia" /></Box>

              </Box>

            </Box>
          </Grid>

          {/* RIGHT TABLE */}
          <Grid item xs={12} md={8}>
            <Box className="table-box">

              {/* HEADER */}
              <Box className="table-head">
                <Typography>Programs</Typography>
                <Typography>Course Fee</Typography>
                <Typography>Referral amount</Typography>
              </Box>

              {/* ROWS */}
              <Box className="table-row">
                <Typography>MBA</Typography>
                <Typography>AED 32,000</Typography>
                <Typography>AED 1,000</Typography>
              </Box>

              <Box className="table-row">
                <Typography>Doctorate in Management</Typography>
                <Typography>AED 66,060</Typography>
                <Typography>AED 1,500</Typography>
              </Box>

              <Box className="table-row">
                <Typography>Doctorate in Management</Typography>
                <Typography>AED 66,060</Typography>
                <Typography>AED 1,500</Typography>
              </Box>

              <Box className="table-row">
                <Typography>Doctorate in Education</Typography>
                <Typography>AED 66,100</Typography>
                <Typography>AED 1,250</Typography>
              </Box>

              <Box className="table-row">
                <Typography>PGDE</Typography>
                <Typography>AED 16,000</Typography>
                <Typography>AED 500</Typography>
              </Box>

              <Box className="table-row">
                <Typography>PGCE</Typography>
                <Typography>AED 14,000</Typography>
                <Typography>AED 500</Typography>
              </Box>

            </Box>
          </Grid>

        </Grid>
      </Box>







      <Typography className="terms-title">
        Terms and Conditions
      </Typography>

      <Box className="terms-container">

        {/* LEFT SIDE */}
        <Box className="terms-column">

          <Box className="terms-box">
            <EastIcon className="icon" />
            <Typography>
              There is no limit to the number of students you can refer!
            </Typography>
          </Box>

          <Box className="terms-box">
            <EastIcon className="icon" />
            <Typography>
              No payouts are issued if the referred student withdraws after registration.
            </Typography>
          </Box>

          <Box className="terms-box">
            <EastIcon className="icon" />
            <Typography>
              The referral reward amount varies depending on the specific course.
            </Typography>
          </Box>

          <Box className="terms-box">
            <EastIcon className="icon" />
            <Typography>
              Students must fill out the form via the unique link provided by the ambassador.
            </Typography>
          </Box>

        </Box>

        {/* RIGHT SIDE */}
        <Box className="terms-column">

          <Box className="terms-box">
            <EastIcon className="icon" />
            <Typography>
              You'll earn a referral reward when your referred student enrols, pays 30% of the total fee, and completes the initial payment.
            </Typography>
          </Box>

          <Box className="terms-box">
            <EastIcon className="icon" />
            <Typography>
              Referral rewards are credited within 30 days after the referral student pays the minimum threshold.
            </Typography>
          </Box>

          <Box className="terms-box">
            <EastIcon className="icon" />
            <Typography>
              The reference won't be accepted if the prospective student details are already in our lead (inquiry) database from 1 January 2024.
            </Typography>
          </Box>

        </Box>

      </Box>





    </>
  );
}

export default Media;