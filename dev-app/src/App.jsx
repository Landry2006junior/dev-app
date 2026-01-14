import React, { useState } from "react";
import RegisterForm from "./components/Register";
import LoginForm from "./components/Log in";
import "./index.css";

export default function App() {
  const [isRegistering, setIsRegistering] = useState(true);

  return (
    <div>
      {isRegistering ? (
        <RegisterForm switchToLogin={() => setIsRegistering(false)} />
      ) : (
        <LoginForm switchToRegister={() => setIsRegistering(true)} />
      )}
    </div>
  );
}
