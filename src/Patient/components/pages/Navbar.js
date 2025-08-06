import { get, ref } from 'firebase/database';
import { useEffect, useState } from 'react';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { BsCalendar2Plus } from "react-icons/bs";
import { FaUserAltSlash } from "react-icons/fa";
import { FiUserPlus } from "react-icons/fi";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { LuUserCircle2, LuUserCog } from "react-icons/lu";
import { MdOutlineWorkHistory } from "react-icons/md";
import { VscGitPullRequestGoToChanges } from "react-icons/vsc";
import { LinkContainer } from 'react-router-bootstrap'; // Import LinkContainer
import { Link } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import '../css/Navbar.css';
import { database } from '../Firebase/firebase.config';
import logo from '../image/mianlogo.png';
import Marquee from './Marquee';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [name, setname] = useState('');

  const run = () => {
    const nav = document.querySelector('.nav');
    const searchIcon = document.querySelector('#searchIcon');
    searchIcon.addEventListener('click', () => {
      nav.classList.toggle('openSearch');
    });
  };
  useEffect(() => {
    const fetchData = async () => {
      if (user !== undefined) {
        const userRef = ref(database, `users/${user.userId}`);
        try {
          const snapshot = await get(userRef);
          if (snapshot.exists()) {
            const userData = snapshot.val();

            setname(`${userData.First} ${userData.Last}`);

          } else {
            console.log('User not found.');
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      }
    };

    fetchData(); // Call the async function
  }, []); // Add user as a dependency if needed

  const logoutPage = () => {
    setname('')
    logout()
  }
  return (
    <div>
      <nav
        className="nav navbar navbar-expand-lg bg-body-tertiary mt-0"
        style={{ borderBottom: '2px solid black' }}
      >
        <div className="container-fluid">
          <a className="navbar-brand" to="/" style={{ marginLeft: '0.5vw', marginTop: '0', marginBottom: '0' }}>
            <img src={logo} alt="Logo" width="200" className="d-inline-block align-items-end" />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div>
            <div className="row">
              <div className="row" style={{ textAlign: 'right', marginRight: '5rem', color: 'black' }}>
                <h5 style={{ color: '#781313' }}>
                  +91 7756853249 <span style={{ color: '#135078', fontSize: '3vh', fontWeight: 'bolder' }}>/</span> 9922514719
                </h5>
              </div>
            </div>
            <div className="row" style={{ marginRight: '1vh' }}>
              <div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
                <div className="navbar-nav justify-content-center align-items-center">
                  <Link className="nav-link" to="/">
                    Home
                  </Link>
                  <Link className="nav-link" to="/SDoctor">
                    Doctor
                  </Link>
                  <Link className="nav-link" to="/Renovation">
                    Hospital/Book OPD
                  </Link>
                  {/* <Link className="nav-link" to="/Medical-Career">
                   Medical Career 
                  </Link> */}
                  {/* <Link className="nav-link" to="/Placement">
                    Placement
                  </Link> */}
                  {/* <Link className="nav-link" to="/DoctorArticles">
                    Articles / News
                  </Link> */}

                  {/* <NavDropdown title="  Medical Career " id="basic-nav-dropdown" className="custom-dropdown">
                    <LinkContainer to="/USACourses" className='p-2 m-2'>
                      <NavDropdown.Item>America / U.S.A.</NavDropdown.Item>
                    </LinkContainer>
                    <LinkContainer to="/GermanyCourses" className='p-2 m-2'>
                      <NavDropdown.Item>Germany</NavDropdown.Item>
                    </LinkContainer>
                    <LinkContainer to="/AustraliaCourses" className='p-2 m-2'>
                      <NavDropdown.Item>Australia</NavDropdown.Item>
                    </LinkContainer>
                    <NavDropdown.Divider />
                    <LinkContainer to="/WorkExperience">
                      <NavDropdown.Item>Work experience + training</NavDropdown.Item>
                    </LinkContainer>
                  </NavDropdown> */}

                  <NavDropdown title="Medical Career" id="medical-career-dropdown" className="custom-dropdown">
  {/* Doctor submenu */}
  <NavDropdown title="Doctor" id="doctor-submenu" drop="end" className="nested-dropdown">
    <LinkContainer to="/doctor/usa">
      <NavDropdown.Item>USA</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/doctor/germany">
      <NavDropdown.Item>Germany</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/doctor/australia">
      <NavDropdown.Item>Australia</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/doctor/others">
      <NavDropdown.Item>Other Countries</NavDropdown.Item>
    </LinkContainer>
  </NavDropdown>

  {/* Dentist submenu */}
  <NavDropdown title="Dentist" id="dentist-submenu" drop="end" className="nested-dropdown">
    <LinkContainer to="/dentist/usa">
      <NavDropdown.Item>USA</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/dentist/germany">
      <NavDropdown.Item>Germany</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/dentist/australia">
      <NavDropdown.Item>Australia</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/dentist/others">
      <NavDropdown.Item>Other Countries</NavDropdown.Item>
    </LinkContainer>
  </NavDropdown>

  {/* Nurse submenu */}
  <NavDropdown title="Nurse" id="nurse-submenu" drop="end" className="nested-dropdown">
    <LinkContainer to="/nurse/usa">
      <NavDropdown.Item>USA</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/nurse/germany">
      <NavDropdown.Item>Germany</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/nurse/australia">
      <NavDropdown.Item>Australia</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/nurse/others">
      <NavDropdown.Item>Other Countries</NavDropdown.Item>
    </LinkContainer>
  </NavDropdown>

  {/* PharmaMedical submenu */}
  <NavDropdown title="PharmaMedical" id="pharma-submenu" drop="end" className="nested-dropdown">
    <LinkContainer to="/pharma/usa">
      <NavDropdown.Item>USA</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/pharma/germany">
      <NavDropdown.Item>Germany</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/pharma/australia">
      <NavDropdown.Item>Australia</NavDropdown.Item>
    </LinkContainer>
    <LinkContainer to="/pharma/others">
      <NavDropdown.Item>Other Countries</NavDropdown.Item>
    </LinkContainer>
  </NavDropdown>
</NavDropdown>








                </div>

                <div>
                  {(name !== '') ? (
                    <div className='d-flex align-items-center justify-content-center'>
                      <LuUserCircle2 className='user-icon text-primary' />
                      <NavDropdown title={name} className='navbaruser text-dark' id="basic-nav-dropdown" style={{ color: 'black' }}>
                        {/* <LinkContainer to={`/PatientProfile/${user.userId}`} className='my-3 mx-2'>


                          <NavDropdown.Item><LuUserCog className='user-cog-icon mx-2' /> Dashboard  </NavDropdown.Item>

                        </LinkContainer> */}

                        <LinkContainer to={`/pr/${user.userId}`} className='my-3 mx-2'>


                          <NavDropdown.Item><LuUserCog className='user-cog-icon mx-2' /> Profile  </NavDropdown.Item>

                        </LinkContainer>

                        <LinkContainer to={`/AppointmentCheck/${user.userId}`} className='my-3 mx-2'>


                          <NavDropdown.Item><BsCalendar2Plus  className='user-cog-icon mx-2' /> Appointments  </NavDropdown.Item>

                        </LinkContainer>

                        <LinkContainer to={`/HistoryView/${user.userId}`} className='my-3 mx-2'>


                          <NavDropdown.Item><MdOutlineWorkHistory  className='user-cog-icon mx-2' /> History  </NavDropdown.Item>

                        </LinkContainer>

                        <LinkContainer to={`/Reports/${user.userId}`} className='my-3 mx-2'>


                          <NavDropdown.Item><VscGitPullRequestGoToChanges   className='user-cog-icon mx-2' /> Reports  </NavDropdown.Item>

                        </LinkContainer>

                        <LinkContainer to={`/Request/${user.userId}`} className='my-3 mx-2'>


                          <NavDropdown.Item><FiUserPlus  className='user-cog-icon mx-2' /> Requests  </NavDropdown.Item>

                        </LinkContainer>

                        {/* <LinkContainer to={`/ChatPatient/${user.userId}`} className='my-3 mx-2'> */}

                        <LinkContainer to={`/Chat/${user.userId}`} className='my-3 mx-2'>
                          <NavDropdown.Item><IoChatbubbleEllipsesOutline  className='user-cog-icon mx-2' /> Chat  </NavDropdown.Item>

                        </LinkContainer>

                        <LinkContainer to='/' className='m-3 bg-light'>

                          <NavDropdown.Item onClick={logoutPage} className='bg-light'><FaUserAltSlash />  Logout  </NavDropdown.Item>

                        </LinkContainer>
                      </NavDropdown>
                    </div>
                  ) : (
                    <Link to="/login" className='Navbar_login'>Login / Register</Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <Marquee />
    </div>
  );
};

export default Navbar;
