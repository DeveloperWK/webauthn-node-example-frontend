import React, { useEffect, useState } from "react";
import styles from "./App.module.css";
import {
  browserSupportsWebAuthn,
  startRegistration,
  startAuthentication,
} from "@simplewebauthn/browser";
import axios from "axios";

const API = "http://localhost:4000";

export default function App() {
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [webAuthnSupported, setWebAuthnSupported] = useState(true);

  useEffect(() => {
    const isSupported = browserSupportsWebAuthn();
    setWebAuthnSupported(isSupported);
    if (!isSupported) {
      setStatus("❌ Passkeys not supported in this browser.");
    }
  }, []);

  const register = async () => {
    if (!webAuthnSupported) {
      setStatus("❌ Passkeys not supported in this browser.");
      return;
    }

    if (!username.trim()) {
      setStatus("❌ Please enter a username");
      return;
    }

    setStatus("🔄 Registering...");
    setLoading(true);
    try {
      const { data: options } = await axios.get(
        `${API}/generate-registration-options`,
        {
          params: { username },
          withCredentials: true,
        },
      );

      const attResp = await startRegistration(options);

      const { data: verification } = await axios.post(
        `${API}/verify-registration`,
        { attestationResponse: attResp },
        { withCredentials: true },
      );

      setStatus(
        verification?.verified
          ? "✅ Registration successful"
          : "❌ Registration failed",
      );
    } catch (e) {
      console.error("Registration error:", e);
      setStatus(`❌ ${e.response?.data?.error || "Registration error"}`);
    } finally {
      setLoading(false);
    }
  };

  const login = async () => {
    if (!webAuthnSupported) {
      setStatus("❌ Passkeys not supported in this browser.");
      return;
    }

    if (!username.trim()) {
      setStatus("❌ Please enter a username");
      return;
    }

    setStatus("🔄 Authenticating...");
    setLoading(true);
    try {
      const { data } = await axios.get(
        `${API}/generate-authentication-options`,
        { withCredentials: true },
      );

      const options = data.options;

      if (!options || !options.allowCredentials) {
        return setStatus("❌ Invalid authentication options received");
      }

      const assertionResp = await startAuthentication(options);

      const { data: verification } = await axios.post(
        `${API}/verify-authentication`,
        { username, assertionResponse: assertionResp },
        { withCredentials: true },
      );

      setStatus(
        verification?.verified ? "✅ Login successful" : "❌ Login failed",
      );
    } catch (e) {
      console.error("Login error:", e);
      setStatus(`❌ ${e.response?.data?.error || "Authentication error"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h2 className={styles.heading}>🔐 FIDO2 Passkey Login</h2>

        <div
          className={`${styles.supportStatus} ${
            webAuthnSupported ? styles.supported : styles.unsupported
          }`}
        >
          {webAuthnSupported
            ? "✅ Passkeys supported on this device"
            : "❌ Passkeys not supported"}
        </div>

        <input
          className={styles.input}
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <div className={styles.buttons}>
          <button
            className={`${styles.btn} ${styles.registerBtn}`}
            onClick={register}
            disabled={loading}
          >
            {loading ? "Processing..." : "Register"}
          </button>

          <button
            className={`${styles.btn} ${styles.loginBtn}`}
            onClick={login}
            disabled={loading}
          >
            {loading ? "Processing..." : "Login"}
          </button>
        </div>

        {status && (
          <p
            className={styles.status}
            style={{ color: status.includes("✅") ? "green" : "red" }}
          >
            {status}
          </p>
        )}
      </div>
    </div>
  );
}
