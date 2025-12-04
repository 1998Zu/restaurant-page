export default function loadHome() {
    const content = document.getElementById("content");

    content.innerHTML = "";

    const headline = document.createElement("h1");
    headline.textContent = "Welcome to Our Restaurant";

    const image = document.createElement("img");
    image.src = "https://via.placeholder.com/400x300";
    image.alt = "Restaurant interior";

    const description = document.createElement("p");
    description.textContent = "Experience the finest dining with our award-winning chefs and locally-sourced ingredients."

    content.appendChild(headline);
    content.appendChild(image);
    content.appendChild(description);
}