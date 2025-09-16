export const metadata = {
  title: 'Cookie Storage App',
  description: 'An app to store and display cookies with timestamps',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
