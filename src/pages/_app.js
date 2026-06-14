import GlobalStyles from "@/styles/GlobalStyles";
import "antd/dist/reset.css";

export default function App({ Component, pageProps }) {
  return (
    <>
      <GlobalStyles />
      <Component {...pageProps} />
    </>
  );
}