var arr = [
    { songName: "Pehle Bhi Main", img: "./images/Pehle-Bhi-Main.jpg", url: "./music/Pehle-Bhi-Main.mp3", duration: "0:00" },
    { songName: "Jale", img: "./images/Jale.jpg", url: "./music/Jale.mp3", duration: "0:00" },
    { songName: "Ram Siya Ram", img: "./images/Ram-Siya-Ram.jpg", url: "./music/Ram-Siya-Ram.mp3", duration: "0:00" },
    { songName: "Jaiye Sajana", img: "./images/Jaiye-Sajana.jpg", url: "./music/Jaiye-Sajana.mp3", duration: "0:00" },
];


var playbtn = document.querySelector('.play');
var forward = document.querySelector('.forward');
var backward = document.querySelector('.backward');
var allsongs = document.querySelector('.all-songs');

var poster = document.querySelector('.left img');
var main = document.querySelector('.main');

var audio = new Audio();
var selected = 0;






function mainfn() {

    var clutter = '';

    arr.forEach(function (elem, idx) {
        clutter += `<div class="song-card" id=${idx}>
        <div class="part1">
        <img src=${elem.img}>
        <h3>${elem.songName}</h3>
        </div>
        <div class="part2"></div>
        
        </div>`;
    });

    allsongs.innerHTML = clutter;
    document.getElementById("0").style.backgroundColor = "#313030";

}

mainfn();

var part2 = document.querySelector('.part2');
// MENTOS JINDAGI

function updateSong() {

    audio.src = arr[selected].url;
    poster.src = arr[selected].img;

    document.querySelectorAll('.song-card').forEach(card => {
        card.style.backgroundColor = '';
    });

    document.getElementById(selected).style.backgroundColor = "#313030";
    // main.style.backgroundImage=`url(${arr[selected].img})`;
    main.style.setProperty(
        '--bg-image',
        `url(${arr[selected].img})`
    );

    // button state update
    backward.style.opacity = selected === 0 ? 0.4 : 1;
    backward.style.pointerEvents = selected === 0 ? 'none' : 'auto';

    forward.style.opacity = selected === arr.length - 1 ? 0.4 : 1;
    forward.style.pointerEvents = selected === arr.length - 1 ? 'none' : 'auto';
}

// Initial Song


updateSong();

allsongs.addEventListener('click', function (e) {

    let card = e.target.closest('.song-card');
    if (!card) return;

    selected = Number(card.id);

    updateSong();

    audio.play();
    playbtn.innerHTML = '<i class="ri-pause-fill"></i>';
});

playbtn.addEventListener('click', function () {

    if (audio.paused) {

        audio.play();
        playbtn.innerHTML = '<i class="ri-pause-fill"></i>';

    } else {

        audio.pause();
        playbtn.innerHTML = '<i class="ri-play-fill"></i>';
    }
});

forward.addEventListener('click', function () {

    if (selected < arr.length - 1) {

        selected++;
        updateSong();

        audio.play();
        playbtn.innerHTML = '<i class="ri-pause-fill"></i>';
    }
});

backward.addEventListener('click', function () {

    if (selected > 0) {

        selected--;
        updateSong();

        audio.play();
        playbtn.innerHTML = '<i class="ri-pause-fill"></i>';
    }
});



audio.addEventListener('ended', function () {

    if (selected < arr.length - 1) {

        selected++;
        updateSong();

        audio.play();
        playbtn.innerHTML = '<i class="ri-pause-fill"></i>';
    }

});

var progress = document.querySelector('.progress');
var current = document.querySelector('.current');
var duration = document.querySelector('.duration');

audio.addEventListener('timeupdate', function () {

    let curr = audio.currentTime;
    let total = audio.duration;

    // Progress Bar
    let percent = (curr / total) * 100;
    progress.style.width = percent + "%";

    // Current Time
    let currMin = Math.floor(curr / 60);
    let currSec = Math.floor(curr % 60);

    if (currSec < 10) currSec = "0" + currSec;

    current.textContent = `${currMin}:${currSec}`;

});


arr.forEach((song, index) => {

    let tempAudio = new Audio(song.url);

    tempAudio.addEventListener('loadedmetadata', function () {

        let total = tempAudio.duration;

        let min = Math.floor(total / 60);
        let sec = Math.floor(total % 60);

        if (sec < 10) sec = "0" + sec;

        arr[index].duration = `${min}:${sec}`;

        document.querySelector(
            `.song-card[id="${index}"] .part2`
        ).textContent = `${min}:${sec}`;

    });

});

