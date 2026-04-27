import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import Fotterimg from '../img/Fotterimg.png';
import fotterleft from '../img/fotterleft.png';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import CallIcon from '@mui/icons-material/Call';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from "@mui/icons-material/X";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import TwitterIcon from '@mui/icons-material/Twitter';
function Fotter() {
    return (
        <>


            <Box className="footer">
                <Box className="top-sec">
                    <img src={Fotterimg} alt="" />
                    <Box className="footer-links">
                        <p>Coureses</p>
                        <span>|</span>
                        <p>About Us</p>
                        <span>|</span>
                        <p>Media Center</p>
                        <span>|</span>
                        <p>Career Support</p>
                        <span>|</span>
                        <p>Student Life</p>
                        <span>|</span>
                        <p>Contact Us</p>
                        <span>|</span>
                        <p>Policies</p>
                        <span>|</span>
                        <p>Chat with a Student</p>
                    </Box>
                </Box>

                <Box sx={{ flexGrow: 1 }}>
                    <Grid container spacing={2}>
                        <Grid size={8}>
                            <Box className="fotter-box">
                                <Typography className="footer-title">UCAM MBA Courses</Typography>
                                <Typography className="footer-text">
                                    Public Relations and Advertising <span>|</span> Energy & Sustainability <span>|</span>
                                    Health and Safety Leadership  <span>|</span> Agile Supply Chain Management  <span>|</span>
                                    Marketing Management  <span>|</span> Accounting and Finance <span>|</span> Global Sports Management
                                    <span>|</span>Artificial Intelligence and Blockchain <span>|</span> Global Healthcare Management
                                    <span>|</span> Global Banking and Finance  <span>|</span> Operations and Project Management
                                    <span>|</span> General Management<span>|</span>Business Analytics  <span>|</span>
                                    International Business and Relations  <span>|</span> Human Resource Management
                                </Typography>
                                <Box className="fotter-line"></Box>
                                <Box className="three-text">
                                    <Box className="box-text">
                                        <Typography className="footer-title">UCAM Doctorate Course</Typography>
                                        <Typography className="footer-text">Doctorate in Management</Typography>
                                    </Box>
                                    <Box className="box-text">
                                        <Typography className="footer-title">UCAM Doctorate Course</Typography>
                                        <Typography className="footer-text">Doctorate in Management</Typography>
                                    </Box>
                                    <Box className="box-text">
                                        <Typography className="footer-title">UCAM Doctorate Course</Typography>
                                        <Typography className="footer-text">Doctorate in Management</Typography>
                                    </Box>
                                </Box>
                                <Box className="fotter-line"></Box>
                                <Typography className="footer-title">WOOLF MBA Courses</Typography>
                                <Typography className="footer-text">
                                    MBA in General Management <span>|</span> MBA in Executive Leadership <span>|</span> MBA in Data Analytics
                                    <span>|</span> MBA in Marketing <span>|</span> MBA in Finance <span>|</span> MBA in International Business
                                    <span>|</span> MBA in Occupational Health & Safety
                                </Typography>
                                <Box className="fotter-line"></Box>
                                <Typography className="footer-title">WOOLF Doctorate Course</Typography>
                                <Typography className="footer-text">
                                    Doctor of Business Administration<span>|</span> PhD in Humanities and Social Sciences
                                </Typography>
                                <Box className="fotter-line"></Box>
                                <Typography className="footer-title">UCAM PG Courses</Typography>
                                <Typography className="footer-text">
                                    Postgraduate Diploma in Education<span>|</span>Postgraduate Certificate in Education
                                </Typography>
                                <Box className="fotter-line"></Box>
                                <Box className="three-text">
                                    <Box className="box-text">
                                        <Typography className="footer-title">NCFE CACHE Teacher Education Courses</Typography>
                                        <Typography className="footer-text">
                                            NCFE CACHE LEVEL 5<span>|</span>NCFE CACHE LEVEL 3<span>|</span>NCFE CACHE LEVEL 2
                                        </Typography>
                                    </Box>
                                    <Box className="box-text">
                                        <Typography className="footer-title">SQA Teacher Education Course</Typography>
                                        <Typography className="footer-text">Professional Global Diploma in Education</Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={4}>
                            <Box className="footer-card1">
                                <img src={fotterleft} alt="" />
                                <p>Exeed College is an online program management provider. We partner with
                                    universities to offer their degree programs and provide support services,
                                    including learning management system (LMS) administration, course delivery,
                                    marketing, promotion, student support, pastoral and non-pastoral support.
                                    Exeed College does not confer degrees; degrees are awarded solely by the
                                    partner universities.</p>
                            </Box>
                            <Box className="footer-card">
                                <Typography className="footer-title">Contact Details</Typography>
                                <LocationOnIcon className="cont-icon"></LocationOnIcon>
                                <span>Address</span>
                                <p className="footer-last">Suite 704, City Gate Tower, Al Ittihad Road, Al Taawun, Sharjah, UAE</p>
                                <EmailIcon className="cont-icon"></EmailIcon>
                                <span className="footer-title-con">Email</span>
                                <p className="footer-last">info@exeedcollege.com</p>
                                <CallIcon className="cont-icon"></CallIcon>
                                <span className="footer-title-con">Toll-free:</span>
                                <p className="footer-last">800 EXEED (39333)</p>
   <Box className="fotter-line"></Box>
   <Typography className="footer-title">Social Media</Typography>
   <FacebookIcon></FacebookIcon>
   <XIcon></XIcon>
   <LinkedInIcon></LinkedInIcon>
   <InstagramIcon></InstagramIcon>
   <YouTubeIcon></YouTubeIcon>
   <TwitterIcon></TwitterIcon>

                            </Box>

            
                        </Grid>
                    </Grid>
                </Box>
                <Box className="fotter-last">
                    <p className="last-text">© 2025 Exeed College. All Rights Reserved.</p>
                    <p className="last-text">Privacy Policy  | Terms & Conditions</p>
                </Box>
            </Box>













            {/* <Box className="footer">
                <Grid container spacing={3}>



                   
                        <Box className="footer-card">
                            <Typography className="footer-title">Contact Details</Typography>
                            <Typography className="footer-text">
                                Suite 704, City Gate Tower, UAE
                            </Typography>
                            <Typography className="footer-text">
                                info@exeedcollege.com
                            </Typography>
                            <Typography className="footer-text">
                                800 EXEED
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>

            </Box> */}
        </>
    );
}

export default Fotter;