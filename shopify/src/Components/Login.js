import {
  Typography,
  Box,
  Link,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Login({openSignUp}) {
    const navigate = useNavigate()
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // center vertically
        // light background
        p: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: 'white',
          p: 4,
          borderRadius: 3,
         
          width: '100%',
          maxWidth: 400, // form width
        }}
      >
        {/* Title */}
        <Typography variant="h5" fontWeight="600" textAlign="center" mb={3}>
          Login
        </Typography>

        {/* Name field */}
        <Box mb={2}>
          <Typography mb={1}>Name</Typography>
          <TextField
            fullWidth
            placeholder="Enter your name"
            variant="outlined"
            size="small"
          />
        </Box>

        {/* Email field */}
        <Box mb={2}>
          <Typography mb={1}>Email</Typography>
          <TextField
            fullWidth
            placeholder="Enter your email"
            variant="outlined"
            size="small"
          />
        </Box>

        {/* Remember me and Forgot Password row */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
          }}
        >
          <FormControlLabel control={<Checkbox />} label="Remember me" />
          <Link
            href="#"
            underline="hover"
            sx={{
              fontSize: '0.9rem',
              color: 'primary.main',
              cursor: 'pointer',
              '&:hover': { color: 'primary.dark' },
            }}
          >
            Forgot Password?
          </Link>
        </Box>

        {/* Login button */}
        <Button variant="contained" color="primary" fullWidth sx={{ mb: 3 }}>
          Login
        </Button>
        {/* Signup section inline */}
        <Box display="flex" justifyContent="center" mt={2}>
          <Box display="inline-flex" alignItems="center" gap={0.5}>
            <Typography
             
              sx={{ lineHeight: 1, display: 'inline-flex', mt:0.5 }}
            >
              Don't have an account?
            </Typography>
            <Link
              href="#"
              underline="hover"
              sx={{
                fontSize: '0.95rem',
                fontWeight: 500,
                display: 'inline-flex',
                lineHeight: 1,
                color: 'primary.main',
                cursor: 'pointer',
                '&:hover': { color: 'primary.dark' },
              }}
              onClick={openSignUp}
            >
              Sign Up
            </Link>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Login;
