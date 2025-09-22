import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import emptyImg from '../Assets/Images/emptycart.png';
import {
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  IconButton,
  Divider,
  Paper,
} from '@mui/material';
import { FaTrashAlt } from 'react-icons/fa';
import Modal from '../Components/Modal';
import ChangeAddress from '../Components/ChangeAddress';
import { decQuantity, delItem, incQuantity } from '../Features/cartSlice';
import { useNavigate } from 'react-router-dom'; 

function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch=useDispatch()
  const [address, setAddress] = useState('Main Street 100');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', gap: 3, mt: 3, px: 4 }}>
      {/* Cart section (left side, wider) */}
      <Box sx={{ flex: 7 }}>
        {cart.products.length > 0 ? (
          <Card sx={{ p: 3, boxShadow: 3, borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                SHOPPING CART
              </Typography>
              <Divider sx={{ mb: 2 }} />

              {/* Header Row */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 'bold',
                  color: 'text.secondary',
                  mb: 2,
                }}
              >
                <Typography sx={{ flex: 2 }}>Product</Typography>
                <Typography sx={{ flex: 1 }}>Price</Typography>
                <Typography sx={{ flex: 1 }}>Quantity</Typography>
                <Typography sx={{ flex: 1 }}>Subtotal</Typography>
                <Typography sx={{ flex: 0.5 }}>Remove</Typography>
              </Box>

              {/* Product Rows */}
              {cart.products.map((product) => (
                <Box
                  key={product.id}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mb: 2,
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: '#fafafa',
                  }}
                >
                  {/* Product Info */}
                  <Box sx={{ display: 'flex', alignItems: 'center', flex: 2 }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: '60px',
                        height: '60px',
                        objectFit: 'contain',
                        marginRight: '10px',
                        borderRadius: '8px',
                        backgroundColor: '#fff',
                        border: '1px solid #eee',
                      }}
                    />
                    <Typography>{product.name}</Typography>
                  </Box>

                  {/* Price */}
                  <Typography sx={{ flex: 1, fontWeight: 500 }}>
                    ${product.price}
                  </Typography>

                  {/* Quantity Controls */}
                  <Box
                    sx={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{ minWidth: '32px' }}
                      onClick={()=>dispatch(decQuantity(product.id))}
                    >
                      -
                    </Button>
                    <Typography>{product.quantity}</Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{ minWidth: '32px' }}
                      onClick={()=>dispatch(incQuantity(product.id))}
                    >
                      +
                    </Button>
                  </Box>

                  {/* Subtotal */}
                  <Typography sx={{ flex: 1, fontWeight: 500 }}>
                    ${(product.price * product.quantity).toFixed(2)}
                  </Typography>

                  {/* Remove */}
                  <IconButton  onClick={()=>dispatch(delItem(product.id))} color="error" sx={{ flex: 0.5 }}>
                    <FaTrashAlt />
                  </IconButton>
                </Box>
              ))}
            </CardContent>
          </Card>
        ) : (
          <Box sx={{ textAlign: 'center', flex: 1 }}>
            <img
              src={emptyImg}
              alt="Empty Cart"
              style={{ width: '250px', margin: 'auto' }}
            />
            <Typography variant="h6" mt={2}>
              Your cart is empty!
            </Typography>
          </Box>
        )}
      </Box>

      {/* Right side - Show only if cart has products */}
      {cart.products.length > 0 && (
        <Box sx={{ flex: 5 }}>
          <Paper sx={{ p: 3, boxShadow: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
             CART TOTALS
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Box
              sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}
            >
              <Typography>Total Items:</Typography>
              <Typography fontWeight="500">{cart.totalQuantity}</Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography fontWeight="bold" mb={1}>
                Shipping
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Shipping To: {address}
              </Typography>
            </Box>
            <Button sx={{ mb: 2 }} onClick={() => setIsModalOpen(true)}>
              Change Address
            </Button>

            <Divider sx={{ mb: 2 }} />

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mb: 2,
                fontWeight: 'bold',
              }}
            >
              <Typography>Total Price:</Typography>
              <Typography>${cart.totalPrice.toFixed(2)}</Typography>
            </Box>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={()=>navigate('/checkout')}
              sx={{ py: 1.5, fontWeight: 'bold', borderRadius: 2 }}
            >
              Proceed to Checkout
            </Button>
          </Paper>
          <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}>
             <ChangeAddress setIsModalOpen={setIsModalOpen} address={address} setAddress={setAddress}/>
          </Modal>
        </Box>
      )}
    </Box>
  );
}

export default Cart;
