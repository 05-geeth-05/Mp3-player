import {loadtrack} from "./app.js";
let desc = [
    {
        Title: "Adaavadi",
        Artist: "Anirudh",
        src: "songs/Adaavadi.mp3"
    },
    {
        Title: "Aura 10",
        Artist: "Hip Hop",
        src: "songs/Aura 10.mp3"
    },
    {
        Title: "Karuppa",
        Artist: "Sai Abhyankar",
        src: "songs/Karuppa.mp3"
    }
];

export function showui(index) {

    let tt = document.createElement("h3");
    

    tt.innerHTML =
        "Title: " + desc[index].Title +
        "<br>Artist: " + desc[index].Artist +
        "<br>Src: " + desc[index].src;

    return tt;
}
export function list() {
    let ul = document.createElement("ul");
    for(let i=0;i<desc.length;i++){
        let li= document.createElement("li");
        li.classList.add("song");
        li.style.cursor="pointer";
        li.innerHTML = desc[i].Title + "<br>";
        li.addEventListener("click", function(){
            loadtrack(i);
        });
        ul.appendChild(li);
    }
    return ul;
}
