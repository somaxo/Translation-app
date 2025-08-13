import React, { useRef, useState } from "react";
import expandArrow from "../assets/images/Expand_down.svg";
import sound from "../assets/images/sound_max_fill.svg";
import copy from "../assets/images/Copy.svg";
import swap from "../assets/images/Horizontal_top_left_main.svg";

const allLanguages = [
  { code: "fr", label: "French" },
  { code: "en", label: "English" },
  { code: "es", label: "Spanish" },
  { code: "de", label: "German" },
  { code: "it", label: "Italian" },
  // Add more if needed
];

const TranslatedCard = ({
  translatedText,
  targetLang,
  setTargetLang,
  swapLanguages,
  loading,
}) => {
  const selectRef = useRef(null);
  const [copied, setCopied] = useState(false);

  // Always visible: German + French + Italian
  const visibleLanguages = allLanguages.filter((lang) =>
    ["de", "fr"].includes(lang.code)
  );
  const dropdownLanguages = allLanguages.filter(
    (lang) => !["de", "fr"].includes(lang.code)
  );

  const copyText = () => {
    navigator.clipboard.writeText(translatedText || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const speakText = () => {
    const utterance = new SpeechSynthesisUtterance(translatedText);
    utterance.lang = targetLang;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="card-two bg-gray-800 w-72 text-white rounded-2xl">
      {/* Language field */}
      <div className="language-field-c2 flex justify-center items-center">
        <div className="languages-c2 flex  gap-4">
          {visibleLanguages.map((lang) => (
            <p
              key={lang.code}
              onClick={() => setTargetLang(lang.code)}
              className={`cursor-pointer ${
                targetLang === lang.code ? "text-blue-400 font-bold" : ""
              }`}
            >
              {lang.label}
            </p>
          ))}

          {/* Dropdown */}
          <div className="flex items-center">
            <select
              ref={selectRef}
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className={`bg-transparent outline-none cursor-pointer ${
                !visibleLanguages.some((l) => l.code === targetLang)
                  ? "text-blue-400 font-bold"
                  : "text-white"
              }`}
            >
              {dropdownLanguages.map((lang) => (
                <option
                  key={lang.code}
                  value={lang.code}
                  className="text-black"
                >
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <img src={swap} alt="" onClick={swapLanguages} />
          </div>
        </div>
      </div>

      {/* Text area */}
      <div className="textarea border-t-1 border-t-gray-700 h-32 w-full md:h-52">
        {loading ? (
          <p className="text-gray-400">Translating...</p>
        ) : (
          <p>{translatedText}</p>
        )}
      </div>

      {/* Bottom icons */}
      <div className="bottom-icons grid grid-cols-2 justify-between items-center">
        <div className="relative cs-card2 flex justify-start items-center gap-2">
          <img
            src={sound}
            alt="sound icon"
            onClick={speakText}
            className="sound-icon border-gray-600 border-2 rounded-lg"
          />
          <img
            src={copy}
            alt="copy icon"
            onClick={copyText}
            className="copy-icon border-gray-600 border-2 rounded-lg"
          />
          {copied && (
            <span className="absolute left-7/12 md:left-22 text-white text-xs">
              Copied!
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TranslatedCard;
