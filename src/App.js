import React, { useState, useEffect } from "react";
import SplashScreen from "./SplashScreen";
import OnboardingScreen from "./OnboardingScreen";
import LoginScreen from "./LoginScreen";
import ForgotPasswordScreen from "./ForgotPasswordScreen";
import VerifyAccountScreen from "./VerifyAccountScreen";

function App() {
  const [screen, setScreen] = useState("splash");

  useEffect(() => {
    if (screen === "splash") {
      const timer = setTimeout(() => setScreen("onboarding"), 2000);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  if (screen === "splash") {
    return <SplashScreen />;
  }

  if (screen === "onboarding") {
    return <OnboardingScreen onFinish={() => setScreen("login")} />;
  }

  if (screen === "login") {
    return (
      <LoginScreen
        onBack={() => setScreen("onboarding")}
        onForgotPassword={() => setScreen("forgot")}
        // Remove register prop
      />
    );
  }

  if (screen === "forgot") {
    return (
      <ForgotPasswordScreen
        onBack={() => setScreen("login")}
        onLogin={() => setScreen("login")}
        onVerify={() => setScreen("verify")}
      />
    );
  }

  if (screen === "verify") {
    return <VerifyAccountScreen onBack={() => setScreen("forgot")} />;
  }

  return null;
}

export default App;