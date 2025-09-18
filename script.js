const API_KEY = "DEMO_KEY"; 
const BASE = "https://api.nasa.gov/planetary/apod";

const sections = document.querySelectorAll(".panel");
const navBtns = document.querySelectorAll(".nav-btn");

const todayContainer = document.getElementById("today-container");
const refreshTodayBtn = document.getElementById("refresh-today");

const dateFormBtn = document.getElementById("fetch-date");
const dateInput = document.getElementById("date-input");
const dateResult = document.getElementById("date-result");

const randomFormBtn = document.getElementById("fetch-random");
const countInput = document.getElementById("count-input");
const randomResult = document.getElementById("random-result");

const galleryGrid = document.getElementById("gallery-grid");
const themeSwitch = document.getElementById("theme-switch");
const cardTemplate = document.getElementById("card-template");


function init() {
  navBtns.forEach(btn => btn.addEventListener("click", onNav));
  const todayStr = new Date().toISOString().split("T")[0];
  dateInput.max = todayStr;
  refreshTodayBtn.addEventListener("click", loadToday);
  dateFormBtn.addEventListener("click", fetchByDate);
  randomFormBtn.addEventListener("click", fetchRandom);
  themeSwitch.addEventListener("input", onThemeToggle);
  loadToday();
  renderGallery();
}

function onNav(e){
  const target = e.currentTarget.dataset.section;
  navBtns.forEach(b => b.classList.toggle("active", b.dataset.section === target));
  sections.forEach(s => s.classList.toggle("active", s.id === target));
}


async function fetchAPOD(params = {}) {
  const url = new URL(BASE);
  url.searchParams.set("api_key", API_KEY);
  Object.entries(params).forEach(([k,v]) => {
    if (v !== undefined && v !== null) url.searchParams.set(k, v);
  });

  try {
    const res = await fetch(url.toString());
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Error API: ${res.status} ${text}`);
    }
    const data = await res.json();
    return data;
  } catch (err) {
    showError(err.message);
    throw err;
  }
}

function createCard(item) {
  const template = cardTemplate.content.cloneNode(true);
  const card = template.querySelector(".card");
  const media = template.querySelector(".media");
  const title = template.querySelector(".title");
  const dateP = template.querySelector(".date");
  const desc = template.querySelector(".desc");
  const viewLink = template.querySelector(".view-link");
  const downloadLink = template.querySelector(".download-link");

  title.textContent = item.title || "Sin título";
  dateP.textContent = item.date ? item.date : "";
  desc.textContent = item.explanation ? item.explanation : "";
  viewLink.href = item.url;

  if (item.media_type === "image") {
    const img = document.createElement("img");
    img.loading = "lazy";
    img.src = item.url;
    media.appendChild(img);
    downloadLink.href = item.hdurl || item.url;
    downloadLink.style.display = "inline-block";
  } else {
    const iframe = document.createElement("iframe");
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.src = item.url.includes("watch?v=") ? item.url.replace("watch?v=","embed/") : item.url;
    media.appendChild(iframe);
    downloadLink.style.display = "none";
  }
  return card;
}

function renderCards(container, items) {
  container.innerHTML = "";
  if (!items) return;
  if (!Array.isArray(items)) items = [items];
  items.forEach(it => {
    const card = createCard(it);
    container.appendChild(card);
  });
}


function showError(msg){
 
  alert("Ocurrió un error: " + msg);
}


async function loadToday(){
  try {
    const data = await fetchAPOD();
    renderCards(todayContainer, data);
    pushToGallery(data);
  } catch(e){}
}

async function fetchByDate(){
  const dateVal = dateInput.value;
  if (!dateVal) {
    alert("Por favor selecciona una fecha.");
    return;
  }
  const selected = new Date(dateVal);
  const today = new Date();
  if (selected > today) {
    alert("No puedes elegir una fecha futura.");
    return;
  }
  try {
    const data = await fetchAPOD({date: dateVal});
    renderCards(dateResult, data);
    pushToGallery(data);
   
    document.querySelector('[data-section="by-date"]').click();
  } catch(e){}
}

async function fetchRandom(){
  let count = parseInt(countInput.value) || 1;
  if (count < 1) count = 1;
  if (count > 10) count = 10;
  try {
    const data = await fetchAPOD({count: count});
    renderCards(randomResult, data);
    pushToGalleryArray(data);
    document.querySelector('[data-section="random"]').click();
  } catch(e){}
}


function pushToGallery(item){
  const hist = JSON.parse(localStorage.getItem("apod_hist") || "[]");
  const entry = {
    date: item.date || new Date().toISOString().slice(0,10),
    title: item.title || "",
    url: item.url,
    media_type: item.media_type
  };
  hist.unshift(entry);
  localStorage.setItem("apod_hist", JSON.stringify(hist.slice(0,40)));
  renderGallery();
}
function pushToGalleryArray(arr){ arr.forEach(pushToGallery); }
function renderGallery(){
  const hist = JSON.parse(localStorage.getItem("apod_hist") || "[]");
  galleryGrid.innerHTML = "";
  hist.forEach(h => {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="media">${h.media_type === 'image' ? `<img src="${h.url}" loading="lazy">` : `<iframe src="${h.url.replace("watch?v=","embed/")}"></iframe>`}</div>
      <div class="card-body">
        <h3 class="title">${h.title}</h3>
        <p class="date small">${h.date}</p>
        <div class="card-actions">
          <a class="btn btn-small" href="${h.url}" target="_blank">Abrir</a>
        </div>
      </div>
    `;
    galleryGrid.appendChild(el);
  });
}


function onThemeToggle(e){
  if (e.target.checked){
    document.documentElement.style.setProperty("--bg", "#fffaf6");
    document.documentElement.style.setProperty("--card", "#fffefc");
    document.documentElement.style.setProperty("--accent-2", "#e6f7ff");
    document.documentElement.style.setProperty("--accent-3", "#fff6e8");
  } else {
    document.documentElement.style.removeProperty("--bg");
    document.documentElement.style.removeProperty("--card");
    document.documentElement.style.removeProperty("--accent-2");
    document.documentElement.style.removeProperty("--accent-3");
  }
}


init();
