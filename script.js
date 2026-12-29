async function processInput() {
  const input = document.getElementById("userInput").value.trim();
  const output = document.getElementById("output");

  if (!input) {
    output.textContent = "Please enter something first.";
    return;
  }

  output.textContent = "Fetching...";

  try {
    // Replace the URL below with your actual API endpoint
    const response = await fetch(`https://typicode.com{encodeURIComponent(input)}`);

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    const data = await response.json();

    // Display the fetched result inside your <p id="output"> tag
    output.textContent = JSON.stringify(data, null, 2);
    console.log("Fetched data:", data);

  } catch (error) {
    output.textContent = "Failed to fetch: " + error.message;
  }
}

