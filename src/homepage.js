import VydeImage from './assets/Dish.jpg';

function loadHomePage() {
    const content = document.querySelector("#content")

    const headline = document.createElement("h1");
    headline.textContent = "🍽️ welcome to Vyde Bistro Resturant"

    const image = document.createElement("img");
    image.src = VydeImage;
    image.alt = "Vyde Bistro";
    image.style.maxWidth = "100%";

    const para1 = document.createElement("p");
    para1.textContent = "At Vyde Bistro, we believe great food brings people together.";

    const para2 = document.createElement("p");
    para2.textContent =
    "Come for the food, stay for the vibes. We can't wait to serve you!";

    content.appendChild(headline);
    content.appendChild(image);
    content.appendChild(para1);
    content.appendChild(para2);
};

export default loadHomePage;