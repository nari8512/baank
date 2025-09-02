import React from "react";
import { Box, Typography } from "@mui/material";
import logo from "./assets/logo.jpg"; // Use logo.png or logo.jpg if you prefer

export default function SplashScreen() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#2563eb",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 8,
      }}
    >
      <img
        src={logo}
        alt="Logo"
        style={{
          width: 100,
          height: 100,
          marginBottom: 24,
          borderRadius: 16,
          background: "transparent"
        }}
      />
      <Typography
        variant="h4"
        fontWeight={700}
        color="#fff"
        sx={{ letterSpacing: 2, mt: 2, mb: 2 }}
      >
        FCL BAANK
      </Typography>
    </Box>
  );
}