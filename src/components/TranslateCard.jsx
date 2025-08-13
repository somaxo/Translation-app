import React, { useRef, useState } from "react";
import expandArrow from "../assets/images/Expand_down.svg";
import sound from "../assets/images/sound_max_fill.svg";
import copy from "../assets/images/Copy.svg";
import alfa from "../assets/images/Sort_alfa.svg";

const allLanguages = [
  { code: "fr", label: "French" },
  { code: "en", label: "English" },
  { code: "es", label: "Spanish" },
  { code: "de", label: "German" },
  { code: "it", label: "Italian" },
  // Add more if needed
];

const TranslateCard = ({
  inputText,
  setInputText,
  sourceLang,
  setSourceLang,
  fetchTranslation,
}) => {
  const selectRef = useRef(null);
  const [copied, setCopied] = useState(false);

  // Always visible: English + Spanish
  const visibleLanguages = allLanguages.filter((lang) =>
    ["en", "es"].includes(lang.code)
  );
  const dropdownLanguages = allLanguages.filter(
    (lang) => !["en", "es"].includes(lang.code)
  );

  const copyText = () => {
    navigator.clipboard.writeText(inputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const speakText = () => {
    const utterance = new SpeechSynthesisUtterance(inputText);
    utterance.lang = sourceLang === "auto" ? "en" : sourceLang;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="card-one bg-gray-800 text-white rounded-2xl">
      {/* Language field */}
      <div className="language-field flex gap-2 justify-center items-center">
        <span>Detect Language</span>

        {visibleLanguages.map((lang) => (
          <p
            key={lang.code}
            onClick={() => setSourceLang(lang.code)}
            className={`cursor-pointer ${
              sourceLang === lang.code ? "text-blue-400 font-bold" : ""
            }`}
          >
            {lang.label}
          </p>
        ))}

        {/* Dropdown */}
        <div className="flex justify-center items-center">
          <select
            ref={selectRef}
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value)}
            className={`bg-transparent outline-none cursor-pointer ${
              !visibleLanguages.some((l) => l.code === sourceLang)
                ? "text-blue-400 font-bold"
                : "text-white"
            }`}
          >
            {dropdownLanguages.map((lang) => (
              <option
                key={lang.code}
                value={lang.code}
                className="text-black" // options should stay readable
              >
                {lang.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Text area */}
      <div className="textarea border-t-1 border-t-gray-700 h-32 w-full md:h-52">
        <textarea
          value={inputText}
          onChange={(e) =>
            e.target.value.length <= 500 && setInputText(e.target.value)
          }
          className="w-full h-full bg-transparent outline-none resize-none"
        />
      </div>

      {/* Word count */}
      <div className="flex justify-end items-center text-xs">
        <p>{inputText.length}/500</p>
      </div>

      {/* Bottom icons */}
      <div className="bottom-icons grid grid-cols-2 justify-between items-center">
        <div className="relative flex justify-start items-center gap-2">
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
        <div className="flex justify-end">
          <button
            type="button"
            onClick={fetchTranslation}
            className="translate-btn flex justify-end items-center gap-1 bg-blue-700 border-[1px] border-gray-500 text-center rounded-lg font-semibold"
          >
            <img src={alfa} alt="translate alfa icon" />
            Translate
          </button>
        </div>
      </div>
    </div>
  );
};

export default TranslateCard;
