import React from "react";
import { Card, CardContent, CardMedia, Typography, Box, Button, Rating } from "@mui/material";
import { useDispatch } from "react-redux";
import { addToCart } from "../Features/cartSlice";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleClick = (e, product) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(addToCart(product));
    alert("Added");
  };

  return (
    <Link to={`/products/${product.id}`} state={{ product }} style={{ textDecoration: "none" }}>
      <Card
        sx={{
          maxWidth: 300,
          borderRadius: 3,
          boxShadow: 3,
          "&:hover": { boxShadow: 6 },
        }}
      >
        {/* Product Image */}
        <CardMedia
          component="img"
          image={product.image}
          alt={product.name}
          sx={{
            width: "100%",
            height: 250,
            objectFit: "contain",
            objectPosition: "top",
          }}
        />

        {/* Details Row */}
        <CardContent
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          {/* Name + Price */}
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              {product.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              ${product.price}
            </Typography>
          </Box>

          {/* Rating + Add to Cart */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Rating value={product.rating || 4} precision={0.5} size="small" readOnly />
            <Button
              onClick={(e) => handleClick(e, product)}
              variant="contained"
              size="small"
              sx={{
                backgroundColor: "#ff6f61",
                "&:hover": { backgroundColor: "#e55a4d" },
                borderRadius: 2,
                whiteSpace: "nowrap",
              }}
            >
              Add to Cart
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Link>
  );
}

export default ProductCard;
