const URLParam = window.location.search;
const searchParams = new URLSearchParams(URLParam);
const URLGame = searchParams.get("game");
const ScriptLoad = new Event("")
const canvas = document.getElementById("channel").getContext("2d");

//load blurb
let slot = document.getElementById("blurb-box");
slot.setAttribute("w3-include-html", URLGame + "/blurb.html");
if(searchParams.has("game")){
  slot.innerHTML = '';
  parseHTML();
}

//load game
let scripts = document.getElementById("scripts");
if(searchParams.has("game")){
  let xhttp2 = new XMLHttpRequest();
  xhttp2.onreadystatechange = function() {
    if (this.readyState == 4) {
      if (this.status == 200) {
        let gameFunct = new Function(this.response);
        gameFunct();
      }
      if (this.status == 404) {console.log("ERR: script fetch failed")}
    }
  }
  xhttp2.open("GET", URLGame+'/main.js', true);
  xhttp2.send();
}


function parseHTML() {
  let  file, xhttp;

    file = slot.getAttribute("w3-include-html");
    if (file) {
      /* Make an HTTP request using the attribute value as the file name: */
      xhttp = new XMLHttpRequest();
      xhttp.onreadystatechange = function() {
        if (this.readyState == 4) {
          if (this.status == 200) {slot.innerHTML = this.responseText;}
          if (this.status == 404) {slot.innerHTML = "Page not found.";}
        
          slot.removeAttribute("w3-include-html");
        }
      }
      xhttp.open("GET", file, true);
      xhttp.send();
      /* Exit the function: */
      return;
    }
}