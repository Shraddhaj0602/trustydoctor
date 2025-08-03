import {
  Route,
  BrowserRouter as Router,
  Switch
} from "react-router-dom";
import './App.css';

import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './Patient/components/pages/Home';
import LoginFormUser from './Patient/components/pages/Login/LoginFormUser';
import Register from './Patient/components/pages/Register/Register';

import DrLogin from './Doctor/Login/DrLogin';
import DrRegister from './Doctor/Register/DrRegister';

import About from './About/About';
import Contact from './Contact/Contact';
import HospitalLogin from './Hospital/Login/HospitalLogin';
import HospitalReg from './Hospital/Register/HospitalReg';
import Login from './Patient/components/pages/Login';


import SideNav from './Doctor/DashboardDr/SideNav';
import Achievement from './Doctor/DashboardDr/dashpages/Achievement';
import Article from './Doctor/DashboardDr/dashpages/Article';
import EditProfile from './Doctor/DashboardDr/dashpages/EditProfile';
import Licence from './Doctor/DashboardDr/dashpages/License';
import Payment from './Doctor/DashboardDr/dashpages/Payment';
import Qualification from './Doctor/DashboardDr/dashpages/Qualification';
import Schedule from './Doctor/DashboardDr/dashpages/Schedule';
import Australia from './Patient/components/pages/Australia';
import Germany from './Patient/components/pages/Germany';
import USA from './Patient/components/pages/USA';
// import BookAppointment from './Test/BookAppointment';
// import HosEditProfile from './Hospital/DashboardDr/dashpages/EditProfile';
// import HosSideNav from './Hospital/DashboardDr/SideNav';
// import HosPayment from './Hospital/DashboardDr/dashpages/Payment';
// // import HosEditProfile from './Hospital/DashboardDr/dashpages/EditProfile';
// import HosQualification from './Hospital/DashboardDr/dashpages/Qualification';
// import HosAchievement from './Hospital/DashboardDr/dashpages/Achievement';
// import HosArticle from './Hospital/DashboardDr/dashpages/Article';
// import HosLicence from './Hospital/DashboardDr/dashpages/License';
// import HosSchedule from './Hospital/DashboardDr/dashpages/Schedule';
import Rennovation from './Test/Rennovation';



import FeaturesDr from './Doctor/pages/FeaturesDr';
import MainSlide from './Patient/components/pages/MainSlide'; // Update the path accordingly
import YogaPackage from "./Yoga&Wellness/YogaPackage";

import Footer from './Footer/Footer';


import DoctorProfile from './Patient/components/SearchDoctor/DoctorProfile';
import SearchDoctor from './Patient/components/SearchDoctor/SearchDoctor';

import PatientHistoryDisplay from './Doctor/DashboardDr/dashpages/PatientHistoryDisplay';
import FetchData from './Doctor/ForgotPassword/FetchData';
import ForgotPassword from './Doctor/ForgotPassword/ForgotPassword';
import OtpVerification from './Doctor/ForgotPassword/OtpVerification';
// import Test from './Test/Test';


import FetchDataPatient from './Patient/components/ForgotPassword/FetchDataPatient';
import ForgotPasswordPatient from './Patient/components/ForgotPassword/ForgotPasswordPatient';
import OtpVerificationPatient from './Patient/components/ForgotPassword/OtpVerificationPatient';

import WorkExperience from './Patient/components/pages/WorkExperience';
// import SheduleAppointment from './Test/SheduleAppointment';
import Appointment from './Doctor/DashboardDr/dashpages/Appointment';
import History from './Doctor/DashboardDr/dashpages/History';


import ArticleDetails from './Article/ArticleDetails';
import DrArticle from './Article/DisplayArticle';
import { AuthProvider } from './Patient/AuthContext';
import BookAppointmentPatient from './Patient/components/SearchDoctor/BookAppointment/BookAppointmentPatient';
import Placement from './Placement/Placement';

import Profile from './Patient/components/Dash/Profile';
// import Main from './Patient/components/PatientDashboard/MainPatient';
import ChatDoctor from './Doctor/DashboardDr/dashpages/ChatDoctor';
import ConsultFees from './Doctor/DashboardDr/dashpages/ConsultFees';
import AppointmentCheck from './Patient/components/Dash/AppointmentCheck';
import ChatPatient from './Patient/components/Dash/Chat';
import HistoryView from './Patient/components/Dash/HistoryView';
import Reports from './Patient/components/Dash/Reports';
import Request from './Patient/components/Dash/Request';
import JobApplicationForm from './Placement/JobApplicationForm';


import AddDoctorChat from './Patient/components/Dash/Chat/AddDoctorChat';
import ChatMain from './Patient/components/Dash/Chat/ChatMain';


