import React from 'react'
import ProductCard from '../Components/ProductCard'
import {Box, Typography} from '@mui/material';
function Shop({products}) {
  return (
    <div>
        <div>
            <Typography mt={2} align='center' variant='h4'>Shop</Typography>
        </div>
        <Box
            sx={{
              display: 'flex',
              gap: 2,
              mt:2,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Box>
        
        </div>
  )
}

export default Shop