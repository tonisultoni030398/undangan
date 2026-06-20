const leftDoor = document.querySelector(".left-door");
const rightDoor = document.querySelector(".right-door");

window.addEventListener("scroll", () => {
  
  let value = window.scrollY;
  
  leftDoor.style.transform =
    `translateX(-${value * 2.5}px)`;
  
  rightDoor.style.transform =
    `translateX(${value *  2.5}px)`;
  
});

const weddingDate = new Date("December 12, 2027 08:00:00").getTime();

setInterval(() => {
  
  const now = new Date().getTime();
  
  const distance = weddingDate - now;
  
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );
  
  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );
  
  const seconds = Math.floor(
    (distance % (1000 * 60)) /
    1000
  );
  
  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
  
}, 1000);




const container = document.getElementById("flowers");

function createFlower() {
  
  const flower = document.createElement("div");
  
  flower.classList.add("flower");
  
  const flowers = ["🌸", "🌺", "🌷", "🌹"];

flower.innerHTML =
  flowers[Math.floor(Math.random() * flowers.length)];
  
  flower.style.left =
    Math.random() * window.innerWidth + "px";
  
  flower.style.animationDuration =
    (5 + Math.random() * 5) + "s";
  
  flower.style.fontSize =
    (20 + Math.random() * 20) + "px";
  
  container.appendChild(flower);
  
  setTimeout(() => {
    flower.remove();
  }, 10000);
  
}

setInterval(createFlower, 300);





const photos = document.querySelectorAll('.photo img');

window.addEventListener('scroll', () => {
  photos.forEach(photo => {
    const rect = photo.parentElement.getBoundingClientRect();
    const move = rect.top * 0.11; // kecil saja
    
    photo.style.transform = `translateY(${move}px)`;
  });
});