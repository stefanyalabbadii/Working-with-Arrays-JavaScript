const eternals = [
    {
      name: "Ikaris",
      skills: ["Flight", "Super Strength", "Eye Beams", "Immortality"],
      imageUrl: "ikaris.jpg"
    },
    {
      name: "Sersi",
      skills: ["Transmutation", "Telekinesis", "Immortality"],
      imageUrl: "sersi.jpg"
    },
    {
      name: "Thena",
      skills: ["Superhuman Agility", "Swordsmanship", "Immortality"],
      imageUrl: "thena.jpg"
    },
    {
      name: "Druig",
      skills: ["Mind Control", "Telepathy", "Telekinesis", "Immortality"],
      imageUrl: "druig.jpg"
    },
    {
      name: "Phastos",
      skills: ["Technopathy", "Super Intelligence", "Immortality"],
      imageUrl: "phastos.jpg"
    },
  ];
  
  function findCharactersBySkill(skill) {
    return eternals.filter((character) => character.skills.includes(skill));
  }
  
  function displayCharacters(characters) {
    const characterList = document.getElementById("character-list");
    characterList.innerHTML = "";
  
    if (characters.length === 0) {
      characterList.textContent = "No characters found with that skill.";
    } else {
      characters.forEach((character) => {
        const listItem = document.createElement("li");
        const characterContainer = document.createElement("div"); // Create a div for character content
        const characterImage = document.createElement("img");
        characterImage.src = character.imageUrl;
        characterImage.alt = character.name;
        const characterText = document.createElement("div"); // Create a div for text content
        characterText.innerHTML = `<strong>${character.name}</strong> - Skills: ${character.skills.join(", ")}`;
        characterContainer.appendChild(characterImage);
        characterContainer.appendChild(characterText);
        listItem.appendChild(characterContainer);
        characterList.appendChild(listItem);
      });
    }
  }
  
  document.getElementById("search-button").addEventListener("click", () => {
    const attributeInput = document.getElementById("attribute-input").value;
    const foundCharacters = findCharactersBySkill(attributeInput);
    displayCharacters(foundCharacters);
  });