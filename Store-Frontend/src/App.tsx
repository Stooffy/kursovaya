import Header from '@/widgets/header/ui/Header';
import Footer from '@/widgets/footer/ui/Footer';
import { AppRouterProvider } from '@/app/providers/AppRouterProvider';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="app-main">
        <AppRouterProvider />
      </main>
      <Footer />
    </div>
  );
}

export default App;
