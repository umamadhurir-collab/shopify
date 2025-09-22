// import React from 'react'
// import secure from '../Assets/Icons/secure-payment.png'

// function InfoSection() {
//     const infoItems=[
//         {
//             icon:'',
//             title:'Free Delivery',
//             Description:''
//         },
//          {
//             icon:' ',
//             title:'Money back guarantee',
//             Description:''
//         },
//          {
//             icon:'',
//             title:'24/7 service',
//             Description:''
//         },
//          {
//             icon:'',
//             title:'Discount',
//             Description:''
//         },
//          {
//             icon:secure,
//             title:'secure-payment',
//             Description:'secure-payment'
//         },
//     ]
//   return (
//     <div>
//     </div>
//   )
// }

// export default InfoSection
import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import shipping from '../Assets/Icons/free-delivery.png';
import support from '../Assets/Icons/consulting-service.png';
import moneyBack from '../Assets/Icons/money-back.png';
import secure from '../Assets/Icons/secure-payment.png';
import discount from '../Assets/Icons/discount.png';

function InfoSection() {
  const infoItems = [
    {
      icon: shipping,
      title: 'Free Shipping',
      description: 'Get your orders delivered with no extra cost',
    },
    {
      icon: support,
      title: 'Support 24/7',
      description: 'We are here to assist you anytime',
    },
    {
      icon: moneyBack,
      title: '100% Money Back',
      description: 'Full refund if you are not satisfied',
    },
    {
      icon: secure,
      title: 'Payment Secure',
      description: 'Your payment information is safe with us',
    },
    {
      icon: discount,
      title: 'Discount',
      description: 'Enjoy the best prices on our products',
    },
  ];

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Grid container spacing={2}>
        {infoItems.map((item, index) => (
          <Grid item xs={12} sm={6} md={2.4} key={index}>
            <Card
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                p: 3,
                height: '100%',
                textAlign: 'center',
                borderRadius: 2,
                boxShadow: 2,
                '&:hover': { boxShadow: 6, transform: 'scale(1.03)', transition: '0.3s' },
              }}
            >
              <Box
                component="img"
                src={item.icon}
                alt={item.title}
                sx={{ width: 40, height: 40, mb: 2 }}
              />
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {item.description}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default InfoSection;
