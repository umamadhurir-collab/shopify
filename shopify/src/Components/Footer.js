import React from 'react';
import { Box, Typography, Link, TextField, Button, IconButton } from '@mui/material';
import { FaFacebook, FaTwitter, FaGithub, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#222',
        color: '#fff',
        p: 5,
        mt: 5,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 5,
        }}
      >
        {/* About Section */}
        <Box sx={{ flex: '1 1 250px' }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            E-shop
          </Typography>
          <Typography>
            Your one step from all you need. Shop with us and experience the best
            online shopping experience.
          </Typography>
        </Box>

        {/* Quick Links */}
        <Box sx={{ flex: '1 1 150px' }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            Quick Links
          </Typography>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
            <li><Link href="/" color="inherit" underline="hover">Home</Link></li>
            <li><Link href="/shop" color="inherit" underline="hover">Shop</Link></li>
            <li><Link href="/contact" color="inherit" underline="hover">Contact</Link></li>
            <li><Link href="/about" color="inherit" underline="hover">About</Link></li>
          </Box>
        </Box>

        {/* Follow Us */}
        <Box sx={{ flex: '1 1 200px' }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            Follow Us
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton href="#" sx={{ color: '#fff' }}><FaFacebook /></IconButton>
            <IconButton href="#" sx={{ color: '#fff' }}><FaTwitter /></IconButton>
            <IconButton href="#" sx={{ color: '#fff' }}><FaGithub /></IconButton>
            <IconButton href="#" sx={{ color: '#fff' }}><FaLinkedin /></IconButton>
          </Box>
        </Box>

        {/* Newsletter / Subscribe */}
        <Box sx={{ flex: '1 1 250px' }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            Subscribe
          </Typography>
          <Box
            component="form"
            sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}
            onSubmit={(e) => e.preventDefault()}
          >
            <TextField
              variant="filled"
              size="small"
              placeholder="Your email"
              
              sx={{
                backgroundColor: '#fff',
                borderRadius: 1,
                
                input: { color: '#000' },
                flex: '1 1 150px',
              }}
            />
            <Button variant="contained" color="primary" type="submit">
              Subscribe
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Bottom copyright */}
      <Box sx={{ textAlign: 'center', mt: 4, borderTop: '1px solid #444', pt: 2 }}>
        <Typography variant="body2" color="gray">
          &copy; {new Date().getFullYear()} E-shop. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}

export default Footer;
