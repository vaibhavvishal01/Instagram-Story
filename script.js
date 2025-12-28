let stories = [
  { id: 1, image: "https://picsum.photos/id/1011/400/700" },
  { id: 2, image: "https://picsum.photos/id/1015/400/700" },
  { id: 3, image: "https://picsum.photos/id/1025/400/700" },
  { id: 4, image: "https://picsum.photos/id/1035/400/700" }
];

let currentIndex = 0;
let timer;

const storiesBar = document.getElementById("storiesBar");
const storyViewer = document.getElementById("storyViewer");
const storyImage = document.getElementById("storyImage");
const loader = document.getElementById("loader");

renderStories();

function renderStories() {
  stories.forEach((story, index) => {
    const img = document.createElement("img");
    img.src = story.image;
    img.className = "story-thumb";
    img.onclick = () => openStory(index);
    storiesBar.appendChild(img);
  });
}

function openStory(index) {
  currentIndex = index;
  storyViewer.classList.remove("hidden");
  showStory();
}

function showStory() {
  loader.style.display = "block";

  storyImage.onload = () => {
    loader.style.display = "none";
  };

  storyImage.src = stories[currentIndex].image;
  startTimer();
}

function startTimer() {
  clearTimeout(timer);
  timer = setTimeout(nextStory, 5000);
}

function nextStory() {
  if (currentIndex < stories.length - 1) {
    currentIndex++;
    showStory();
  } else {
    storyViewer.classList.add("hidden");
  }
}

function prevStory() {
  if (currentIndex > 0) {
    currentIndex--;
    showStory();
  }
}

document.querySelector(".left").onclick = prevStory;
document.querySelector(".right").onclick = nextStory;
