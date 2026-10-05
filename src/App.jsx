//frontend/src/App.jsx
import './App.css'
import Home from './pages/Home'
import SearchPandits from './pages/Searchpandits';
import Layout from './components/Layout';
import BookPandit from './pages/BookPandit';
import BookingConfirmation from './pages/BookingConfirmation';
import PlanPuja from './pages/PlanPuja';
import PanditRegistration from './pages/PanditRegistration';
import About from './pages/About';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import SignUp from './pages/SignUp';
import Profile from './pages/Profile';
import ServiceCatalogue, { ServiceProviders } from './pages/ServiceCatalogue';
import MyBookings from './pages/MyBookings';
import BookingDetail from './pages/BookingDetail';
import PanditWorkspace from './pages/PanditWorkspace';
import Dashboard, { DashboardRedirect } from './pages/Dashboard';
import { Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';

function App() {

  return (
    <div>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/searchPandits" element={<SearchPandits/>} />
            <Route path="/book-pandit/:panditId" element={<BookPandit/>} />
            <Route path="/booking-confirmation/:bookingId" element={<BookingConfirmation/>} />
            <Route path="/saved-plan/:planId" element={<BookingConfirmation/>} />
            <Route path="/plan-puja/:panditId" element={<PlanPuja/>} />
            <Route path="/register-as-pandit" element={<PanditRegistration/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/forgot-password" element={<ForgotPassword/>}/>
            <Route path="/signup" element={<SignUp/>}/>
            <Route path="/profile" element={<Profile/>}/>
            <Route path="/services" element={<ServiceCatalogue/>}/>
            <Route path="/services/:slug" element={<ServiceCatalogue/>}/>
            <Route path="/services/:slug/providers" element={<ServiceProviders/>}/>
            <Route path="/bookings" element={<MyBookings/>}/>
            <Route path="/bookings/:bookingId" element={<BookingDetail/>}/>
            <Route path="/pandit/workspace" element={<PanditWorkspace/>}/>
            <Route path="/dashboard" element={<DashboardRedirect/>}/>
            <Route path="/customer/dashboard" element={<Dashboard mode="customer"/>}/>
            <Route path="/pandit/dashboard" element={<Dashboard mode="pandit"/>}/>
          </Route>
        </Routes>        
      
    </div>
  )
}

export default App
