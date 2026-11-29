import "../styles.css";
import "./platform.css";
import PageLoader from "@/components/PageLoader";

export const metadata = {
  metadataBase: new URL("https://folowaz.live"),
  title: "Folowaz | Social media growth packages",
  description:
    "Social media growth packages for Facebook, Instagram, TikTok and YouTube. See the exact prices and start an order with mobile money.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
