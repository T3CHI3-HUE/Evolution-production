alert("Welcome to Evolution Production!")
let modal = document.getElementById("modal");
let modalImage = document.getElementById("enlargedImg");
let closeButton = document.getElementsByClassName("close")[0];

function openModal(imageElement) {
    modal.style.display = "block";
    modalImage.src = imageElement.src; // Use the correct image source
}

closeButton.onclick = function () {
    modal.style.display = "none";
};

window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

<img src="images/image1.jpeg" alt="image 1" onclick="openModal(this)"/>