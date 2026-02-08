import { useState } from 'react';
import ValentineQuestion from './components/ValentineQuestion';
import ValentineSuccess from './components/ValentineSuccess';
import Footer from './components/Footer';

function App() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleYesClick = () => {
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 dark:from-pink-950 dark:via-rose-950 dark:to-red-950">
      <main className="flex-1 flex items-center justify-center p-4">
        {!showSuccess ? (
          <ValentineQuestion onYesClick={handleYesClick} />
        ) : (
          <ValentineSuccess />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
