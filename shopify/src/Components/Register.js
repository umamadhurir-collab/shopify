import React from 'react';
import { Typography, Box, Link, TextField, Button } from '@mui/material';

function Register({ openLogin }) {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" p={2}>
      <Box
        sx={{
          bgcolor: 'white',
          p: 4,
          borderRadius: 3,
       
          width: '100%',
          maxWidth: 400,
        }}
      >
        {/* Title */}
        <Typography variant="h5" fontWeight="600" textAlign="center" mb={3}>
          Sign Up
        </Typography>

        {/* Name field */}
        <Box mb={2}>
          <Typography mb={1}>Name</Typography>
          <TextField fullWidth placeholder="Enter your name" size="small" />
        </Box>

        {/* Email field */}
        <Box mb={2}>
          <Typography mb={1}>Email</Typography>
          <TextField fullWidth placeholder="Enter your email" size="small" />
        </Box>

        {/* Password field */}
        <Box mb={2}>
          <Typography mb={1}>Password</Typography>
          <TextField
            fullWidth
            placeholder="Enter your password"
            type="password"
            size="small"
          />
        </Box>

        {/* Submit button */}
        <Button variant="contained" color="primary" fullWidth>
          Sign Up
        </Button>

        {/* Switch to Login */}
        <Box display="flex" justifyContent="center" mt={2}>
          <Typography sx={{ lineHeight: 1, mt:0.5 }}>Already have an account?</Typography>
          <Link
            underline="hover"
            sx={{
              ml: 0.5,
              fontSize: '0.95rem',
              fontWeight: 500,
              color: 'primary.main',
              cursor: 'pointer',
              '&:hover': { color: 'primary.dark' },
            }}
            onClick={openLogin}
          >
            Login
          </Link>
        </Box>
      </Box>
    </Box>
  );
}

export default Register;
