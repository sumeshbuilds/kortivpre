import './globals.css';
import Navbar from '@/components/Navbar'; // Adjust path if not using absolute imports

export const metadata = {
  title: 'Kortiv AI',
  description: "Building Odisha's first AI layer, in public.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth"> 
      {/* "dark" class ensures dark mode is the default state on first load */}
      <body className="bg-white text-neutral-900 transition-colors duration-300 dark:bg-neutral-950 dark:text-neutral-50 antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}