import './App.css'
import Header from './companents/Header/header'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/home-page/home-page'
import FooterPage from './companents/footer/footer'

function App() {


  return (
    <div className='App'>
      <Header />
      
      <Routes>
        <Route path='/' element={<HomePage />} />
      </Routes>
      <FooterPage />
    </div>
  )
}

export default App
