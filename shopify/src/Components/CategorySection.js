import React from 'react'
import men from '../Assets/Images/man.png'
import women from '../Assets/Images/woman.png'
import kid from '../Assets/Images/kid.png'
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';

function CategorySection() {
    const categories=[
        {
            title:'Men',
            imageUrl:men
        },
           {
            title:'Women',
            imageUrl:women
        },
           {
            title:'Kids',
            imageUrl:kid
        }
    ]
return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Grid container spacing={3}>
        {categories.map((category, i) => (
          <Grid item xs={12} mt={3} ml={4} sm={4} key={i}>
            <Card
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                height: '100%',
                boxShadow: 3,
                borderRadius: 2,
                overflow: 'hidden',
                textAlign: 'center',
                '&:hover': { boxShadow: 6, transform: 'scale(1.02)', transition: '0.3s' },
              }}
            >
              <Box
                component="img"
                src={category.imageUrl}
                alt={category.title}
                sx={{
                  width: '100%',
                  height: 300,
                  objectFit: 'cover',
                }}
              />
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {category.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'primary.main', cursor: 'pointer', mt: 1 }}
                >
                  View All
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default CategorySection