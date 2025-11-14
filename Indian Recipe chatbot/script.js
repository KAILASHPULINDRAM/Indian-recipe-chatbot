const recipes = {
  biryani: {
    name: "Chicken Biryani",
    time: "90 minutes", difficulty: "Medium",
    ingredients: ["500g basmati rice", "500g chicken", "2 onions", "2 tomatoes", "1/2 cup yogurt", "4 tbsp biryani masala", "saffron + milk", "ghee/oil", "salt"],
    instructions: [
      "Marinate chicken with yogurt + spices 30 min",
      "Cook rice 70% and drain",
      "Fry onions golden, add chicken and cook",
      "Layer rice + chicken, add saffron milk + ghee",
      "Dum cook 20–25 min low heat"
    ]
  },
  "paneer butter masala": {
    name: "Paneer Butter Masala",
    time: "30 minutes", difficulty: "Easy",
    ingredients: ["250g paneer", "3 tomatoes (puree)", "1 onion", "2 tbsp butter", "1/2 cup cream", "1 tsp kasuri methi", "garam masala", "ginger-garlic"],
    instructions: [
      "Saute onion + ginger-garlic in butter",
      "Add tomato puree, cook till oil separates",
      "Add spices, cream, kasuri methi",
      "Add paneer, simmer 5 min"
    ]
  }
};

const knowledgeBase = {
  spices: { keys: ["spice","masala","turmeric","cumin","garam"], reply:
    "Common Indian spices:\n• Cumin (jeera)\n• Turmeric (haldi)\n• Coriander (dhania)\n• Garam masala\n• Red chili\n• Cardamom (elaichi)\nAsk a dish name for a recipe."
  },
  substitutes: { keys: ["substitute","replace","instead"], reply:
    "Substitutes:\n• Cream → cashew paste/coconut milk\n• Paneer → tofu\n• Ghee → butter/oil\n• Kasuri methi → cilantro"
  }
};

function initializeChatbot(){ const m=document.getElementById('chatMessages'); m.scrollTop=m.scrollHeight; }

function displayMessage(message, sender){
  const wrap=document.getElementById('chatMessages');
  const row=document.createElement('div');
  row.className = sender==='user' ? 'user-message' : 'bot-message';
  const bubble=document.createElement('div');
  bubble.className='message-content';
  bubble.innerHTML=message;
  row.appendChild(bubble); wrap.appendChild(row);
  wrap.scrollTop=wrap.scrollHeight;
}

function formatRecipe(recipe){
  return `
  <div class="recipe-card">
    <h3>🍽️ ${recipe.name}</h3>
    <p><strong>⏱️ Time:</strong> ${recipe.time}</p>
    <p><strong>📊 Difficulty:</strong> ${recipe.difficulty}</p>
    <h4>🛒 Ingredients</h4>
    <ul>${recipe.ingredients.map(i=>`<li>${i}</li>`).join('')}</ul>
    <h4>👨‍🍳 Steps</h4>
    <ol>${recipe.instructions.map(s=>`<li>${s}</li>`).join('')}</ol>
  </div>`;
}

function processMessage(text){
  const msg=text.toLowerCase().trim();

  // recipe lookup
  for (const key of Object.keys(recipes)){
    if (msg.includes(key)) return formatRecipe(recipes[key]);
  }

  // knowledge replies
  for (const k of Object.values(knowledgeBase)){
    if (k.keys.some(w=>msg.includes(w))) return k.reply;
  }

  if (/hello|hi|hey|namaste/.test(msg))
    return "Namaste! Ask a dish like 'biryani' or 'paneer butter masala', or ask about spices or substitutes.";

  if (/thank/.test(msg))
    return "You're welcome! Happy cooking! 😊";

  return "I can share recipes like biryani, paneer butter masala, and basic tips on spices and substitutes. Try typing a dish name.";
}

function sendMessage(){
  const input=document.getElementById('userInput');
  const text=input.value.trim();
  if (!text) return;
  displayMessage(text,'user');
  input.value='';
  setTimeout(()=>displayMessage(processMessage(text),'bot'),400);
}

function handleKeyPress(e){ if(e.key==='Enter') sendMessage(); }
function toggleChatbot(){
  const c=document.querySelector('.chatbot-container');
  const t=document.querySelector('.chatbot-toggle');
  if (c.style.display==='none'){ c.style.display='flex'; t.style.display='none'; }
  else { c.style.display='none'; t.style.display='block'; }
}

window.onload=initializeChatbot;
