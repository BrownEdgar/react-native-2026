import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "./globals.css";

export default function RootLayout() {
  useEffect(() => {
    const hide = () => void SplashScreen.hideAsync();
    hide();
    requestAnimationFrame(hide);
    const t = setTimeout(hide, 1500);
    return () => clearTimeout(t);
  }, []);

  return <Stack />;
}
