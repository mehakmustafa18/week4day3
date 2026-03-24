import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Epic Games Store",
  description: "Your gateway to thousands of games",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="wraper">
          <Navbar />
          <div className="main-content">{children}</div>
        </div>
      </body>
    </html>
  );
}
