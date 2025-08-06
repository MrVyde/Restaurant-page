function loadContact() {
  const content = document.getElementById("content");
  const contactDiv = document.createElement("div");

  const heading = document.createElement("h2");
  heading.textContent = "📞 Contact Us";

  const info = document.createElement("p");
  info.textContent = "Phone: (555) 123-4567 | Email: hello@sunshinebistro.com";

  contactDiv.appendChild(heading);
  contactDiv.appendChild(info);
  content.appendChild(contactDiv);
}

export default loadContact;