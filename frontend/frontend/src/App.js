import './App.css';
import Navbar from './components/navbar/navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shop from './components/pages/shop';
import ShopCategory from './components/pages/shopCategory';
import Product from './components/pages/product';
import Cart from './components/pages/cart';
import LoginSignup from './components/pages/loginSignup';
import Footer from './components/footer/Footer';
import men_banner from './components/assets/banner_mens.png' 
import women_banner from './components/assets/banner_womens.png' 
import kid_banner from './components/assets/banner_kids.png' 
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />}/>
          <Route path='/mens' element={<ShopCategory banner={men_banner} category="men"/>}/>
          <Route path='/womens' element={<ShopCategory banner={women_banner} category="women"/>}/>
          <Route path='/kids' element={<ShopCategory banner={kid_banner} category="kid"/>}/>
          
          <Route path="/product" element={<Product />}>
            <Route path=":productId" element={<Product />}/>
          </Route>
          <Route path='/cart' element={<Cart />}/>
          <Route path='/login' element={<LoginSignup />}/>
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;