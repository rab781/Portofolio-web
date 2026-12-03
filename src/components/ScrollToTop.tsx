'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const SHOW_AFTER_PX = 450;

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // While hidden the button is out of the tab order and the accessibility tree (invisible)
  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`group fixed bottom-8 right-8 z-40 p-3 bg-white text-ink rounded-full shadow-lg hover:bg-sun focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink flex items-center justify-center transition-[opacity,scale,visibility,background-color] duration-300 ease-pop ${
        visible ? 'visible opacity-100 scale-100' : 'invisible opacity-0 scale-75'
      }`}
      aria-label="Scroll to top"
      title="Scroll to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp className="w-6 h-6 transition-transform duration-300 ease-pop group-hover:-translate-y-0.5" aria-hidden="true" />
    </button>
  );
}