function App() {
  return (
    <div className="main">
      <AuthProvider>
        <Router>
          {/* <Navbar /> */}
          <Switch>
            <Route exact path="/">
              <Home />
            </Route>

            {/* <Route exact path="/">
            <DrRegister/>
          </Route>  */}


            {/* Login Register */}
            <Route path="/patient-login"  >
              <LoginFormUser />
            </Route>
            <Route path="/login"  >
              <Login />
            </Route>
            <Route path="/patient-register"  >
              <Register />
            </Route>
            <Route path="/doctor-login"  >
              <DrLogin />
            </Route>
            <Route path="/doctor-register">
              <DrRegister />
            </Route>
            <Route path='/hospital-login'>
              <HospitalLogin />
            </Route>
            <Route path='/hospital-register'>
              <HospitalReg />
            </Route>
            <Route path='/DoctorFeatures'>
              <FeaturesDr />
            </Route>

            {/* <Route path='/DoctorDashboard/:id'>
            <MainDashboard />
          </Route> */}
            {/* <Route path='/hospital-register'>
            <HospitalReg />
          </Route> */}



            {/* doctors Dashboard */}
            <Route path='/profile/:id'>
              <EditProfile />
            </Route>
            <Route path='/payment/:id'>
              <Payment />
            </Route>
            <Route path='/Qualification/:id'>
              <Qualification />
            </Route>
            <Route path='/Achievement/:id'>
              <Achievement />
            </Route>
            <Route path='/Article/:id'>
              <Article />
            </Route>
            <Route path='/PatientsHistory/:id'>
              <PatientHistoryDisplay />
            </Route>
            <Route path='/Licence/:id'>
              <Licence />
            </Route>
            <Route path='/Schedule/:id'>
              <Schedule />
            </Route>
            <Route path='/Appointment/:id'>
              <Appointment />
            </Route>
            <Route path='/History/:id'>
              <History />
            </Route>
            <Route path='/ChatDoctor/:id'>
              <ChatDoctor />
            </Route>
            <Route path='/ConsultantFees/:id'>
              <ConsultFees />
            </Route>
            <Route path='/SideNav/:id'>
              <SideNav />
            </Route>




            <Route path="/main" component={MainSlide} />


            {/* Hospital */}
            {/* <Route path='/profileHP/:id'>
              <HosEditProfile />
            </Route>
            <Route path='/paymentHP/:id'>
              <HosPayment />
            </Route>
            <Route path='/QualificationHP/:id'>
              <HosQualification />
            </Route>
            <Route path='/AchievementHP/:id'>
              <HosAchievement />
            </Route>
            <Route path='/ArticleHP/:id'>
              <HosArticle />
            </Route>
            <Route path='/LicenceHP/:id'>
              <HosLicence />
            </Route>
            <Route path='/ScheduleHP/:id'>
              <HosSchedule />
            </Route>
            <Route path='/SideNavHP/:id'>
              <HosSideNav />
            </Route> */}




            {/* Patient Search And Book Appointment */}
            <Route path='/SDoctor'>
              <SearchDoctor />
            </Route>
            <Route path='/SDoctorProfile/:id'>
              <DoctorProfile />
            </Route>
            <Route path='/ForgotPassword'>
              <ForgotPassword />
            </Route>
            <Route path='/otp-verification/:mobile'>
              <OtpVerification />
            </Route>
            <Route path='/ResetPassword/:mobile'>
              <FetchData />
            </Route>
            <Route path='/BookAppointment/:id'>
              <BookAppointmentPatient />
            </Route>



            {/* <Route path='/SheduleAppoitmentTest'>
            <SheduleAppointment />
          </Route> */}


            {/* Test */}



            {/* Patients Dashboard pages 
            
            <Route path='/PatientProfile/:id'>
              <Main />
            </Route>
             */}
            <Route path='/AppointmentCheck/:id'>
              <AppointmentCheck />
            </Route>
            <Route path='/HistoryView/:id'>
              <HistoryView />
            </Route>

            <Route path='/Reports/:id'>
              <Reports />
            </Route>
            <Route path='/Request/:id'>
              <Request />
            </Route>
            <Route path='/ChatPatient/:doctorId/:id'>
              <ChatPatient />
            </Route>
            <Route path='/pr/:id'>
              <Profile />
            </Route>




            <Route path='/Chat/:id'>
              <ChatMain />
            </Route>
            <Router path='/SearchDoctorChat/:id'>
              <AddDoctorChat />
            </Router>


       



            <Route path='/ForgotPasswordPatient'>
              <ForgotPasswordPatient />
            </Route>
            <Route path='/otp-verificationPatient/:mobile'>
              <OtpVerificationPatient />
            </Route>
            <Route path='/ResetPasswordPatient/:mobile'>
              <FetchDataPatient />
            </Route>




            {/* <Route path="/contact" component={Contact} /> */}


            <Route path="/Renovation" component={Rennovation} />
            <Route path='/About'>
              <About />
            </Route>
            <Route path='/Contact'>
              <Contact />
            </Route>
            <Route path='/Footer'>
              <Footer />
            </Route>
            <Route path='/GermanyCourses'>
              <Germany />
            </Route>
            <Route path='/USACourses'>
              <USA />
            </Route>
            <Route path='/AustraliaCourses'>
              <Australia />
            </Route>
            <Route path='/Yoga'>
              <YogaPackage />
            </Route>
            <Route path='/WorkExperience'>
              <WorkExperience />
            </Route>
            <Route path='/DoctorArticles'>
              <DrArticle />
            </Route>
            <Route path='/article-details/:type'>
              <ArticleDetails />
            </Route>
            <Route path='/Placement'>
              <Placement />
            </Route>
            <Route path="/JobApplicationForm/:jobTitle" component={JobApplicationForm} />

          </Switch>

        </Router>
      </AuthProvider>
    </div>
  );
}

export default App;