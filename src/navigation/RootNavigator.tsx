import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { AuthNavigator } from "./AuthNavigator";
import { MainNavigator } from "./MainNavigator";
import { useAuthContext } from "../context/AuthContext";

export const RootNavigator: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuthContext();

  console.log(
    "RootNavigator - isAuthenticated:",
    isAuthenticated,
    "isLoading:",
    isLoading
  );

  if (isLoading) {
    return <LoadingSpinner message="Initializing app..." />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};
