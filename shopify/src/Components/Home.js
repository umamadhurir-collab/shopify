// import React from 'react'
// import heroImg from '../Assets/Images/heroImg.png'
// import {categories} from '../Assets/mockData'
// const Home = () => {
//   return (
//     <div>
//       <div>
//         <div>Shop By Categories</div>
//         <ul>{categories.map((c,i)=>(
//             <li key={i}>{c}</li>
//         ))}</ul>
//       </div>
//       <div>
//         <img src={heroImg} alt=''/>
//         <div>
//             <p>Code with Madhu</p>
//             <h2>Welcome to E-Shopifyy</h2>
//             <p>MILLION+ PRODUCTS</p>
//             <button>Shop now</button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Home

import React, { useEffect } from 'react';
import { Grid, Box, Typography, Button, List, ListItem } from '@mui/material';
import heroImg from '../Assets/Images/heroImg.png';
import { categories, mockData } from '../Assets/mockData';
import InfoSection from './InfoSection';
import CategorySection from './CategorySection';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts } from '../Features/productSlice';
import ProductCard from './ProductCard';
import Shop from '../Pages/Shop';
import Footer from './Footer';

const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  useEffect(() => {
    dispatch(setProducts(mockData));
  }, [dispatch]);
  return (
    <Box sx={{ flexGrow: 1, p: 1 }}>
      <Grid container spacing={2}>
        {/* Categories List */}
        <Grid item xs={12} md={3}>
          <Box
            sx={{
              backgroundColor: '#f9f9f9',
              borderRadius: 2,
              p: 2,
              boxShadow: 1,
              height: '40vh', // 🔹 shorter than hero
              overflowY: 'auto',
            }}
          >
            <Typography variant="h6" gutterBottom>
              Shop By Categories
            </Typography>
            <List>
              {categories.map((c, i) => (
                <ListItem
                  key={i}
                  sx={{
                    py: 0.5,
                    borderBottom: '1px solid #eee',
                    fontWeight: 500,
                    cursor: 'pointer',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {c}
                </ListItem>
              ))}
            </List>
          </Box>
        </Grid>

        {/* Hero Section */}
        <Grid item xs={12} md={9}>
          <Box
            sx={{
              position: 'relative',
              borderRadius: 2,
              overflow: 'hidden',
              width: '180vh',
              height: '80vh', // 🔹 full hero height
            }}
          >
            {/* Hero Image */}
            <Box
              component="img"
              src={heroImg}
              alt="hero"
              sx={{
                width: '90%',
                height: '100%',
                objectFit: 'cover',
              }}
            />

            {/* Overlay Text */}
            <Box
              sx={{
                position: 'absolute',
                top: '20%',
                left: '10%',
                color: '#fff',
              }}
            >
              <Typography variant="h6" color="black">
                Code with Madhu
              </Typography>
              <Typography
                color="black"
                variant="h3"
                sx={{ fontWeight: 'bold', my: 1 }}
              >
                Welcome to E-Shopifyy
              </Typography>
              <Typography variant="h6" color="black" gutterBottom>
                MILLION+ PRODUCTS
              </Typography>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: '#ff6f61',
                  '&:hover': { backgroundColor: '#e55a4d' },
                }}
              >
                Shop now
              </Button>
            </Box>
          </Box>
        </Grid>
      </Grid>
      <InfoSection />
      <CategorySection />
      {/* <div>
        {products.slice(0,5).map((product)=>(
          <ProductCard product={product}/>
        ))}
       </div> */}
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {products.slice(0, 5).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Box>
      <Shop products={mockData}/>
      <Footer/>
    </Box>
  );
};

export default Home;
