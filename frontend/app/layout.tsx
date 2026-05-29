// frontend/app/layout.tsx
import Navbar from '@/components/Navbar';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black antialiased">
        <Navbar />
        {/* We add a padding-top so the content isn't hidden under the fixed nav */}
        <div className="pt-20"> 
          {children}
        </div>
      </body>
    </html>
  );
}