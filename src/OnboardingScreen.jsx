import React, { useState } from "react";
import { Box, Typography, Button } from "@mui/material";

// Import your illustrations
import img1 from "./assets/1st.jpg";
import img2 from "./assets/2nd.jpg";
import img3 from "./assets/3rd.jpg";

const slides = [
  {
    title: "Managing Your Money",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting",
    image: img1,
  },
  {
    title: "Pay All Of Your Monthly Bills",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting",
    image: img2,
    showSkip: true,
  },
  {
    title: "24/7 Support & Instant Alerts",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting",
    image: img3,
  },
];

export default function OnboardingScreen({ onFinish }) {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < slides.length - 1) setIndex(index + 1);
    else if (onFinish) onFinish();
  };

  const handleSkip = () => setIndex(slides.length - 1);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f9fafd",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* Skip Button only on second card, top right */}
      {slides[index].showSkip && (
        <Button
          variant="text"
          onClick={handleSkip}
          sx={{
            position: "absolute",
            top: 40,
            right: 30,
            fontWeight: "bold",
            color: "#0c0c0cff",
            zIndex: 1,
            fontSize: 16,
            textTransform: "none",
          }}
        >
          Skip
        </Button>
      )}

      <Box
        sx={{
          width: { xs: 220, sm: 340, md: 420 },
          height: { xs: 220, sm: 340, md: 420 },
          mb: 4,
          mt: 4,
          background: "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={slides[index].image}
          alt={slides[index].title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            backgroundColor: "transparent",
          }}
        />
      </Box>
      <Typography
        variant="h6"
        sx={{
          fontWeight: "bold",
          mb: 1,
          color: "#080808ff",
          textAlign: "center",
        }}
      >
        {slides[index].title}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "#0c0c0cff",
          mb: 3,
          textAlign: "center",
          px: 2,
        }}
      >
        {slides[index].description}
      </Typography>

      {/* Dots indicator */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          mb: 3,
          gap: "8px",
        }}
      >
        {slides.map((_, i) => (
          <Box
            key={i}
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              mx: "4px",
              backgroundColor: "#2563eb",
              opacity: i === index ? 0.8 : 0.24,
            }}
          />
        ))}
      </Box>

      <Button
        variant="contained"
        onClick={handleNext}
        sx={{
          width: 200,
          borderRadius: "25px",
          alignSelf: "center",
          bgcolor: "#2563eb",
          color: "#fff",
          fontWeight: 700,
          py: 1.5,
          fontSize: 16,
          textTransform: "none",
          boxShadow: "none",
          mb: 2,
          "&:hover": { bgcolor: "#174bb5" },
        }}
      >
        {index < slides.length - 1 ? "Next" : "Get Started"}
      </Button>
    </Box>
  );
}