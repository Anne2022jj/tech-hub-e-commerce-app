import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { Typography, Card, CardContent, CircularProgress } from "@mui/material";

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [productId]);

  if (loading) return <CircularProgress />;
  if (!product) return <Typography>No product found.</Typography>;

  return (
    <Card sx={{ maxWidth: 600, margin: "2rem auto", p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {product.title}
        </Typography>
        <img
          src={product.image}
          alt={product.title}
          style={{ maxWidth: "100%", height: "auto" }}
        />
        <Typography variant="body1" sx={{ mt: 2 }}>
          {product.description}
        </Typography>
        <Typography variant="h6" sx={{ mt: 2 }}>
          ${product.price}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Category: {product.category}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ProductDetail;
