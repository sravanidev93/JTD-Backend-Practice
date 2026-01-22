import { BASE_AUTH_URL, END_POINTS } from "../common";
import "../index.css";

// Environment variables
const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_REDIRECT_URI;

// Storage keys
const STORAGE_KEYS = {
  ACCESS_TOKEN: "ACCESS_TOKEN",
  REFRESH_TOKEN: "REFRESH_TOKEN",
  TOKEN_TYPE: "TOKEN_TYPE",
  EXPIRES_IN: "EXPIRES_IN",
  CODE_VERIFIER: "code_verifier",
};

// Validate CLIENT_ID
if (!CLIENT_ID) {
  throw new Error("Client ID is missing. Check your environment variables.");
}

// Function to fetch token from Spotify API
const getToken = async (code) => {
  const codeVerifier = localStorage.getItem(STORAGE_KEYS.CODE_VERIFIER);

  if (!codeVerifier) {
    throw new Error("Code verifier is missing from local storage.");
  }

  const payload = {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT_URI,
      code_verifier: codeVerifier,
    }),
  };

  const response = await fetch("https://accounts.spotify.com/api/token", payload);

  if (!response.ok) {
    const error = await response.json();
    console.error("Token API error:", error);
    throw new Error(
      `Token fetch failed: ${error.error_description || error.error}`
    );
  }

  return response.json();
};

// Function to save token details in localStorage
const saveTokenToLocalStorage = (token) => {
  const { access_token, expires_in, token_type, refresh_token } = token;

  // Save tokens and expiration time
  localStorage.setItem("ACCESS_TOKEN", access_token);
  localStorage.setItem("REFRESH_TOKEN", refresh_token);
  localStorage.setItem("EXPIRES_IN", Date.now() + expires_in * 1000);
  localStorage.setItem("TOKEN_TYPE", token_type);

  console.log("Token saved to local storage:", {
    access_token,
    expires_in,
    token_type,
  });
};

// Utility functions
const generateRandomString = (length) => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const values = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(values)
    .map((val) => chars[val % chars.length])
    .join("");
};

const sha256 = async (plain) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return crypto.subtle.digest("SHA-256", data);
};

const base64encode = (input) => {
  return btoa(String.fromCharCode(...new Uint8Array(input)))
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
};

// Function to handle Spotify login
async function loginToSpotify() {
  const codeVerifier = generateRandomString(64);
  const hashed = await sha256(codeVerifier);
  const codeChallenge = base64encode(hashed);

  const scope = "user-read-private user-read-email";
  const authUrl = new URL("https://accounts.spotify.com/authorize");

  localStorage.setItem(STORAGE_KEYS.CODE_VERIFIER, codeVerifier);

  const params = {
    response_type: "code",
    client_id: CLIENT_ID,
    scope,
    code_challenge_method: "S256",
    code_challenge: codeChallenge,
    redirect_uri: REDIRECT_URI,
  };

  authUrl.search = new URLSearchParams(params).toString();
  console.log("Redirecting to Spotify auth URL:", authUrl.toString());
  window.location.href = authUrl.toString();
}

// Main DOM Content Loaded Event
document.addEventListener("DOMContentLoaded", () => {
  const loginContainer = document.getElementById("login-container");

  // Render the login UI
  loginContainer.innerHTML = `
    <article class="max-w-sm bg-secondary p-4 flex flex-col gap-4 rounded-md justify-between">
      <header class="flex gap-2 flex-col items-center justify-center">
        <img src="/spotify-logo.svg" class="h-8 w-8" alt="Spotify logo" />
        <h1 class="text-xl">Login to Spotify</h1>
      </header>
      <button id="login-button" class="rounded-xl p-2 font-bold bg-spotify-green">
        Login
      </button>
    </article>
  `;

  const loginButton = document.getElementById("login-button");
  if (loginButton) {
    loginButton.addEventListener("click", loginToSpotify);
  }

  // Check for authorization code in the URL
  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get("code");

  if (code) {
    (async () => {
      try {
        console.log("Authorization code received:", code);
        const token = await getToken(code);
        console.log(token);
        saveTokenToLocalStorage(token);

        // Clean up URL by removing the code parameter
        urlParams.delete("code");
        window.history.replaceState({}, "", window.location.pathname);

        // Redirect to the home page or another page
        window.location.href = "/";
      } catch (error) {
        console.error("Error during token handling:", error);
        alert("Failed to log in. Please try again.");
      }
    })();
  }
});
