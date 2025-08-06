function loadMenu() {
  const content = document.getElementById("content");
  const menuDiv = document.createElement("div");

  const heading = document.createElement("h2");
  heading.textContent = "🍕 Our Menu";

  const item = document.createElement("p");
  item.textContent = "Try our signature wood-fired pizza and artisan pastas!";

  menuDiv.appendChild(heading);
  menuDiv.appendChild(item);
  content.appendChild(menuDiv);
}

export default loadMenu;