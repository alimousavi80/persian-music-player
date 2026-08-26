let $ = document;

const musics = $.querySelector(".musics");
const audio = $.querySelector(".audio");
const perviousBtn = $.querySelector(".pervious-btn");
const playBtn = $.querySelector(".play-btn");
const pauseBtn = $.querySelector(".pause-btn");
const nextBtn = $.querySelector(".next-btn");
const favoriteContainer = $.querySelector(".favorite-container");

const currentTimeElem = $.querySelector(".current-time");
const durationTimeElem = $.querySelector(".duration");
const progressBar = $.querySelector(".progress");
const progressContainer = $.querySelector(".progress-container");
// need codding
const songName = $.querySelector(".song-name");

let isPlayin = false;
let index = 0;

progressHandler();

const musicsList = [
    {
        id: 0,
        name: "مسعود صادقلو -  تراپیست",
        img: "./public/images/Masoud-Sadeghloo-Therapist.jpg",
        audio: "./public/audios/Masoud Sadeghloo - Therapist (128).mp3",
    },
    {
        id: 1,
        name: "مجید رضوی - تولد",
        img: "./public/images/Majid-Razavi-Tavalod-.jpg",
        audio: "./public/audios/Majid Razavi - Tavalod (128).mp3",
    },
    {
        id: 2,
        name: "پدرام رحیمی - یک هیچ",
        img: "./public/images/Pedram-Rahimi-Yek-Hich.jpg",
        audio: "./public/audios/Pedram Rahimi - Yek Hich (128).mp3",
    },
    {
        id: 3,
        name: "عرفان تهماسپی - امشب",
        img: "./public/images/Erfan-Tahmasbi-Emshab.jpg",
        audio: "./public/audios/Erfan Tahmasbi - Emshab (128).mp3",
    },
];

function allmusicHandler() {
    musicsList.forEach((item) => {
        musics.insertAdjacentHTML(
            "beforeend",
            `
                    <article
                    onclick="musicHandler(event)"
                    class="main-article relative bg-green-300 p-2 rounded-lg inline-block hover:scale-105 transition-all duration-300 pb-5.5 md:pb-8"
                    data-musicsrc="${item.audio}"
                    data-isfavorite="false"
                    data-isplaying="false"
                    id="${item.id}"
                >
                    <div
                        class="music-cover bg-green-400/40 size-12 md:size-15 rounded-full absolute inset-0 mx-auto my-auto grid active:scale-120 transition-all duration-300"
                    >
                        <svg
                            class="play-cover justify-self-end self-center size-11 md:size-14 text-white pointer-events-none"
                        >
                            <use
                                href="#play-icon"
                                class="pointer-events-none"
                            ></use>
                        </svg>
                        <svg
                            class="pause-cover justify-self-center self-center size-11 md:size-14 text-white hidden pointer-events-none"
                        >
                            <use
                                href="#pause-icon"
                                class="pointer-events-none"
                            ></use>
                        </svg>
                    </div>

                    <div class="mx-auto">
                        <img
                            class="md:w-45 w-35 mx-auto rounded-md"
                            src="${item.img}"
                            alt=""
                        />
                    </div>
                    <div
                        dir="rtl"
                        class="my-1 w-35 text-nowrap md:w-45 md:my-2"
                    >
                        <p
                            class="gg text-sm text-gray-900 text-center overflow-hidden overflow-ellipsis md:text-lg"
                        >
                           ${item.name}
                        </p>
                    </div>
                    <i
                        class="svgContainer absolute left-0 right-0 mx-auto cursor-pointer z-50"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="favorite-btn size-5 mx-auto cursor-pointer md:size-7 text-white hover:scale-115 transition-all duration-200 z-100"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
                            />
                        </svg>
                    </i>
                </article>

            `,
        );
    });
}

