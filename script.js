const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const dropdown = document.getElementById("tutorialDropdown");
const dropdownBtn = document.getElementById("dropdownBtn");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

if (dropdownBtn && dropdown) {
  dropdownBtn.addEventListener("click", () => {
    dropdown.classList.toggle("active");
  });
}


const attackBtn = document.getElementById("attackBtn");
const healBtn = document.getElementById("healBtn");
const resetBtn = document.getElementById("resetBtn");

if (attackBtn && healBtn && resetBtn && !document.getElementById("codeInput")) {
  const playerName = document.getElementById("playerName");
  const playerHpText = document.getElementById("playerHpText");
  const playerHpBar = document.getElementById("playerHpBar");

  const enemyName = document.getElementById("enemyName");
  const enemyHpText = document.getElementById("enemyHpText");
  const enemyHpBar = document.getElementById("enemyHpBar");

  const battleLog = document.getElementById("battleLog");

  let player;
  let enemy;
  let gameOver;

  function createCharacters() {
    player = {
      name: "Hero",
      hp: 100,
      maxHp: 100,
      attack: 22,
      defense: 6,
      potions: 3
    };

    enemy = {
      name: "Goblin",
      hp: 80,
      maxHp: 80,
      attack: 17,
      defense: 3
    };

    gameOver = false;
  }

  function calculateDamage(attacker, defender) {
    const randomBonus = Math.floor(Math.random() * 7);
    const damage = attacker.attack - defender.defense + randomBonus;

    return Math.max(1, damage);
  }

  function updateUI() {
    playerName.textContent = `${player.name} | Potions: ${player.potions}`;
    playerHpText.textContent = `${player.hp} / ${player.maxHp} HP`;
    playerHpBar.style.width = `${(player.hp / player.maxHp) * 100}%`;

    enemyName.textContent = enemy.name;
    enemyHpText.textContent = `${enemy.hp} / ${enemy.maxHp} HP`;
    enemyHpBar.style.width = `${(enemy.hp / enemy.maxHp) * 100}%`;

    attackBtn.disabled = gameOver;
    healBtn.disabled = gameOver || player.potions <= 0;
  }

  function addLog(message) {
    const p = document.createElement("p");
    p.textContent = message;
    battleLog.prepend(p);
  }

  function checkGameOver() {
    if (enemy.hp <= 0) {
      enemy.hp = 0;
      gameOver = true;
      addLog("Du vann! Goblin är besegrad.");
    }

    if (player.hp <= 0) {
      player.hp = 0;
      gameOver = true;
      addLog("Du förlorade! Hero har 0 HP.");
    }
  }

  function enemyTurn() {
    if (gameOver) return;

    const damage = calculateDamage(enemy, player);
    player.hp -= damage;

    addLog(`${enemy.name} attackerar och gör ${damage} damage.`);

    checkGameOver();
    updateUI();
  }

  function playerAttack() {
    if (gameOver) return;

    const damage = calculateDamage(player, enemy);
    enemy.hp -= damage;

    addLog(`${player.name} attackerar och gör ${damage} damage.`);

    checkGameOver();
    updateUI();

    if (!gameOver) {
      setTimeout(enemyTurn, 600);
    }
  }

  function playerHeal() {
    if (gameOver || player.potions <= 0) return;

    const healAmount = 28;
    player.hp = Math.min(player.maxHp, player.hp + healAmount);
    player.potions--;

    addLog(`${player.name} använder en potion och healar ${healAmount} HP.`);

    updateUI();
    setTimeout(enemyTurn, 600);
  }

  function resetGame() {
    createCharacters();
    battleLog.innerHTML = "";
    addLog("En Goblin dyker upp! Fighten börjar.");
    updateUI();
  }

  attackBtn.addEventListener("click", playerAttack);
  healBtn.addEventListener("click", playerHeal);
  resetBtn.addEventListener("click", resetGame);

  resetGame();
}

// Playground med riktig combat-UI körs bara på playground.html
const codeInput = document.getElementById("codeInput");
const runCodeBtn = document.getElementById("runCodeBtn");
const resetCodeBtn = document.getElementById("resetCodeBtn");
const codeOutput = document.getElementById("codeOutput");

