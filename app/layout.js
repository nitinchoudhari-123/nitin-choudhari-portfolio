import "./globals.css";

export const metadata = {
  title: "Nitin Choudhari | Academic Portfolio",
  description: "Professional portfolio of Nitin Choudhari, Dean – Students Welfare.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}