var numberofbuttonns=document.querySelectorAll(".ego").length

for(var i=0; i<numberofbuttonns; i++){
    document.querySelectorAll(".ego")[i].addEventListener("click", handelclick);
function handelclick(){
    var buttoninnerHTML =this.innerHTML
    makesound(buttoninnerHTML);
};

}
document.addEventListener("keypress" ,function (event) {
    makesound(event.key);
});
 
    
 function makesound(key) {
switch (key) {
    case "A":
var audio=new Audio("sounds.html/button-pressed-38129.mp3");
audio.play();
        
        break;
        case"B":
var audio = new Audio("sounds.html/click-buttons-ui-menu-sounds-effects-button-7-203601.mp3");
audio.play();

break;
case"C":
var audio = new Audio("sounds.html/click-buttons-ui-menu-sounds-effects-button-13-205396.mp3");
audio.play();
break;
case"D":
var audio= new Audio("sounds.html/confirm-tap-394001.mp3");
audio.play();
break;
case"E":
var audio=new Audio("sounds.html/game-start-317318 (1).mp3");
audio.play();
break;
case"F":
var audio= new Audio("sounds.html/ui-button-click-5-327756.mp3");
audio.play();
break;
case"G":
var audio= new Audio("sounds.html/ui-pop-sound-316482.mp3");
audio.play();
break;

default: console.log(buttoninnerHTML)
}
 }

 function buttonanimation (touched){
    var activeButton= document.querySelector("."+ touched);

    activeButton.classList.add("slice");
      
    setTimeout(function() {
        activeButton.classList.remove("slice");}, 100);

    
 }
 
document.getElementsByTagName("h1")[0].style.color="red" 

document.getElementsByClassName("wagon")[0].style.color="white"
document.querySelector(".speed a").innerHTML="MARDOX"
document.querySelector("h1").innerHTML="RENCOZE FINE ART"




