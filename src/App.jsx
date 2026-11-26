import { useState } from 'react';
import Aurora from './components/reactbits/Aurora';
import ClickSpark from './components/reactbits/ClickSpark';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard!');
    } catch {
      showToast(email);
    }
  };

  const handleDownloadCv = () => {
    const link = document.createElement('a');
    link.href = '/Md_Israfil_Alam_CV.pdf';
    link.download = 'Md_Israfil_Alam_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading Md_Israfil_Alam_CV.pdf...');
  };

  return (
    <ClickSpark sparkColor="#a78bfa">
      <Aurora />
      <Navbar />

      <main>
        <Hero onDownloadCv={handleDownloadCv} />
        <About />
        <Skills />
        <Projects />
        <Resume onDownloadCv={handleDownloadCv} />
      </main>

      <Contact onCopyEmail={handleCopyEmail} onNotify={showToast} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-xl border border-violet-500/40 bg-[#121226] px-5 py-3 text-sm font-medium text-white shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </ClickSpark>
  );
}
