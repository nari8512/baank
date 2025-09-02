import React, { useState } from "react";
import { Box, Typography, TextField, Button, Checkbox, FormControlLabel, IconButton, Link } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function LoginScreen({ onBack, onForgotPassword, onRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f6f8fc",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative"
      }}
    >
      <IconButton
        sx={{ position: "absolute", left: 24, top: 60, zIndex: 1 }}
        onClick={onBack}
        aria-label="back"
      >
        <ArrowBackIcon sx={{ color: "#222" }} />
      </IconButton>

      <Box
        sx={{
          width: { xs: "95%", sm: 400 },
          bgcolor: "#fff",
          borderRadius: 3,
          pt: 4,
          pb: 4,
          px: 3,
          boxShadow: 2,
          marginTop: 8,
        }}
      >
        <Typography
          variant="h5"
          fontWeight={700}
          sx={{ mb: 3, color: "#0a0a0aff", textAlign: "center" }}
        >
          Welcome Back!
        </Typography>
        <Typography sx={{ fontWeight: 700, color: "#040404ff", mb: 1, mt: 1 }}>
          Email Address
        </Typography>
        <TextField
          fullWidth
          placeholder="Enter your email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          variant="outlined"
          size="medium"
          sx={{
            bgcolor: "#f6f8fc",
            borderRadius: 2,
            mb: 2,
            fontSize: 16
          }}
        />
        <Typography sx={{ fontWeight: 700, color: "#222", mb: 1 }}>
          Password
        </Typography>
        <TextField
          fullWidth
          placeholder="Enter your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          variant="outlined"
          size="medium"
          type="password"
          sx={{
            bgcolor: "#f6f8fc",
            borderRadius: 2,
            mb: 2,
            fontSize: 16
          }}
        />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={remember}
                onChange={() => setRemember(!remember)}
                sx={{
                  color: "#bbb",
                  "&.Mui-checked": { color: "#2563eb" }
                }}
              />
            }
            label={
              <Typography sx={{ color: "#090909ff", fontSize: 15 }}>
                Remember Me
              </Typography>
            }
          />
          <Link
            sx={{ color: "#2563eb", fontWeight: 700, fontSize: 15, cursor: "pointer" }}
            onClick={onForgotPassword}
            underline="none"
          >
            Forgot Password
          </Link>
        </Box>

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
            "&:hover": { bgcolor: "#174bb5" }
          }}
        >
          Log In
        </Button>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Typography sx={{ color: "#0a0a0aff", fontSize: 15, mr: 1 }}>
          New User?
        </Typography>
        <Link
          sx={{ color: "#2563eb", fontSize: 15, fontWeight: 700, cursor: "pointer" }}
          onClick={onRegister}
          underline="none"
        >
          Register
        </Link>
      </Box>
    </Box>
  );
}