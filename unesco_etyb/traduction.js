const div = document.createElement('div');
div.id = 'google_translate_element';
// au lieu de display none, on le cache proprement pour qu il s initialise
div.style.position = 'absolute';
div.style.left = '-9999px';
div.style.width = '1px';
div.style.height = '1px';
div.style.overflow = 'hidden';
document.body.appendChild(div);

window.googleTranslateElementInit = function() {
    new google.translate.TranslateElement({
        pageLanguage: 'fr', 
        includedLanguages: 'fr,en,hi', 
        autoDisplay: false
    }, 'google_translate_element');
};

const script = document.createElement('script');
script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
document.body.appendChild(script);

window.traduire = function(langue) {
    const select = document.querySelector('.goog-te-combo');
    if (select) {
        select.value = langue;
        select.dispatchEvent(new Event('change'));
    } else {
        console.log("le traducteur charge encore...");
    }
};