function musicHandler(e) {
    let selectedMusic = e.target.parentElement.dataset.musicsrc;
    const list = musics.querySelectorAll(".main-article");

    if (
        e.target.classList.contains("music-cover") &&
        audio.dataset.info === selectedMusic
    ) {
        audio.dataset.info = selectedMusic;
        audio.src = selectedMusic;
        playHandler();
    } else if (
        e.target.classList.contains("music-cover") &&
        selectedMusic !== audio.dataset.info
    ) {
        audio.dataset.info = selectedMusic;
        audio.src = selectedMusic;
        isPlayin = false;
        playHandler();
    } else if (e.target.classList.contains("favorite-btn")) {
        let check = e.target.parentElement.parentElement.dataset.isfavorite;
        if (check !== "true") {
            favoriteHandler(e.target.parentElement.parentElement.id);
            e.target.parentElement.parentElement.dataset.isfavorite = "true";
            e.target.parentElement.innerHTML = `
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="favorite-btn size-5 mx-auto cursor-pointer md:size-7 text-white z-100"                    
                >
                    <path
                        fill-rule="evenodd"
                        d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z"
                        clip-rule="evenodd"
                    />
                </svg>
            `;
        } else {
            // when we click on favoritepart must change is favorite in nonfavorite(default)part
            if (
                e.target.parentElement.parentElement.parentElement ===
                favoriteContainer
            ) {
                list.forEach((item) => {
                    if (e.target.parentElement.parentElement.id === item.id) {
                        item.dataset.isfavorite = "false";
                        item.querySelector(".svgContainer").innerHTML = `
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
                        class="favorite-btn size-5 mx-auto cursor-pointer md:size-7  text-white z-100
                        hover:scale-115 transition-all duration-200"
                        >
                        <path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
                        </svg>                        
                        `;
                    }
                });
                e.target.parentElement.parentElement.remove();
            }
        }
    }
    coverHandler();
}

function coverHandler() {
    const list = musics.querySelectorAll(".main-article");
    const favoriteList =
        favoriteContainer.querySelectorAll(".favorite-article");

    list.forEach((item) => {
        if (item.querySelector(".play-cover").classList.contains("hidden")) {
            item.querySelector(".pause-cover").classList.add("hidden");
            item.querySelector(".play-cover").classList.remove("hidden");
        }

        if (
            audio.dataset.info === item.dataset.musicsrc &&
            !isPlayin === false
        ) {
            item.querySelector(".pause-cover").classList.remove("hidden");
            item.querySelector(".play-cover").classList.add("hidden");
        } else if (
            audio.dataset.info === item.dataset.musicsrc &&
            isPlayin === true
        ) {
            console.log("gg");

            item.querySelector(".pause-cover").classList.add("hidden");
            item.querySelector(".play-cover").classList.remove("hidden");
        }
    });

    favoriteList.forEach((item) => {
        if (item.querySelector(".play-cover").classList.contains("hidden")) {
            item.querySelector(".pause-cover").classList.add("hidden");
            item.querySelector(".play-cover").classList.remove("hidden");
        }
        if (
            audio.dataset.info === item.dataset.musicsrc &&
            !isPlayin === false
        ) {
            item.querySelector(".pause-cover").classList.remove("hidden");
            item.querySelector(".play-cover").classList.add("hidden");
        } else if (
            audio.dataset.info === item.dataset.musicsrc &&
            isPlayin === true
        ) {
            item.querySelector(".pause-cover").classList.add("hidden");
            item.querySelector(".play-cover").classList.remove("hidden");
        }
    });
}

