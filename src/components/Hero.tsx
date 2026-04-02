import Spline from '@splinetool/react-spline';
import { useState } from 'react';
import sceneFile from '../scene-clean.splinecode';

export const Hero = () => {
  const [splineLoaded, setSplineLoaded] = useState(false);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {!splineLoaded && (
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-black to-gray-900" />
      )}

      <div className="absolute inset-0 z-0">
        <Spline
          scene={sceneFile}
          onLoad={() => setSplineLoaded(true)}
        />
      </div>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-center space-y-4 px-4">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tight drop-shadow-2xl">
            
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide drop-shadow-lg">
            
          </p>
        </div>
      </div>

      {/* Feathered bottom edge transition to blend into About section */}
      <div className="absolute bottom-[-1px] left-0 w-full h-40 bg-gradient-to-t from-[#000000] to-transparent z-20 pointer-events-none" />
    </section>
  );
};
