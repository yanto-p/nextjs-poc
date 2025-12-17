import type { AppProps } from "next/app";

import "./index.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  console.log("App component rendered");
  return <Component {...pageProps} />;
}
