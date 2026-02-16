export const metadata = {
  title: "Josh Howard | Work & Case Studies",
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
