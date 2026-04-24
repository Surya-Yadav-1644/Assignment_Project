export const metadata = {
  title: "User CRUD App",
  description: "Next.js CRUD Assignment",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}