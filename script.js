const playBothBtn = document.querySelector('#play-both-button'); 
const playBothBtnTwo = document.querySelector('#play-both-button-two');
//we use const instead of let simply because the button wont change, it will always be this button, however, let will work the same way 
let videoOne = document.querySelector("#video-one");
let audioOne = document.querySelector("#audio-one");
let videoTwo = document.querySelector("#video-one-Two");
let audioTwo = document.querySelector("#audio-one-Two");
//we also save the video and audio into variables here so that we can affect them later

playBothBtn.addEventListener("click",function(){
  console.log("both button has been clicked ( ^ _ ^ )");
});