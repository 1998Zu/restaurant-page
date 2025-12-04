export default function loadContact() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const headline = document.createElement("h1");
    headline.textContent = "Contact Us";

    const phone = document.createElement("p");
    phone.textContent = "Phone: (123) 456-7890";

    const address = document.createElement("p");
    address.textContent = "Address: 123 Main St, Food City";

    const hours = document.createElement("p");
    hours.textContent = "Hours: Mon-Sun 11am-10pm";

    content.appendChild(headline);
    content.appendChild(phone);
    content.appendChild(address);
    content.appendChild(hours);

}