import React, { useState, useEffect } from "react";
import "../css/style.css";
import speaking from "../img/icon-img/microphone.png";
import reading from "../img/icon-img/reading.png";
import listening from "../img/icon-img/listening.png";
import writing from "../img/icon-img/writing.png";

const IELTSharp = () => {
  const words = ["Listening", "Reading", "Writing", "Speaking"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentWord = words[currentWordIndex];

    if (charIndex < currentWord.length) {
      // harflar birinma-birin chiqadi
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + currentWord[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 150); // tezlik (ms)
      return () => clearTimeout(timeout);
    } else {
      // to‘liq so‘z yozilgandan keyin biroz kutib o‘chirish
      const timeout = setTimeout(() => {
        setDisplayedText("");
        setCharIndex(0);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, currentWordIndex, words]);

  return (
    <section className="w-full max-w-7xl mx-auto px-5">
      <div className="relative">
        <img
          className="border border-transparent p-2 rounded-full mt-5 shadow-2xl shadow-white absolute top-[260px] left-11 -rotate-45 hover:shadow-[#339af0]"
          src={speaking}
          alt="Speaking"
        />
        <img
          className="border border-transparent p-2 rounded-full mt-5 shadow-2xl shadow-white absolute bottom-10 left-11 -rotate-45 hover:shadow-[#339af0] hover:transition-all hover:duration-200"
          src={reading}
          alt="Reading"
        />
        <img
          className="border border-transparent p-2 rounded-full mt-5 shadow-2xl shadow-white absolute right-[86px] top-[260px] rotate-45 hover:shadow-[#339af0]"
          src={listening}
          alt="Listening"
        />
        <img
          className="border border-transparent p-2 rounded-full mt-5 shadow-2xl shadow-white absolute right-[86px] bottom-10 rotate-45 hover:shadow-[#339af0]"
          src={writing}
          alt="Writing"
        />
      </div>

      <h1 className="text-9xl font-semibold text-center mt-40 relative">
        IELTS
      </h1>
      <p className="text-center font-semibold text-xs text-white">
        English for International Opportunity
      </p>
      <p className="text-center text-8xl text-white/35 mb-20 mt-10">
        Are You Ready
      </p>

      {/* Typing Animation Text */}
      <p className="text-center border w-full max-w-xs mx-auto py-3 px-2 rounded-md text-lg font-semibold">
        : {displayedText} 
      </p>
    </section>
  );
};

export default IELTSharp;