audio.addEventListener('loadedmetadata', function () {

    let total = tempAudio.duration;

    let min = Math.floor(total / 60);
    let sec = Math.floor(total % 60);

    if (sec < 10) sec = "0" + sec;


    duration.textContent = `${min}:${sec}`;

});

audio.addEventListener('loadedmetadata', function () {
    let total = audio.duration;

    let min = Math.floor(total / 60);

    let sec = Math.floor(total % 60);
    if (sec < 10) sec = "0" + sec;

    duration.textContent = `${min}:${sec}`;
});

var progressContainer = document.querySelector('.progress-container');

progressContainer.addEventListener('click', function (e) {

    let width = this.clientWidth;

    let clickX = e.offsetX;

    audio.currentTime =
        (clickX / width) * audio.duration;

});

document.addEventListener('keydown', function (e) {

    // Space => Play/Pause
    if (e.code === "Space") {

        e.preventDefault(); // page scroll nahi karega

        if (audio.paused) {
            audio.play();
            playbtn.innerHTML = '<i class="ri-pause-fill"></i>';
        }
        else {
            audio.pause();
            playbtn.innerHTML = '<i class="ri-play-fill"></i>';
        }
    }

    // Right Arrow => Next Song
    if (e.code === "ArrowRight") {

        if (selected < arr.length - 1) {

            selected++;
            updateSong();

            audio.play();
            playbtn.innerHTML = '<i class="ri-pause-fill"></i>';
        }
    }

    // Left Arrow => Previous Song
    if (e.code === "ArrowLeft") {

        if (selected > 0) {

            selected--;
            updateSong();

            audio.play();
            playbtn.innerHTML = '<i class="ri-pause-fill"></i>';
        }
    }

});

// Normal JINDAGI


// audio.src = arr[selected].url;
// poster.src = arr[selected].img;


// allsongs.addEventListener('click', function (dets) {

//     document.querySelectorAll('.song-card').forEach(card => {
//         card.style.backgroundColor = '';
//     });
//     //Closest song-card nikalo:
//     let card = dets.target.closest('.song-card');

//     if (!card) return;
//     selected = Number(card.id);
//     poster.src = arr[selected].img;
//     audio.src = arr[selected].url;


//     let hvr = document.querySelector(`.song-card #${card.id}`);
//     hvr.style.backgroundColor = "#313030";
//     //flag = 1;
//     audio.play();
//     playbtn.innerHTML = '<i class="ri-pause-fill"></i>';

// });



// playbtn.addEventListener('click', function () {

//     if (flag == 0) {
//         playbtn.innerHTML = '<i class="ri-pause-fill"></i>';
//         audio.src = arr[selected].url;
//         flag = 1;
//         audio.play();
//     } else {
//         audio.pause();
//         flag=0;
//         playbtn.innerHTML = '<i class="ri-play-fill"></i>';
//     }

// });



// playbtn.addEventListener('click', function () {

//     if (audio.paused) {
//         audio.play();
//         playbtn.innerHTML = '<i class="ri-pause-fill"></i>';
//     }
//     else {
//         audio.pause();
//         playbtn.innerHTML = '<i class="ri-play-fill"></i>';
//     }

// });

// forward.addEventListener("click", function () {
//     console.log(arr.length);
//     console.log(selected);
//     if (selected < arr.length - 1) {

//         selected++;
//         audio.src = arr[selected].url;
//         poster.src = arr[selected].img;

//         audio.play();
//         playbtn.innerHTML = '<i class="ri-pause-fill"></i>';

//         if (selected == 3) {
//             forward.style.opacity = 0.4;
//             forward.style.pointerEvents = 'none';
//         }
//         if (selected > 0 && selected <= 3) {
//             backward.style.opacity = 1;
//             backward.style.pointerEvents = 'auto';
//         }
//     }
// });
// backward.addEventListener("click", function () {
//     if (selected > 0) {
//         selected--;

//         audio.src = arr[selected].url;
//         poster.src = arr[selected].img;

//         audio.play();
//         playbtn.innerHTML = '<i class="ri-pause-fill"></i>';
//         audio.play();

//         if (selected == 0) {
//             backward.style.opacity = 0.4;
//             backward.style.pointerEvents = 'none';
//         }

//         if (selected >= 0 && selected < 3) {
//             forward.style.opacity = 1;
//             forward.style.pointerEvents = 'auto';
//         }
//     }
// });