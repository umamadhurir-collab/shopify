import React from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Card, CardMedia, Button, IconButton } from "@mui/material";
import { addToCart, incQuantity, decQuantity } from "../Features/cartSlice";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products.products);
  const cartProducts = useSelector((state) => state.cart.products);

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <Typography variant="h6" sx={{ textAlign: "center", mt: 4 }}>
        Product not found
      </Typography>
    );
  }

  // Get the current quantity of this product in cart
  const cartItem = cartProducts.find((p) => p.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleInc = () => {
  if (quantity === 0) {
    dispatch(addToCart(product)); // add item first if not in cart
  } else {
    dispatch(incQuantity(product.id));
  }
};

  const handleDec = () => {
    dispatch(decQuantity(product.id));
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
      <Card
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          maxWidth: 600,
          borderRadius: 3,
          boxShadow: 4,
          p: 3,
          gap: 3,
        }}
      >
        {/* Product Image */}
        <CardMedia
          component="img"
          image={product.image}
          alt={product.name}
          sx={{
            width: { xs: "80%", md: "40%" },
            height: 400,
            objectFit: "contain",
            borderRadius: 2,
            mr: 2,
          }}
        />

        {/* Product Info */}
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2, mt: 10 }}>
          <Typography variant="h4" fontWeight="bold">
            {product.name}
          </Typography>
          <Typography variant="h6" color="text.secondary">
            ${product.price}
          </Typography>
          <Typography variant="body1" color="text.primary">
            {product.description || "No description available"}
          </Typography>

          {/* Quantity Controls */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 2 }}>
            <IconButton
              onClick={handleDec}
              disabled={quantity === 0}
              color="primary"
            >
              <RemoveIcon />
            </IconButton>

            <Typography variant="h6">{quantity}</Typography>

            <IconButton onClick={handleInc} color="primary">
              <AddIcon />
            </IconButton>
          </Box>

          {/* Show Add to Cart button only if quantity is 0 */}
          {quantity === 0 && (
            <Button
              variant="contained"
              color="primary"
              onClick={handleAddToCart}
              sx={{ mt: 2, width: "200px" }}
            >
              Add to Cart
            </Button>
          )}
        </Box>
      </Card>
    </Box>
  );
}

export default ProductDetail;
