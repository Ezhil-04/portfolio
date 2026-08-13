'use client';

import Lottie from 'lottie-react';
import animationData from '@/data/confetti.json';

interface BentoGridLottieProps {
  copied: boolean;
}

const BentoGridLottie = ({ copied }: BentoGridLottieProps) => {
  return (
    <button
      tabIndex={-1}
      className="pointer-events-none absolute -bottom-5 right-0 cursor-default"
    >
      {copied && (
        <Lottie
          animationData={animationData}
          loop={true}
          autoplay={true}
          className="h-32 w-32"
        />
      )}
    </button>
  );
};

export default BentoGridLottie;