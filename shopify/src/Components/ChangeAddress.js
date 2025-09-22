// import { Typography } from '@mui/material'
// import React from 'react'

// function ChangeAddress() {
//   return (
//     <div>
//         <Typography>Change Address</Typography>
//         <input  type='text' placeholder='address'/>
//         <div>
//             <button>Cancle</button>
//         <button>save address</button>
//         </div>
//     </div>
//   )
// }

// export default ChangeAddress

import React, { useState } from "react";
import { Typography, TextField, Box, Button } from "@mui/material";

function ChangeAddress({ setIsModalOpen,setAddress,address }) {
  const [newAddress, setNewAddress] = useState("");
const onSave=()=>{
    setAddress(newAddress)
    setIsModalOpen(false)
}

  return (
    <Box sx={{ p: 2 }}>
      {/* Title */}
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Change Address
      </Typography>

      {/* Input field */}
      <TextField
        fullWidth
        label="Enter new address"
        placeholder="123 Main Street"
        variant="outlined"
        value={newAddress}
        onChange={(e) => setNewAddress(e.target.value)}
        sx={{ mb: 3 }}
      />

      {/* Invoices section */}
      <Typography variant="subtitle1" gutterBottom fontWeight="500">
        Invoices will be sent to this address:
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 3, pl: 1 }}
      >
        {newAddress || "No address entered yet"}
      </Typography>

      {/* Action buttons */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
        <Button
          variant="outlined"
          color="error"
          onClick={()=>setIsModalOpen(false)}
          sx={{ borderRadius: 2 }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={onSave}
          sx={{ borderRadius: 2 }}
        >
          Save Address
        </Button>
      </Box>
    </Box>
  );
}

export default ChangeAddress;
