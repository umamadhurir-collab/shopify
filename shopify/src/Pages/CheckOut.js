import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Card,
  CardContent,
  Divider,
  TextField,
  Grid,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useNavigate } from 'react-router-dom';

function CheckoutPage({setOrder}) {
  const [expanded, setExpanded] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(''); 
  const [shippingInfo,setShippingInfo]=useState({
    shippingAddress:'',
    city:'',
    zipcode:'',
    country:''
  })
  const products = useSelector((state) => state.cart.products);
  const totalPrice = useSelector((state) => state.cart.totalPrice);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const handlePaymentMethodChange = (event) => {
    setPaymentMethod(event.target.value); // <-- Add this
  };

  
  const navigate=useNavigate()
  const handleOrder=()=>{
    const newOrder={
      products:products,
      orderNumber:'123444',
      shippingInformation:shippingInfo,
      totalPrice:totalPrice
    }
    setOrder(newOrder)
    navigate('/order-confermation')
  }
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '60px',
      }}
    >
      {/* Left Side - Wider (~65–70%) */}
      <div style={{ flex: '0 0 68%', marginRight: '20px' }}>
        {/* Billing Information */}
        <Accordion
          expanded={expanded === 'billing'}
          onChange={handleChange('billing')}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h4">Billing Information</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField fullWidth label="Name" variant="outlined" />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Email" variant="outlined" />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Phone Number" variant="outlined" />
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Shipping Information */}
        <Accordion
          expanded={expanded === 'shipping'}
          onChange={handleChange('shipping')}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h4">Shipping Information</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Shipping Address"
                  variant="outlined"
                  onChange={(e)=>setShippingInfo({...shippingInfo,shippingAddress:e.target.value}
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="City" onChange={(e)=>setShippingInfo({...shippingInfo,city:e.target.value}
                  )} variant="outlined" />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Zip Code" onChange={(e)=>setShippingInfo({...shippingInfo,zip:e.target.value}
                  )}  variant="outlined" />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Country" onChange={(e)=>setShippingInfo({...shippingInfo,country:e.target.value}
                  )}  variant="outlined" />
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Payment Method */}
        <Accordion
          expanded={expanded === 'payment'}
          onChange={handleChange('payment')}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h4">Payment Method</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {/* Radio buttons for payment selection */}
            <RadioGroup
              value={paymentMethod}
              onChange={handlePaymentMethodChange}
              row
            >
              <FormControlLabel
                value="COD"
                control={<Radio />}
                label="Cash on Delivery"
              />
              <FormControlLabel
                value="DebitCard"
                control={<Radio />}
                label="Debit Card"
              />
            </RadioGroup>

            {/* Show card fields only if Debit Card is selected */}
            {paymentMethod === 'DebitCard' && (
              <Grid container spacing={2} sx={{ marginTop: 1 }}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Cardholder Name"
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Card Number" variant="outlined" />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Expiry Date (MM/YY)"
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField fullWidth label="CVV" variant="outlined" />
                </Grid>
              </Grid>
            )}
          </AccordionDetails>
        </Accordion>
      </div>

      {/* Right Side - Order Summary (~30–35%) */}
      <div style={{ flex: '0 0 30%', position: 'sticky', top: '20px' }}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Order Summary
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {products.map((product) => (
              <div>
                {/* Product Row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '15px',
                  }}
                >
                  {/* Product Image */}

                  <img
                    src={product.image} // Replace with your product image
                    alt={product.name}
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 8,
                      marginRight: 12,
                    }}
                  />

                  {/* Product Info */}
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Typography variant="body1" fontWeight="500">
                        {product.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        ${product.price}
                      </Typography>
                    </div>
                    <div>
                      <Typography variant="body2" color="text.secondary">
                        ${product.price} x {product.quantity}
                      </Typography>
                    </div>
                  </div>

                  {/* Price */}
                </div>

                <Divider sx={{ my: 2 }} />
              </div>
            ))}
            {/* Total Price */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '20px',
              }}
            >
              <Typography variant="subtitle1" fontWeight="600">
                Total Price:
              </Typography>
              <Typography variant="subtitle1" fontWeight="600">
                ${totalPrice.toFixed(2)}
              </Typography>
            </div>

            {/* Place Order Button */}
            <Button
              variant="contained"
              color="error"
              fullWidth
              sx={{ fontWeight: 'bold', py: 1.2, fontSize: '1rem' }}
              onClick={handleOrder}
            >
              Place Order
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default CheckoutPage;
