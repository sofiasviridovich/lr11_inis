import type { AppProps } from "next/app";
import { Sofia_Sans } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/globals.css";

const sofiaSans = Sofia_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={sofiaSans.className}>
      <Component {...pageProps} />
    </div>
  );
}
