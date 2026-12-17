const baseURL = "http://127.0.0.1:5500";
const listOfChampionsFilePath = "/lol-champions-data/list-of-champions.txt";

const button = document.querySelector("#displayChampions");
button.addEventListener("click", function () {
  //console.log("The button worked!");
  fetchListOfChampions();
});

async function fetchListOfChampions() {
  try {
    const response = await fetch(baseURL + listOfChampionsFilePath);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = response.text();
    console.log(result);
  } catch (error) {
    console.error("This is the failed error message: " + error.message);
  }
}
