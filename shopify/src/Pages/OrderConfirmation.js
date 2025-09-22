// import { Typography } from '@mui/material';
// import React from 'react';

// function OrderConfirmation({ order }) {
//   return (
//     <>
//       <div>
//         <Typography>Thank you for your order!</Typography>
//         <Typography>
//           Your order has been placed successfully, You will receive an order
//           confirmation shortly
//         </Typography>
//       </div>

//       <div>
//         <Typography>Order Summary</Typography>
//         <Typography>{order.orderNumber}</Typography>
//         <div>
//           <Typography>Products ordered</Typography>
//           {order.products.map((product) => (
//             <div>
//               <p>
//                 {product.name}x{product.quantity}
//               </p>
//               <p>{product.price * product.quantity}</p>
//             </div>
//           ))}
//         </div>
//         <div>
//           <p>Total price:</p>
//           <p>{order.totalPrice}</p>
//         </div>
//       </div>
//     </>
//   );
// }

// export default OrderConfirmation;

import { Typography, Box, Divider, Button } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

function OrderConfirmation({ order }) {
    const navigate=useNavigate()
  if (!order) return null; // safeguard if no order is passed

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="80vh"
      bgcolor="#f5f5f5"
      p={2}
    >
      {/* Centered small card */}
      <Box
        bgcolor="white"
        p={4}
        borderRadius={2}
        boxShadow={3}
        maxWidth={400} // reduced width
        width="100%"
      >
        {/* Thank you message */}
        <Box mb={3} textAlign="center">
          <Typography variant="h5" fontWeight="600" gutterBottom>
            Thank you for your order!
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Your order has been placed successfully. You will receive an order
            confirmation shortly.
          </Typography>
        </Box>

        {/* Order Summary */}
        <Box>
          <Typography variant="h6" gutterBottom>
            Order Summary
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Order Number: <strong>{order.orderNumber}</strong>
          </Typography>
          <Box>
            <Typography variant="h6">Shipping Information</Typography>
            <Typography variant="body2" color="text.secondary">
              {order.shippingInformation.shippingAddress}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {order.shippingInformation.city}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {order.shippingInformation.zipCode}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {order.shippingInformation.country}
            </Typography>
          </Box>
          <Divider sx={{ my: 2 }} />

          {/* Products */}
          <Box>
            <Typography variant="subtitle1" gutterBottom>
              Products Ordered
            </Typography>
            {order.products.map((product, idx) => (
              <Box
                key={idx}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
              >
                <Typography variant="body2">
                  {product.name} × {product.quantity}
                </Typography>
                <Typography variant="body2">
                  ${product.price * product.quantity}
                </Typography>
              </Box>
            ))}
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Total */}
          <Box display="flex" justifyContent="space-between" mt={2}>
            <Typography variant="subtitle1" fontWeight="600">
              Total Price:
            </Typography>
            <Typography variant="subtitle1" fontWeight="600">
              ${order.totalPrice.toFixed(2)}
            </Typography>
          </Box>
        </Box>
        <Box sx={{mt:2,display:'flex', justifyContent:'space-evenly'}}>
          <Button variant="contained">Track order</Button>
          <Button variant="contained" onClick={() => navigate('/')}>Continue shopping</Button>
        </Box>
      </Box>
    </Box>
  );
}

export default OrderConfirmation;
