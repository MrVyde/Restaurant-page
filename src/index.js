console.log("Hello from Webpack!");

import loadHomePage from "./homepage";
import loadMenu from "./menu";
import loadContact from "./contact";


function clearContent() {
  document.getElementById("content").innerHTML = "";
}

function initializeWebsite() {
  // Load initial page
  loadHomePage();

  // Add event listeners
  document.getElementById("homeBtn").addEventListener("click", () => {
    clearContent();
    loadHomePage();
  });

  document.getElementById("menuBtn").addEventListener("click", () => {
    clearContent();
    loadMenu();
  });

  document.getElementById("aboutBtn").addEventListener("click", () => {
    clearContent();
    loadContact();
  });
}

initializeWebsite();