function favoriteHandler(id) {
    for (const item of musicsList) {
        if (+id === item.id) {
            favoriteContainer.insertAdjacentHTML(
                "beforeend",
                `
                        <article
                        onclick="musicHandler(event)"
                        class="favorite-article relative bg-blue-400 p-2 rounded-lg inline-block hover:scale-105 transition-all duration-300 pb-5.5 md:pb-8"
                        data-isfavorite="true"
                        data-musicsrc="${item.audio}"
                        id="${item.id}"
                    >
                        <div
                            class="music-cover bg-blue-400/40 size-12 md:size-15 rounded-full absolute inset-0 mx-auto my-auto grid active:scale-120 transition-all duration-300"
                        >
                            <svg
                                class="play-cover size-11 md:size-14 text-white pointer-events-none self-center justify-self-end"
                            >
                                <use
                                    href="#play-icon"
                                    class="pointer-events-none"
                                ></use>
                            </svg>
                            <svg
                                class="pause-cover size-12 text-white hidden pointer-events-none self-center justify-self-center"
                            >
                                <use
                                    href="#pause-icon"
                                    class="pointer-events-none"
                                ></use>
                            </svg>
                        </div>
                        <div class="mx-auto">
                            <img
                                class="md:w-45 w-35 mx-auto rounded-md"
                                src="${item.img}"
                                alt=""
                            />
                        </div>
                        <div
                            dir="rtl"
                            class="my-1 w-35 text-nowrap md:w-45 md:my-2"
                        >
                            <p
                                class="gg text-sm text-gray-900 text-center overflow-hidden overflow-ellipsis md:text-lg"
                            >
                                ${item.name}
                            </p>
                        </div>
                        <i
                            class="absolute left-0 right-0 mx-auto cursor-pointer z-50"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke-width="1.5"
                                stroke="currentColor"
                                class="favorite-btn size-5 mx-auto cursor-pointer md:size-7 transition-all duration-300 text-white hover:scale-110 z-100"
                            >
                                >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="m3 3 1.664 1.664M21 21l-1.5-1.5m-5.485-1.242L12 17.25 4.5 21V8.742m.164-4.078a2.15 2.15 0 0 1 1.743-1.342 48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185V19.5M4.664 4.664 19.5 19.5"
                                />
                            </svg>
                        </i>
                    </article>    
    
                `,
            );
        }
    }
}

function playHandler() {
    if (isPlayin) {
        audio.pause();
        isPlayin = false;
        playBtn.classList.remove("hidden");
        pauseBtn.classList.add("hidden");
        coverHandler();
    } else {
        audio.play();
        isPlayin = true;
        playBtn.classList.add("hidden");
        pauseBtn.classList.remove("hidden");
        coverHandler();
    }
}

function nextHandler() {
    for (const item of musicsList) {
        if (item.audio === audio.dataset.info) {
            index = item.id;
            index++;
            if (index <= musicsList.length - 1) {
                for (const item of musicsList) {
                    if (item.id === index) {
                        audio.src = item.audio;
                        audio.dataset.info = item.audio;
                        isPlayin = false;
                        playHandler();
                    }
                }
            } else {
                index = 0;
                for (const item of musicsList) {
                    if (item.id === index) {
                        audio.src = item.audio;
                        audio.dataset.info = item.audio;
                        isPlayin = false;
                        playHandler();
                    }
                }
            }
            break;
        }
    }
}

function perviousHandler() {
    for (const item of musicsList) {
        if (item.audio === audio.dataset.info) {
            index = item.id;
            index--;
            if (index !== -1) {
                for (const item of musicsList) {
                    if (item.id === index) {
                        audio.src = item.audio;
                        audio.dataset.info = item.audio;
                        isPlayin = false;
                        playHandler();
                    }
                }
            } else {
                index = musicsList.length - 1;
                for (const item of musicsList) {
                    if (item.id === index) {
                        audio.src = item.audio;
                        audio.dataset.info = item.audio;
                        isPlayin = false;
                        playHandler();
                    }
                }
            }
            break;
        }
    }
}

function progressHandler(e) {
    const duration = audio.duration;
    const currentTime = audio.currentTime;
    progressBar.style.width = (currentTime / duration) * 100 + "%";

    const durationMinutes = Math.floor(duration / 60);
    let durationSeconds = Math.floor(duration % 60);

    if (durationSeconds < 10) {
        durationSeconds = "0" + durationSeconds;
    }
    //***** preventing NAN
    if (durationSeconds) {
        durationTimeElem.innerHTML = `${durationMinutes}:${durationSeconds}`;
    }

    const currentMinutes = Math.floor(currentTime / 60);
    let currentSeconds = Math.floor(currentTime % 60);
    if (currentSeconds < 10) {
        currentSeconds = "0" + currentSeconds;
    }
    currentTimeElem.innerText = `${currentMinutes}:${currentSeconds}`;
}

function progressSelector(e) {
    audio.currentTime = (e.offsetX / this.clientWidth) * audio.duration;
}

playBtn.addEventListener("click", playHandler);
perviousBtn.addEventListener("click", perviousHandler);
nextBtn.addEventListener("click", nextHandler);
pauseBtn.addEventListener("click", playHandler);

progressContainer.addEventListener("click", progressSelector);
audio.addEventListener("timeupdate", progressHandler);
audio.addEventListener("ended", nextHandler);
