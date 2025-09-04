function generateStory() {
  const character = document.getElementById("character").value;
  const setting = document.getElementById("setting").value;
  const theme = document.getElementById("theme").value;
  
  let story = `Once upon a time, a brave ${character} lived in a ${setting}. `;
  if (theme === "Adventure") {
    story += `One day, they set off on a grand adventure to explore new lands and discover hidden treasures!`;
  } else if (theme === "Friendship") {
    story += `They soon met a new friend, and together they learned the true power of friendship.`;
  } else if (theme === "Magic") {
    story += `Suddenly, a swirl of magic filled the air, and their life was changed forever by sparkling wonders!`;
  } else if (theme === "Funny") {
    story += `But something silly happened – they slipped on a banana and everyone laughed happily ever after!`;
  }
  
  document.getElementById("story").innerText = story;
}
