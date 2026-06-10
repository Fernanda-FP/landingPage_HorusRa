
import { Header } from './components/Header';
import { Hero } from './sections/Hero';
import { Context } from './sections/Context';
import { Architecture } from './sections/Architecture';
import { Contact } from './sections/Contact';

function App() {
  return (
    <div className="font-sans text-gray-900 bg-white antialiased">
      <Header />
      <main>
        <Hero />
        <Context />
        <Architecture />
        <Contact />
      </main>
    </div>
  );
}

export default App;