import React from 'react';
import ProductCard from '../Components/ProductCard';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import not_found from '../Assets/Images/not_found.png';
function FilterData() {
  const filterProducts = useSelector((state) => state.products.filteredData);
  return (
    <div>
      {filterProducts.length > 0 ? (
        <>
          <Typography variant="h5" sx={{ textAlign: 'center' }}>
            Search results
          </Typography>
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              mt: 2,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {filterProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Box>
        </>
      ) : (
        <>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              mt: 4,
            }}
          >
            <img src={not_found} alt="Not found" style={{ width: '300px' }} />
            <Typography variant="h6" color="text.secondary" mt={2}>
              No products found
            </Typography>
          </Box>
        </>
      )}
    </div>
  );
}

export default FilterData;
