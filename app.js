// app.js
import { showui,list} from "./ui.js";

let playlist = [
    "songs/Adaavadi.mp3",
    "songs/Aura 10.mp3",
    "songs/Karuppa.mp3"
];

let currenTrack = 0;

let audio = document.getElementById("audio");
let details = document.getElementById("details");
let tracks=document.getElementById("container");


export function loadtrack(index) {

    if (index < 0) {
        index = playlist.length - 1;
    }

    if (index >= playlist.length) {
        index = 0;
    }

    currenTrack = index;
    let songs=document.querySelectorAll(".song");
    songs.forEach(function(song){
        song.classList.remove("active");
    });
    

    audio.src = playlist[currenTrack];


    details.innerHTML = "";

    let h = showui(currenTrack);
    

    details.appendChild(h);
    
    
    audio.play();
    songs[currenTrack].classList.add("active");
}

document.getElementById("next")
.addEventListener("click", function () {

    loadtrack(currenTrack + 1);

});

document.getElementById("prev")
.addEventListener("click", function () {

    loadtrack(currenTrack - 1);

});

// first song load

audio.addEventListener("ended", function () {

    loadtrack(currenTrack + 1);
});
let p = list();
tracks.appendChild(p);
loadtrack(currenTrack);

