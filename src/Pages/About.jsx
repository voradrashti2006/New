import React from "react";
import { Box, Typography, Container } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Secondimg from '../img/Secondimg.png';
import SchoolIcon from "@mui/icons-material/School";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import GroupsIcon from "@mui/icons-material/Groups";
import Threeimg from '../img/Threeimg.png';
import Boxfirst from '../img/Boxfirst.png';
import Boxsecond from '../img/Boxsecond.png';
import Boxthree from '../img/Boxthree.png';

const About = () => {
  return (
    <>
      <Box className="about-section">
        <Container>
          <Box className="about-wrapper">

            {/* Left Content */}
            <Box className="about-left">

              <Typography className="small-tag">
                OPEN TO ALL
              </Typography>

              <Typography variant="h4" className="about-title">
                Join a Network of <br /> Changemakers
              </Typography>

              <Typography className="about-desc">
                The Exeed Ambassador program is a referral opportunity that empowers<br />
                passionate education advocates to champion accessible learning for all.
                It<br /> allows you to help others chart a brighter future, build your network,
                and<br /> receive financial benefits and other incentives.
              </Typography>

              <Box className="about-points">
                <Box className="point">
                  <CheckCircleIcon className="check-icon" />
                  <Typography className="itext">
                    You can share information about Exeed’s programs with your
                    network<br />—friends, colleagues, or anyone seeking career advancement
                    and<br /> get rewarded.
                  </Typography>
                </Box>

                <Box className="point">
                  <CheckCircleIcon className="check-icon" />
                  <Typography className="itext">
                    The program is open to all. We welcome working professionals,<br />
                    freelancers, entrepreneurs, and anyone who shares our passion
                    for<br /> education.
                  </Typography>
                </Box>

                <Box className="point">
                  <CheckCircleIcon className="check-icon" />
                  <Typography className="itext">
                    You can simply sign up for free with our easy online application form.
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Right Image */}
            <Box className="about-right">
              <img
                src={Secondimg}
                alt="about"
                className="about-image"
              />

              {/* Floating Card */}
              <Box className="floating-card">
                <PeopleOutlineIcon className="card-icon" />
                <Typography className="card-text">
                  Build your<br />network, and<br />
                  receive financial<br /> benefits
                </Typography>
              </Box>
              <MoreVertIcon className="dot-icon" />
            </Box>
          </Box>
        </Container>
      </Box>

      <Box className="card-sec">
        <Typography variant="h4" className="title">
          Make a Difference
        </Typography>
        <Typography className="desc">
          As an Exeed Ambassador, you'll
        </Typography>



        <Box className="all-card">
          <Box className="about-card">
            <Box className="icon-wrapper">
              <SchoolIcon className="box-icon" />
            </Box>
            <Typography className="box-title">
              Promote Educational Excellence
            </Typography>

            <Typography className="box-text">
              Advocate for the importance of quality education and the diverse
              learning opportunities at Exeed College.
            </Typography>
          </Box>


          <Box className="about-card">
            <Box className="icon-wrapper">
              <AccountBalanceIcon className="box-icon" />
            </Box>
            <Typography className="box-title">
              Inspire and Influence
            </Typography>
            <Typography className="box-text">
              Use your network to motivate others to pursue their educational goals, fostering a culture of continuous learning.
            </Typography>
          </Box>


          <Box className="about-card">
            <Box className="icon-wrapper">
              <GroupsIcon className="box-icon" />
            </Box>
            <Typography className="box-title">
              Connect with a Global Community
            </Typography>
            <Typography className="box-text">
              Build relationships with like-minded individuals who share your passion for education.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box className="girls-text">
        <Typography variant="h4" className="title">
          Exclusive Benefits Await You
        </Typography>
        <Typography className="desc">
          Referral Rewards
        </Typography>
      </Box>

      <Box className="girls">
        <Box className="col-box">
          <Box className="reward-card">
            <Typography className="reward-title">
              Financial Rewards
            </Typography>

            <Typography className="reward-text">
              You will receive <span className="highlight">financial rewards</span>
              &nbsp;for each<br /> <span className="highlight">program referral</span> you make.
              The rewards<br /> schedule for each program is listed below.
            </Typography>
          </Box>


          <Box className="reward-card">
            <Typography className="reward-title">
              Annual Convocation Ceremony
            </Typography>

            <Typography className="reward-text">
              Be one of the top 5 ambassadors and receive<br />an exclusive invitation to our&nbsp;
              <span className="highlight">annual Convocation Ceremony</span>
              &nbsp;and special awards.
            </Typography>
          </Box>



          <Box className="reward-card">
            <Typography className="reward-title">
              40% Discount
            </Typography>

            <Typography className="reward-text">
              Enjoy a generous <span className="highlight">40% discount </span>
              &nbsp;on your<br /> <span className="highlight">Exeed College program</span>
              &nbsp;(if you wish to join)<br />when you make&nbsp;<span className="highlight">10 successful referrals! </span>
            </Typography>
          </Box>
        </Box>
        <Box className="col-img">
          <img src={Threeimg} alt="" />
        </Box>
        <Box className="col-box">
          <Box className="reward-card2">
            <Typography className="reward-title">
              Personalised Rewards
            </Typography>

            <Typography className="reward-text">
              After 10 and above successful referrals, you<br /> will get&nbsp;<span className="highlight">personalised rewards.</span>
              &nbsp;To be eligible,<br />the total referral fees should be at least AED
              <br />2,20,000.
            </Typography>
          </Box>


          <Box className="reward-card2">
            <Typography className="reward-title">
              International Trip
            </Typography>

            <Typography className="reward-text">
              Reach&nbsp;<span className="highlight">20 successful referrals</span>&nbsp;and embark<br />
              on an unforgettable&nbsp;<span className="highlight">international trip</span>&nbsp;with<br />
              us.To be eligible, the total referral fees should<br /> be at least AED 440,000.
            </Typography>
          </Box>



          <Box className="reward-card2">
            <Typography className="reward-title">
              iPhone or iPad
            </Typography>

            <Typography className="reward-text">
              Hit <span className="highlight">30 successful referrals</span>
              &nbsp;and claim the<br /> latest <span className="highlight">iPhone or iPad to stay connected<br />and productive.</span>
              &nbsp;The total referral fees<br />should be at least AED 6,60,000 to be eligible.
            </Typography>
          </Box>
        </Box>
      </Box>


      <Box className="support">
        <Typography variant="h4">
          Ongoing Support
        </Typography>
        <Box className="boxsec">
          <Box className="img-box">
            <img src={Boxfirst} alt="" />
            <p>Receive comprehensive training twice a<br />
              month to hone your skills and<br /> knowledge.</p>
          </Box>
          <Box className="img-box">
            <img src={Boxsecond} alt="" />
            <p>Gain in-person support and mentorship<br/>
             from our dedicated Sales and Development<br/> team.</p>
          </Box>
          <Box className="img-box">
            <img src={Boxthree} alt="" />
            <p>Access our advanced lead tracking<br/>
             mechanism and personalised dashboard to<br/>
             monitor your progress. Dashboards will<br/> 
             display enrollment and referral amounts.</p>
          </Box>
        </Box>
      </Box>







    </>
  );
};

export default About;