if (codeInput && runCodeBtn && resetCodeBtn && codeOutput) {
  const originalCode = codeInput.value;
  let activeTimeouts = [];

  function clearPlaygroundEvents() {
    const oldAttackBtn = document.getElementById("attackBtn");
    const oldHealBtn = document.getElementById("healBtn");
    const oldResetBtn = document.getElementById("resetBtn");

    const newAttackBtn = oldAttackBtn.cloneNode(true);
    const newHealBtn = oldHealBtn.cloneNode(true);
    const newResetBtn = oldResetBtn.cloneNode(true);

    oldAttackBtn.replaceWith(newAttackBtn);
    oldHealBtn.replaceWith(newHealBtn);
    oldResetBtn.replaceWith(newResetBtn);

    activeTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
    activeTimeouts = [];
  }

  function runUserCode() {
    clearPlaygroundEvents();
    codeOutput.textContent = "Koden kördes. Testa knapparna i spelet.";

    const playerName = document.getElementById("playerName");
    const playerHpText = document.getElementById("playerHpText");
    const playerHpBar = document.getElementById("playerHpBar");

    const enemyName = document.getElementById("enemyName");
    const enemyHpText = document.getElementById("enemyHpText");
    const enemyHpBar = document.getElementById("enemyHpBar");

    const attackBtn = document.getElementById("attackBtn");
    const healBtn = document.getElementById("healBtn");
    const resetBtn = document.getElementById("resetBtn");
    const battleLog = document.getElementById("battleLog");

    battleLog.innerHTML = "Koden laddas...";

    function playgroundSetTimeout(callback, delay) {
      const timeoutId = setTimeout(callback, delay);
      activeTimeouts.push(timeoutId);
      return timeoutId;
    }

    try {
      const userCode = new Function(
        "playerName",
        "playerHpText",
        "playerHpBar",
        "enemyName",
        "enemyHpText",
        "enemyHpBar",
        "attackBtn",
        "healBtn",
        "resetBtn",
        "battleLog",
        "setTimeout",
        codeInput.value
      );

      userCode(
        playerName,
        playerHpText,
        playerHpBar,
        enemyName,
        enemyHpText,
        enemyHpBar,
        attackBtn,
        healBtn,
        resetBtn,
        battleLog,
        playgroundSetTimeout
      );
    } catch (error) {
      codeOutput.textContent = "Error: " + error.message;
      battleLog.textContent = "Koden har ett fel. Läs error-rutan.";
    }
  }

  function resetUserCode() {
    clearPlaygroundEvents();
    codeInput.value = originalCode;
    codeOutput.textContent = "Startkoden är återställd. Klicka på “Kör kod”.";
    document.getElementById("battleLog").textContent = "Klicka på “Kör kod” först.";
    document.getElementById("playerName").textContent = "Hero";
    document.getElementById("playerHpText").textContent = "100 / 100 HP";
    document.getElementById("playerHpBar").style.width = "100%";
    document.getElementById("enemyName").textContent = "Goblin";
    document.getElementById("enemyHpText").textContent = "80 / 80 HP";
    document.getElementById("enemyHpBar").style.width = "100%";
  }

  runCodeBtn.addEventListener("click", runUserCode);
  resetCodeBtn.addEventListener("click", resetUserCode);
}


// Contact form körs bara på contact.html
const contactForm = document.getElementById("contactForm");
const messageList = document.getElementById("messageList");
const clearMessagesBtn = document.getElementById("clearMessagesBtn");

if (contactForm && messageList) {
  const contactName = document.getElementById("contactName");
  const contactEmail = document.getElementById("contactEmail");
  const contactSubject = document.getElementById("contactSubject");
  const contactMessage = document.getElementById("contactMessage");
  const formMessage = document.getElementById("formMessage");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");

  function getSavedMessages() {
    return JSON.parse(localStorage.getItem("rpgContactMessages")) || [];
  }

  function saveMessages(messages) {
    localStorage.setItem("rpgContactMessages", JSON.stringify(messages));
  }

  function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
  }

  function clearErrors() {
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    formMessage.textContent = "";
    formMessage.className = "form-message";
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateContactForm() {
    clearErrors();

    let isValid = true;

    if (contactName.value.trim().length < 2) {
      nameError.textContent = "Namnet måste vara minst 2 tecken.";
      isValid = false;
    }

    if (!isValidEmail(contactEmail.value.trim())) {
      emailError.textContent = "Skriv en giltig emailadress.";
      isValid = false;
    }

    if (contactSubject.value === "") {
      subjectError.textContent = "Välj ett ämne.";
      isValid = false;
    }

    if (contactMessage.value.trim().length < 10) {
      messageError.textContent = "Meddelandet måste vara minst 10 tecken.";
      isValid = false;
    }

    return isValid;
  }

  function renderMessages() {
    const messages = getSavedMessages();

    if (messages.length === 0) {
      messageList.innerHTML = "<p>Inga meddelanden har skickats ännu.</p>";
      return;
    }

    messageList.innerHTML = messages
      .map((message) => {
        return `
          <article class="message-item">
            <strong>${message.subject}</strong>
            <div class="message-meta">${message.name} • ${message.email} • ${message.date}</div>
            <p>${message.message}</p>
          </article>
        `;
      })
      .join("");
  }

  function handleContactSubmit(event) {
    if (!validateContactForm()) {
      event.preventDefault();
      showFormMessage("Kontrollera fälten och försök igen.", "error");
      return;
    }

    const newMessage = {
      name: contactName.value.trim(),
      email: contactEmail.value.trim(),
      subject: contactSubject.value,
      message: contactMessage.value.trim(),
      date: new Date().toLocaleString("sv-SE")
    };

    const messages = getSavedMessages();
    messages.unshift(newMessage);
    saveMessages(messages);

    showFormMessage("Meddelandet skickas via Formspree...", "success");
    renderMessages();

    // Viktigt: vi använder inte event.preventDefault() här.
    // Då får formuläret skickas vidare till Formspree.
  }

  contactForm.addEventListener("submit", handleContactSubmit);

  contactForm.addEventListener("reset", () => {
    setTimeout(clearErrors, 0);
  });

  if (clearMessagesBtn) {
    clearMessagesBtn.addEventListener("click", () => {
      localStorage.removeItem("rpgContactMessages");
      renderMessages();
      showFormMessage("Alla sparade meddelanden har rensats.", "success");
    });
  }

  renderMessages();
}
