import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDXpu2QF0oLoX9z_Sm5Ymow8VmoqMqlFqA",
  authDomain: "chitledger.firebaseapp.com",
  projectId: "chitledger",
  storageBucket: "chitledger.firebasestorage.app",
  messagingSenderId: "317441032251",
  appId: "1:317441032251:web:f76fbd9eea17070da91c1e",
  measurementId: "G-BT5VPH3SST",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// For React Native, we'll use a different approach
// We'll create a mock reCAPTCHA verifier that works with React Native
export const getRecaptchaVerifier = () => {
  // Return a mock reCAPTCHA verifier for React Native
  return {
    render: () => Promise.resolve(),
    clear: () => {},
    verify: () => Promise.resolve(),
  };
};

export const clearRecaptchaVerifier = () => {
  // Mock cleanup - no actual cleanup needed
};
