export const metadata = {
  title: "Josh Howard — Reel",
  description: "Selected work by Josh Howard",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
