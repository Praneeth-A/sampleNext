import "@/styles/globals.css";
import { GlobalStateProvider } from "@/context/GlobalStateContext";

function MyApp({ Component, pageProps }) {
  return (
    <GlobalStateProvider>
      <Component {...pageProps} />
    </GlobalStateProvider>
  );
}

export default MyApp;
