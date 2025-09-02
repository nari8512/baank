import React, { useRef, useState, useEffect } from "react";
import { Box, Typography, TextField, Button, IconButton } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function VerifyAccountScreen({ onBack }) {
  const [code, setCode] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(15);
  const inputs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (e, idx) => {
    const text = e.target.value;
    if (/^[0-9]?$/.test(text)) {
      const newCode = [...code];
      newCode[idx] = text;
      setCode(newCode);
      if (text && idx < 3) {
        inputs.current[idx + 1]?.focus();
      }
    }
  };

  const handleResend = () => {
    setTimer(15);
    setCode(["", "", "", ""]);
    inputs.current[0]?.focus();
    // Add resend logic here if needed
  };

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
        <ArrowBackIcon sx={{ color: "#222" }} />
      </IconButton>
      <Typography
        variant="h5"
        fontWeight={700}
        sx={{
          mb: 4,
          color: "#222",
          mt: 10,
          textAlign: "center",
        }}
      >
        Verify Account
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
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            mb: 2,
          }}
        >
          {code.map((digit, idx) => (
            <TextField
              key={idx}
              inputRef={el => (inputs.current[idx] = el)}
              value={digit}
              onChange={e => handleChange(e, idx)}
              inputProps={{
                maxLength: 1,
                style: {
                  textAlign: "center",
                  fontSize: 22,
                  fontWeight: "bold",
                  color: "#fff", // Text color white for contrast
                  backgroundColor: "#585858ff", // Black box
                  width: 48,
                  height: 48,
                  borderRadius: 10,
                  margin: "0 8px",
                },
                type: "tel",
                autoFocus: idx === 0,
              }}
              sx={{
                width: 48,
                height: 48,
                mx: 1,
                borderRadius: 2,
                bgcolor: "#5c5a5aff", // Black box
                input: {
                  textAlign: "center",
                  fontSize: 22,
                  fontWeight: "bold",
                  color: "#fff", // Text color white for contrast
                  backgroundColor: "#8a8888ff", // Black box
                  padding: 0,
                },
                "& fieldset": { borderWidth: 1, borderColor: "#474646ff", borderRadius: "10px" }, // Black border
              }}
              variant="outlined"
            />
          ))}
        </Box>
        <Typography
          sx={{
            color: "#888",
            fontSize: 15,
            mb: 3,
            textAlign: "center",
          }}
        >
          Resend Code In{" "}
          <span style={{ color: "#2563eb", fontWeight: "bold" }}>
            {timer > 0 ? `${timer} Sec.` : ""}
          </span>
        </Typography>
        {timer === 0 && (
          <Button
            variant="text"
            onClick={handleResend}
            sx={{ color: "#2563eb", fontWeight: 700, mt: -2, mb: 2 }}
          >
            Resend Code
          </Button>
        )}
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
          onClick={() => {
            // handle verify logic here
          }}
        >
          Verify
        </Button>
      </Box>
    </Box>
  );
}