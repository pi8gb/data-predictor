async function getData() {
    let input = nameInput.value;

    document.getElementById("name").textContent = "Name: " + input;

    const response1 = await fetch(`https://corsproxy.io/?https://api.genderize.io/?name=${input}`);
    const data1 = await response1.json();
    document.getElementById("gender").textContent = "Gender: " + data1.gender;

    const response2 = await fetch(`https://corsproxy.io/?https://api.agify.io/?name=${input}`);
    const data2 = await response2.json();
    document.getElementById("age").textContent = "Age: " + data2.age;

    const response3 = await fetch(`https://corsproxy.io/?https://api.nationalize.io/?name=${input}`);
    const data3 = await response3.json();
    document.getElementById("nation").textContent = "Nation: " + data3.country[0].country_id;

}

document.getElementById("getButton").addEventListener("click", getData);