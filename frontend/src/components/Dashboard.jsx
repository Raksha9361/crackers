import React, { useEffect, useState } from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import API from "../api/api";

const Dashboard = () => {
  const [counts, setCounts] = useState({ products: 0, categories: 0, orders: 0, contacts: 0, blogs: 0 });

  useEffect(() => {
    Promise.all([
      API.get("/products"),
      API.get("/categories"),
      API.get("/orders"),
      API.get("/contacts"),
      API.get("/blogs")
    ])
    .then(([products, categories, orders, contacts, blogs]) => {
      setCounts({
        products: products.data.length,
        categories: categories.data.length,
        orders: orders.data.length,
        contacts: contacts.data.length,
        blogs: blogs.data.length
      });
    })
    .catch(err => console.error(err));
  }, []);

  return (
    <Grid container spacing={2}>
      {Object.keys(counts).map((key) => (
        <Grid item xs={12} sm={6} md={2.4} key={key}>
          <Card>
            <CardContent>
              <Typography variant="h6" component="div">{key.toUpperCase()}</Typography>
              <Typography variant="h4">{counts[key]}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Dashboard;
