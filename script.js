const baseURL = "http://127.0.0.1:5500";
const listOfChampionsFilePath = "/lol-champions-data/list-of-champions.txt";
try {
  const response = await fetch(baseURL + listOfChampionsFilePath);
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  const result = await response.text();
  console.log(result);
} catch (error) {
  console.error(error.message);
}
