
import { Box, Grid, Typography } from "@mui/material";
import EastIcon from '@mui/icons-material/East';
import StarIcon from "@mui/icons-material/Star";
import Avatar from '@mui/material/Avatar';
import Fourimg from '../img/Fourimg.png';
import React, { Component } from "react";
import Slider from "react-slick";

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

        <Typography variant="h4" className="title">
          Schedule of rewards
        </Typography>

        <Grid container spacing={4} className="rewards-wrapper">

          {/* LEFT LOGO COLUMN */}

          <Grid md={4}>
            <Box className="logo-column">

              <Box className="logo-card">
                <img src="/images/ucam.png" alt="ucam" />
              </Box>

              <Box className="logo-card">
                <img src="/images/plymouth.png" alt="plymouth" />
              </Box>

              <Box className="logo-card">
                <img src="/images/woolf.png" alt="woolf" />
              </Box>

              <Box className="logo-card">
                <img src="/images/unimarconi.png" alt="unimarconi" />
              </Box>

              <Box className="logo-card">
                <img src="/images/ncfe.png" alt="ncfe" />
              </Box>

              <Box className="logo-card">
                <img src="/images/sqa.png" alt="sqa" />
              </Box>

              <Box className="logo-card">
                <img src="/images/au.png" alt="au" />
              </Box>

            </Box>
          </Grid>


          {/* RIGHT TABLE */}

          <Grid md={8}>
            <Box className="table-box">

              <Box className="table-head">
                <Typography>Programs</Typography>
                <Typography>Course Fee</Typography>
                <Typography>Referral amount</Typography>
              </Box>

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
      <Typography variant="h4" className="Termstitle">
        Terms and Conditions
      </Typography>
      <Box className="Terms">
        <Box className="leftside">
          <Box className="question">
            <p><EastIcon classname="EastIcon" />There is no limit to the number of students you can refer!</p>
          </Box>
          <Box className="question">
            <p><EastIcon classname="EastIcon" />No payouts are issued if the referred student withdraws after registration.</p>
          </Box>
          <Box className="question">
            <p><EastIcon classname="EastIcon" />The referral reward amount varies depending on the specific course.</p>
          </Box>
          <Box className="question">
            <p><EastIcon classname="EastIcon" />Students must fill out the form via the unique link provided by the<br /> ambassador.</p>
          </Box>
        </Box>
        <Box className="leftside">
          <Box className="question">
            <EastIcon classname="EastIcon" /><p>You'll earn a referral reward when your referred student enrols, pays 30%<br /> of the total fee, and completes the initial payment.</p>
          </Box>
          <Box className="question">
            <p><EastIcon classname="EastIcon" />Referral rewards are credited within 30 days after the referral student<br /> pays the minimum threshold.</p>
          </Box>
          <Box className="question">
            <p><EastIcon classname="EastIcon" />The reference won't be accepted if the prospective student details are<br /> already in our lead (inquiry) database from 1 January 2024.</p>
          </Box>
        </Box>
      </Box>


      <Box className="ambassadors">
        <Box className="image-sec">
          <img src={Fourimg} alt="" />

        </Box>
        <Box className="card-sec">

          <Typography variant="h4">
            Top Ambassadors
          </Typography>

          <Box className="card-line">
            <Box className="ambassador-card">
              <Box className="card-header">
                <Box className="profile">
                  <Avatar
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    className="profile-img"
                  />

                  <Box>
                    <Typography className="name">
                      Sumaira Mahmood
                    </Typography>

                    <Typography className="role">
                      Our Ambassador
                    </Typography>
                  </Box>
                </Box>

                <Box className="stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

              </Box>
              <Typography className="card-text">
                The Exeed Ambassador Program empowers students to lead, connect,
                and represent Exeed College, offering unique opportunities for
                growth and community impact.
              </Typography>
            </Box>

            <Box className="ambassador-card">
              <Box className="card-header">
                <Box className="profile">
                  <Avatar
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    className="profile-img"
                  />

                  <Box>
                    <Typography className="name">
                      Sumaira Mahmood
                    </Typography>

                    <Typography className="role">
                      Our Ambassador
                    </Typography>
                  </Box>
                </Box>

                <Box className="stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

              </Box>
              <Typography className="card-text">
                The Exeed Ambassador Program empowers students to lead, connect,
                and represent Exeed College, offering unique opportunities for
                growth and community impact.
              </Typography>
            </Box>

            <Box className="ambassador-card">
              <Box className="card-header">
                <Box className="profile">
                  <Avatar
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    className="profile-img"
                  />

                  <Box>
                    <Typography className="name">
                      Sumaira Mahmood
                    </Typography>

                    <Typography className="role">
                      Our Ambassador
                    </Typography>
                  </Box>
                </Box>

                <Box className="stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

              </Box>
              <Typography className="card-text">
                The Exeed Ambassador Program empowers students to lead, connect,
                and represent Exeed College, offering unique opportunities for
                growth and community impact.
              </Typography>
            </Box>
          </Box>






          <Box className="card-line">
            <Box className="ambassador-card">
              <Box className="card-header">
                <Box className="profile">
                  <Avatar
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    className="profile-img"
                  />

                  <Box>
                    <Typography className="name">
                      Sumaira Mahmood
                    </Typography>

                    <Typography className="role">
                      Our Ambassador
                    </Typography>
                  </Box>
                </Box>

                <Box className="stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

              </Box>
              <Typography className="card-text">
                The Exeed Ambassador Program empowers students to lead, connect,
                and represent Exeed College, offering unique opportunities for
                growth and community impact.
              </Typography>
            </Box>

            <Box className="ambassador-card">
              <Box className="card-header">
                <Box className="profile">
                  <Avatar
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    className="profile-img"
                  />

                  <Box>
                    <Typography className="name">
                      Sumaira Mahmood
                    </Typography>

                    <Typography className="role">
                      Our Ambassador
                    </Typography>
                  </Box>
                </Box>

                <Box className="stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

              </Box>
              <Typography className="card-text">
                The Exeed Ambassador Program empowers students to lead, connect,
                and represent Exeed College, offering unique opportunities for
                growth and community impact.
              </Typography>
            </Box>

            <Box className="ambassador-card">
              <Box className="card-header">
                <Box className="profile">
                  <Avatar
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    className="profile-img"
                  />

                  <Box>
                    <Typography className="name">
                      Sumaira Mahmood
                    </Typography>

                    <Typography className="role">
                      Our Ambassador
                    </Typography>
                  </Box>
                </Box>

                <Box className="stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

              </Box>
              <Typography className="card-text">
                The Exeed Ambassador Program empowers students to lead, connect,
                and represent Exeed College, offering unique opportunities for
                growth and community impact.
              </Typography>
            </Box>

            <Box className="ambassador-card">
              <Box className="card-header">
                <Box className="profile">
                  <Avatar
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    className="profile-img"
                  />

                  <Box>
                    <Typography className="name">
                      Sumaira Mahmood
                    </Typography>

                    <Typography className="role">
                      Our Ambassador
                    </Typography>
                  </Box>
                </Box>

                <Box className="stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

              </Box>
              <Typography className="card-text">
                The Exeed Ambassador Program empowers students to lead, connect,
                and represent Exeed College, offering unique opportunities for
                growth and community impact.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
















      <div className="slider-container">
        <Slider {...settings}>
          <div>
            
          </div>
          <div>
            
          </div>
          <div>
            
          </div>
          <div>
            
          </div>
          <div>
            
          </div>
        </Slider>
      </div>



    </>
  );
}

export default Media;