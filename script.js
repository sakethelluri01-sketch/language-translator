async function translateText() {
  const inputText = document.getElementById("inputText").value;
  const sourceLang = document.getElementById("sourceLang").value;
  const targetLang = document.getElementById("targetLang").value;
  const outputText = document.getElementById("outputText");

  if (inputText.trim() === "") {
    outputText.innerText = "Please enter some text to translate.";
    return;
  }

  outputText.innerText = "Translating...";

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${sourceLang}|${targetLang}`;

    const response = await fetch(url);
    const data = await response.json();

    outputText.innerText = data.responseData.translatedText;
  } catch (error) {
    outputText.innerText = "Something went wrong. Please try again.";
  }
}

function copyText() {
  const outputText = document.getElementById("outputText").innerText;

  navigator.clipboard.writeText(outputText);
  alert("Translated text copied!");
}