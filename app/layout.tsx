import '@/assets/styles/globals.css';
import NavBar from '@/app/components/Navbar';
import Footer from './components/Footer';
export const metadata = {
  title: 'property pulse',
  keywords: "rental, property, real estate, houses",
  description: 'Find the perfect rental property',
}
const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html>
      <body>
        <NavBar />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>);
}

export default MainLayout;