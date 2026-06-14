let repoCount = 0;
let reviewCount = 0;
let docCount = 0;

document
.getElementById("startBtn")
.addEventListener("click", () => {

    alert(
        "Welcome to AI Developer Assistant"
    );

});

function uploadRepo(){

    let file =
    document.getElementById("repoFile")
    .files[0];

    if(!file){

        document
        .getElementById("status")
        .innerText =
        "Please select repository ZIP";

        return;
    }

    repoCount++;

    document
    .getElementById("repoCount")
    .innerText =
    repoCount;

    reviewCount += 2;

    document
    .getElementById("reviewCount")
    .innerText =
    reviewCount;

    docCount++;

    document
    .getElementById("docCount")
    .innerText =
    docCount;

    document
    .getElementById("status")
    .innerText =
    file.name + " uploaded successfully";
}