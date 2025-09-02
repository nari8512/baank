import React, { useState } from "react";
import { Box, Typography, TextField, Button, IconButton, Link } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function ForgotPasswordScreen({ onBack, onLogin, onVerify }) {
  const [email, setEmail] = useState('');

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f6f8fc",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <IconButton
        sx={{ position: "absolute", left: 24, top: 60, zIndex: 1 }}
        onClick={onBack}
        aria-label="back"
      >
        <ArrowBackIcon sx={{ color: "#030303ff" }} />
      </IconButton>
      <Typography
        variant="h5"
        fontWeight={700}
        sx={{
          mb: 4,
          color: "#0d0d0dff",
          mt: 10,
          textAlign: "center",
        }}
      >
        Forgot Password
      </Typography>
      <Box
        sx={{
          width: { xs: "95%", sm: 400 },
          bgcolor: "#fff",
          borderRadius: 3,
          px: 4,
          py: 4,
          boxShadow: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
        }}
      >
        <Typography
          sx={{
            fontWeight: 700,
            color: "#0c0c0cff",
            mb: 1,
            mt: 1,
          }}
        >
          Email Address
        </Typography>
        <TextField
          fullWidth
          placeholder="Enter email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          variant="outlined"
          sx={{
            bgcolor: "#f6f8fc",
            borderRadius: 2,
            mb: 3,
            fontSize: 16,
          }}
        />
        <Button
          variant="contained"
          fullWidth
          sx={{
            borderRadius: 25,
            mt: 1,
            height: 50,
            fontWeight: 700,
            bgcolor: "#2563eb",
            color: "#fff",
            fontSize: 16,
            textTransform: "none",
            boxShadow: "none",
            "&:hover": { bgcolor: "#174bb5" },
          }}
          onClick={onVerify}
        >
          Send Code
        </Button>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Typography sx={{ color: "#888", fontSize: 15, mr: 1 }}>
          Go Back To?
        </Typography>
        <Link
          sx={{
            color: "#2563eb",
            fontSize: 15,
            fontWeight: 700,
            cursor: "pointer",
            textDecoration: "none",
          }}
          onClick={onLogin}
          underline="none"
        >
          Log In
        </Link>
      </Box>
    </Box>
  );
}