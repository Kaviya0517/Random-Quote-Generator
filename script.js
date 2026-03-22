async function getQuote(){
    document.getElementById('quote').innerText = "Loading...";
    document.getElementById('author').innerText = "";

    try {
        const response = await fetch('https://dummyjson.com/quotes/random');
        const data = await response.json();

        document.getElementById('quote').innerText = data.quote;
        document.getElementById('author').innerText = "-" + data.author;
    } catch (error) {
        document.getElementById('quote').innerText = "Failed to load quote 😢";
          document.getElementById('author').innerText = "";
    }

}
function copyquote() {
    const quote = document.getElementById('quote').innerText;
    const author = document.getElementById('author').innerText;

    navigator.clipboard.writeText(quote + " " + author);

    const btn = document.querySelectorAll("button")[1]; 
    btn.innerText = "Copied! ✅";

    setTimeout(() => {
        btn.innerText = "Copy Quote";
    }, 1500);
}

function speakQuote() {


    speechSynthesis.cancel();

    const text = document.getElementById("quote").innerText;


    const speech = new SpeechSynthesisUtterance(text);

    speech.rate = 1;  
    speech.pitch = 1;  
    speech.volume = 1; 

    const voices = speechSynthesis.getVoices();

    if (voices.length > 0) {
        speech.voice = voices[0];
    }

    speechSynthesis.speak(speech);
}

function stopSpeech() {
    speechSynthesis.cancel();
}


getQuote();
