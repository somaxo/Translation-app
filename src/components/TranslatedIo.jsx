import React, { useState, useEffect } from "react";
import logo from "../assets/images/logo.svg";
import TranslateCard from "./TranslateCard";
import TranslatedCard from "./TranslatedCard";


const TranslatedIo = () => {
  const [inputText, setInputText] = useState("Hello, how are you?");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("fr");
  const [loading, setLoading] = useState(false);

  // Fetch translation from API
  const fetchTranslation = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          inputText
        )}&langpair=${sourceLang}|${targetLang}`
      );
      const data = await res.json();
      setTranslatedText(data.responseData.translatedText);
    } catch (error) {
      console.error("Translation error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Swap source and target languages
  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);

    // Swap the text areas
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  // Default translation on load
  useEffect(() => {
    fetchTranslation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="bg-img flex justify-center items-center">
        <img src={logo} alt="logo" className="" />
      </div>
      <div className="card-container flex flex-col justify-center items-center gap-18">
        <TranslateCard
          inputText={inputText}
          setInputText={setInputText}
          sourceLang={sourceLang}
          setSourceLang={setSourceLang}
          targetLang={targetLang}
          fetchTranslation={fetchTranslation}
        />
        <TranslatedCard
          translatedText={translatedText}
          targetLang={targetLang}
          setTargetLang={setTargetLang}
          swapLanguages={swapLanguages}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default TranslatedIo;
