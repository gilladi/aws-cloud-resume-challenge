// Javascript Code
const counter = document.querySelector(".counter-number");
async function updateCounter() {
    let response = await fetch("https://lojhst7e7vbp6dqrjslacv5xgm0pgnzh.lambda-url.us-east-1.on.aws/");
    let data = await response.json();
    counter.innerHTML = ` Views: ${data}`;
}
updateCounter();