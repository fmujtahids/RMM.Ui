import { useState } from "react";
import Login from "../Components/Login";
import Register from "../Components/Register";

function Auth() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
      }}
    >
      {" "}
      {showLogin ? (
        <Login goToRegister={() => setShowLogin(false)} />
      ) : (
        <Register goToLogin={() => setShowLogin(true)} />
      )}
    </div>
  );
}

export default Auth;
