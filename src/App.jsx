import './App.css'
import Header from './companents/Header/header'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/home-page/home-page'
import FooterPage from './companents/footer/footer'
import SecondPage from './pages/second-page/second-page'
import ThirdPage from './pages/third-page/third-page'
import FourPage from './pages/four-page/four-page'
import FivePage from './pages/five-page/five-page'
import SixPage from './pages/six-page/six-page'

function App() {


  return (
    <div className='App'>
      <Header />

      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/second' element={<SecondPage />} />
        <Route path='/third' element={<ThirdPage />} />
        <Route path='/four' element={<FourPage />} />
        <Route path='/five' element={<FivePage />} />
        <Route path='/six' element={<SixPage />} />
      </Routes>
      <FooterPage />
    </div>
  )
}

export default App
