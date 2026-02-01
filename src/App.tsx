import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import './styles/globals.css';
import './styles/theme.css';
import "./App.css"
function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="grow">
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;
