function tieRakhi(){
    const t=document.getElementById("tieText");
    if(t)t.textContent="❤️ Rakhi successfully tied! Our bond is forever! ❤️";
    if(window.parent&&window.parent.createHearts)window.parent.createHearts();}