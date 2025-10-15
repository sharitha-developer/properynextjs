import '@/assets/styles/globals.css';
export const metadata = {
  title: 'property pulse',
  keywords: "rental, property, real estate, houses",
  description: 'Find the perfect rental property',
}
const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html>
      <body>
        <main>
          Main
          {children}
        </main>
      </body>
    </html>);
}

export default MainLayout;