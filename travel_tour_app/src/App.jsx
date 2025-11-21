import React from 'react'
import{BrowserRouter, Routes, Route} from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Homepage from "./pages/Homepage"
import About from './pages/About';
import PackagesArchive from './pages/PackagesArchive';
import PackageDetails from './pages/PackageDetails';



function App() {

  return (
    
    <>
      <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/about'  element={<About />} />
          <Route path='PackagesArchive' element={<PackagesArchive/>} />
          <Route path="/package/:id" element={<PackageDetails />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
    </>
   
  );
}

export default App
