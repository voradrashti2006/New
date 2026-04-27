
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";
import { Card, CardContent, Typography, Box, Avatar } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import Fourimg from '../img/Fourimg.png';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import questions from '../img/questions.png';
import Firstpro from '../img/Firstpro.png';
import Secondpro from '../img/Seconpro.png';
import Threepro from '../img/Threepro.png';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Girlsimg from '../img/Girlsimg.png';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
const settings1 = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplaySpeed: 0,
    cssEase: "linear",
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2
            }
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 1
            }
        }
    ]
};
const settings2 = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplaySpeed: 0,
    cssEase: "linear",
    rtl: true,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2
            }
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 1
            }
        }
    ]
};


const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: (theme.vars ?? theme).palette.text.secondary,
    ...theme.applyStyles('dark', {
        backgroundColor: '#1A2027',
    }),
}));

function Ambassadors() {
    return (
        <>
            <div className="amb-section">

                {/* Background Image */}
                <img
                    src={Fourimg}   // 👉 tamari background image
                    alt="bg"
                    className="amb-bg"
                />

                {/* Overlay Content */}
                <div className="amb-overlay">

                    <h2 className="amb-title">Top Ambassadors</h2>
                    <Slider  {...settings1}>

                        {/* Card 1 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Firstpro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Sumaira Mahmood</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        The Exeed Ambassador Program empowers students to lead, connect, and represent Exeed College, offering unique opportunities for growth and community impact.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Card 2 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Secondpro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Nidal Abounajem</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        Being part of the Exeed Ambassador Program has opened doors for personal and professional growth that I never imagined. I’m proud to represent a college that
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>
                        {/* Card 3 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Threepro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Priya Sharma</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        The Exeed Ambassador Program empowers students to lead, connect, and represent Exeed College, offering unique opportunities for growth and community impact.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Card 4 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Firstpro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Sumaira Mahmood</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        The Exeed Ambassador Program empowers students to lead, connect, and represent Exeed College, offering unique opportunities for growth and community impact.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Card 5 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Secondpro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Nidal Abounajem</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        Being part of the Exeed Ambassador Program has opened doors for personal and professional growth that I never imagined. I’m proud to represent a college that
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Card 6 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Threepro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Priya Sharma</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        The Exeed Ambassador Program empowers students to lead, connect, and represent Exeed College, offering unique opportunities for growth and community impact.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>


                    </Slider>



                    <Slider {...settings2}>

                        {/* Card 1 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Threepro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Priya Sharma</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        The Exeed Ambassador Program empowers students to lead, connect, and represent Exeed College, offering unique opportunities for growth and community impact.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>


                        {/* Card 2 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Secondpro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Nidal Abounajem</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        Being part of the Exeed Ambassador Program has opened doors for personal and professional growth that I never imagined. I’m proud to represent a college that
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Card 3 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Firstpro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Sumaira Mahmood</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        The Exeed Ambassador Program empowers students to lead, connect, and represent Exeed College, offering unique opportunities for growth and community impact.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Card 4 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Threepro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Priya Sharma</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        The Exeed Ambassador Program empowers students to lead, connect, and represent Exeed College, offering unique opportunities for growth and community impact.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Card 5 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Secondpro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Nidal Abounajem</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        Being part of the Exeed Ambassador Program has opened doors for personal and professional growth that I never imagined. I’m proud to represent a college that
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Card 6 */}
                        <div>
                            <Card className="amb-card">
                                <CardContent>
                                    <Box className="amb-top">
                                        <Box className="amb-user">
                                            <Avatar src={Threepro} className="amb-avatar" />
                                            <Box>
                                                <Typography className="amb-name">Priya Sharma</Typography>
                                                <Typography className="amb-role">Our Ambassador</Typography>
                                            </Box>
                                        </Box>
                                        <Box className="amb-stars">
                                            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                                        </Box>
                                    </Box>
                                    <Typography className="amb-desc">
                                        The Exeed Ambassador Program empowers students to lead, connect, and represent Exeed College, offering unique opportunities for growth and community impact.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>
                    </Slider>
                </div>
            </div>







            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2} className="que-sec">
                    <Grid size={4}>
                        <Typography className="small-tag">
                            We got you covered
                        </Typography>
                        <Typography variant="h4" className="que-title">
                            Any questions?
                        </Typography>
                        <Typography variant="h6" className="que-small-text">
                            We got you.
                        </Typography>
                        <p className="que-p">Yet bed any for assistance indulgence<br />
                            upleasing. Not thoughts all exercise <br />
                            blessing.
                        </p>
                        <img src={questions} alt="" className="questions" />
                    </Grid>
                    <Grid size={8}>

                        <div>
                            {/* question and answer */}
                            <Accordion defaultExpanded className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel1-content"
                                    id="panel1-header" className="que-box">
                                    <Typography component="span" className="que-text">How do I become an Exeed Ambassador?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 1 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">Is there any cost to become an Exeed Ambassador?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 2 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">How long does it take to become an Exeed Ambassador?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 3 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">Who can I refer to Exeed College?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 4 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">What are the benefits of being an Exeed Ambassador?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 5 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">How long does it take to become an Exeed Ambassador? </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 6 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">How do I refer someone to Exeed College?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 7 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">Are there any limits to the number of students I can refer?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 8 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">Can I refer international students?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 9 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">How much can I earn as an Exeed Ambassador?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 10 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">What is considered a successful referral?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 11 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">When will I receive my referral rewards?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 12 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">Can I redeem my referral rewards for cash?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 13 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">What happens if a referred student withdraws after enrollment?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 14 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">How can I track my referrals?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            {/* 15 question */}
                            <Accordion className="main-box">
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header" className="que-box">
                                    <Typography component="span" className="que-text">What kind of support is available for ambassadors?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography className="ans-box">
                                        To become an ambassador, simply sign up through our online application form. Once approved, you'll receive access to our ambassador portal and resources.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                        </div>
                    </Grid>
                </Grid>
            </Box>

            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2} className="girlsimg">
                    <Grid size={8}>
                        <img src={Girlsimg} alt="" className="image-class" />
                    </Grid>
                    <Grid size={4}>
                        <Box className="blue-box">
                            <span className="girls-span">Become an Exeed Ambassador Today.</span>
                            <Typography variant="h4" className="girls-title">
                                Join the Exeed Ambassador Program
                            </Typography>
                            <p className="girls-p">Help others unlock world-class learning opportunities, connect with a global community, and enjoy premium benefits as you grow.</p>
                            <button className="custom-btn">
                                <span className="btn-text">Get Started<span className="btn-icon"><ArrowForwardIcon /></span></span>
                            </button>
                        </Box>
                    </Grid>
                </Grid>
            </Box>

        </>
    );
}

export default Ambassadors;