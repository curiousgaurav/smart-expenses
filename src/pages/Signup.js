import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { motion } from "framer-motion";
import { auth } from "../firebase";
import "./Signup.css"; // Import the CSS file

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("🎉 User created successfully!");
      setEmail("");
      setPassword("");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="signup-box"
      >
        <motion.h2
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
          className="signup-title"
        >
          ✨ Create Your Account
        </motion.h2>

        <form onSubmit={handleSignup} className="signup-form">
          <motion.input
            whileFocus={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="signup-input"
            required
          />

          <motion.input
            whileFocus={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="signup-input"
            required
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
            type="submit"
            disabled={loading}
            className="signup-button"
          >
            {loading ? "Creating..." : "Sign Up"}
          </motion.button>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="signup-text"
        >
          Already have an account?{" "}
          <a href="/login" className="signup-link">
            Log In
          </a>
        </motion.p>
      </motion.div>
    </div>
  );
}

export default Signup;
