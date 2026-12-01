
import './css/App.css'
import './css/variables.css'
// import { Link } from 'react-router-dom';
// import PrimaryButton from './components/PrimaryButton'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import CaseOne from './pages/CaseOne';
import CaseTwo from './pages/CaseTwo';
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header';
// import NavBar from './components/NavBar/NavBar'
import Footer from './components/Footer/Footer';
import ScrollToTopButton from './components/ScrollToTopButton/ScrollToTopButton';
import useScrollClass from './hooks/useScrollClass';
import ScrollAnimator from './components/ScrollAnimator';
import Test from './pages/Test';
import ThankYou from './pages/ThankYou';
import NotFound from './pages/NotFound';

function App() {

  useScrollClass(50);

  return (
    <div className='site-container'>
      <ScrollAnimator />
      {/* <header className='container-fluid fixed-top'>
        <div className='header-row'>
          <div className="header-logo">
            <Link className="header-logo-link" to="/" title="Andrew Cybossky | CV">
              Andrew Cybossky
            </Link>
          </div>
          <NavBar />
        </div>
      </header> */}
      <Header />

      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/contact' element={<Contact />}></Route>
          {/* <Route path="/projects" element={<Projects />} /> */}
          <Route path="/projects/project-one" element={<CaseOne />} />
          <Route path="/projects/project-two" element={<CaseTwo />} />
          {/* <Route path='/caseone' element={<CaseOne />}></Route>
          <Route path='/casetwo' element={<CaseTwo />}></Route> */}
          <Route path='/test' element={<Test />}></Route>
          <Route path='/thank-you' element={<ThankYou />}></Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  )
}

export default App
