import { BrowserRouter, Routes,Route } from 'react-router-dom';
import './App.css';
import Home from './Components/Home'
import NavBar from './Components/NavBar';
import Shop from './Pages/Shop';
import { mockData } from './Assets/mockData';
 import Cart from './Pages/Cart'
import CheckOut from './Pages/CheckOut';
import OrderConfirmation from './Pages/OrderConfirmation';
import { useState,useEffect } from 'react';
import Login from './Components/Login';
import Register from './Components/Register';
import FilterData from './Pages/FilterData';
import ProductDetails from './Pages/ProductDetails';
import { useDispatch } from 'react-redux';
import { setProducts } from './Features/productSlice';
function App() {
  const [order,setOrder] = useState(null)

   const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setProducts(mockData)); // populate Redux
  }, [dispatch]);

  return (
    <BrowserRouter>
    <NavBar/>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/Shop' element={<Shop products={mockData}/>}></Route>
      <Route path='/cart' element={<Cart/>}></Route>
      <Route path='/checkout' element={<CheckOut setOrder={setOrder}/>}></Route>
      <Route path='/order-confermation' element={<OrderConfirmation order={order}/>}></Route>
       <Route path='/login' element={<Login/>}></Route>
       <Route path='/filter-data' element={<FilterData/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
         <Route path='/products/:id' element={<ProductDetails/>}></Route>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
