export default function loadMenu() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const headline = document.createElement("h1");
    headline.textContent = "Our Menu";

    const menuList = document.createElement("ul");

    const menuItems = [
        "Pasta Carbonara - $18",
        "Grilled Salmon - $22",
        "Beef Wellington - $35",
        "Tiramisu - $10"
    ]

    menuItems.forEach(item => {
        const li = document.createElement("li")
        li.textContent = item;
        menuList.appendChild(li);
    });

    content.appendChild(headline);
    content.appendChild(menuList);

}