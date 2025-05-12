
import { useEffect, useState } from 'react';

const Index = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Set a short delay before starting the fade-in
    const timer = setTimeout(() => {
      setVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className={`transition-opacity duration-3000 ${visible ? 'opacity-100' : 'opacity-0'}`}>
        <img 
          src="/lovable-uploads/6f3478bf-b865-484a-90c4-65686cf02097.png" 
          alt="Aurum Africa Logo" 
          className="max-w-full md:max-w-lg lg:max-w-xl fade-in"
        />
      </div>
    </div>
  );
};

export default Index;
