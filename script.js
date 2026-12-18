
const categories = [
  "Science",
  "Technology",
  "Mathematics",
  "History",
  "Geography",
  "English",
  "Health",
  "Money",
  "Life Skills",
  "Environment",
  "Arts"
];

const knowledge = [
  {
    category: "Science",
    keywords: ["photosynthesis", "plants make food"],
    question: "What is photosynthesis?",
    answer: `Photosynthesis is the process through which green plants make their own food using sunlight, water and carbon dioxide.

During this process:
1. Roots absorb water from the soil.
2. Leaves absorb carbon dioxide from the air.
3. Chlorophyll captures energy from sunlight.
4. The plant uses this energy to produce glucose.
5. Oxygen is released into the atmosphere.

Photosynthesis is important because it provides food for plants and releases oxygen needed by many living organisms.`
  },
  {
    category: "Science",
    keywords: ["gravity", "force that pulls", "earth pulls"],
    question: "What is gravity?",
    answer: `Gravity is a natural force of attraction between objects that have mass.

On Earth, gravity pulls objects towards the planet's centre. It keeps people on the ground, causes objects to fall and helps keep the Moon in orbit around Earth.

Gravity is one of the fundamental interactions in nature.`
  },
  {
    category: "Technology",
    keywords: ["artificial intelligence", "what is ai", "meaning of ai"],
    question: "What is artificial intelligence?",
    answer: `Artificial intelligence, commonly called AI, is a field of computing concerned with creating computer systems that can perform tasks associated with human intelligence.

Examples include:
- Recognising speech.
- Understanding written language.
- Identifying objects in images.
- Finding patterns in information.
- Helping people solve problems.

AI systems can be useful in education, medicine, transport and many other fields.`
  },
  {
    category: "Technology",
    keywords: ["computer", "what is a computer"],
    question: "What is a computer?",
    answer: `A computer is an electronic device that receives data, processes it, stores information and produces results.

The main stages are:
1. Input: receiving information.
2. Processing: working on the information.
3. Output: displaying the result.
4. Storage: keeping information for later use.

Examples include desktop computers, laptops, tablets and smartphones.`
  },
  {
    category: "Mathematics",
    keywords: ["mathematics", "what is maths", "what is math"],
    question: "What is mathematics?",
    answer: `Mathematics is the study of numbers, quantities, shapes, patterns and relationships.

Its major branches include:
- Arithmetic: basic calculations.
- Algebra: symbols and equations.
- Geometry: shapes and space.
- Statistics: collecting and analysing data.
- Trigonometry: relationships between angles and sides.

Mathematics is used in science, engineering, business, technology and everyday life.`
  },
  {
    category: "History",
    keywords: ["history", "what is history"],
    question: "What is history?",
    answer: `History is the study of past events, people, societies and civilisations.

Historians use documents, photographs, artefacts, buildings and oral accounts to investigate the past.

Studying history helps us understand how societies developed and how past events influenced the present.`
  },
  {
    category: "Geography",
    keywords: ["geography", "what is geography"],
    question: "What is geography?",
    answer: `Geography is the study of Earth's physical features, environments, people and places.

Its two broad branches are:
- Physical geography: landforms, climate, rivers and natural processes.
- Human geography: population, settlements, cultures and economic activities.

Geography helps us understand how people interact with their environment.`
  },
  {
    category: "English",
    keywords: ["noun", "what is a noun"],
    question: "What is a noun?",
    answer: `A noun is a word used to name a person, place, animal, thing or idea.

Examples:
- Person: teacher.
- Place: Nigeria.
- Animal: lion.
- Thing: book.
- Idea: freedom.

Nouns are an important part of sentence construction.`
  },
  {
    category: "Health",
    keywords: ["balanced diet", "healthy diet"],
    question: "What is a balanced diet?",
    answer: `A balanced diet provides the body with different nutrients in appropriate amounts.

These include:
- Carbohydrates for energy.
- Proteins for growth and repair.
- Fats for energy and other body functions.
- Vitamins and minerals for normal body processes.
- Fibre for digestive health.
- Water for hydration.

Eating a variety of foods helps support good health.`
  },
  {
    category: "Money",
    keywords: ["budget", "what is budgeting"],
    question: "What is a budget?",
    answer: `A budget is a plan for how money will be received, saved and spent.

A simple budget can include:
1. Income: money received.
2. Needs: essential expenses.
3. Wants: non-essential spending.
4. Savings: money kept for future use.

Budgeting helps people organise their finances and make informed spending decisions.`
  },
  {
    category: "Life Skills",
    keywords: ["communication", "communication skills"],
    question: "What is communication?",
    answer: `Communication is the process of sharing information, ideas and feelings between people.

Common forms include:
- Verbal communication.
- Written communication.
- Non-verbal communication.
- Visual communication.

Good communication involves listening carefully, expressing ideas clearly and respecting others.`
  },
  {
    category: "Environment",
    keywords: ["pollution", "what is pollution"],
    question: "What is pollution?",
    answer: `Pollution is the introduction of harmful substances or forms of energy into the environment.

Major types include:
- Air pollution.
- Water pollution.
- Soil pollution.
- Noise pollution.

Pollution can harm people, wildlife and ecosystems. Reducing waste, using resources responsibly and protecting natural environments can help limit it.`
  },
  {
    category: "Arts",
    keywords: ["art", "what is art"],
    question: "What is art?",
    answer: `Art is a form of human expression and creativity.

Examples include painting, drawing, sculpture, music, dance, photography and drama.

Art can communicate emotions, tell stories, preserve culture and encourage people to think about the world around them.`
  }
];

const chat = document.getElementById("chat");
const input = document.getElementById("userInput");
const form = document.getElementById("chatForm");

let conversation = JSON.parse(
  localStorage.getItem("noir_history") || "[]"
);

function saveHistory() {
  localStorage.setItem(
    "noir_history",
    JSON.stringify(conversation)
  );
}

function addMessage(sender, message) {
  const box = document.createElement("div");
  box.className = `message ${sender}`;

  const heading = document.createElement("strong");
  heading.textContent = sender === "user" ? "You" : "NOIR AI";

  const content = document.createElement("div");
  content.textContent = message;

  box.appendChild(heading);
  box.appendChild(content);
  chat.appendChild(box);

  chat.scrollTop = chat.scrollHeight;
}

function findAnswer(question) {
  const text = question.toLowerCase();

  if (/^[\d\s()+*/.%\-]+$/.test(text)) {
    try {
      const safeExpression = text.replace(/%/g, "/100");
      if (/^[\d\s()+*/.\-]+$/.test(safeExpression)) {
        return "The answer is " + Function(
          `"use strict"; return (${safeExpression})`
        )();
      }
    } catch {
      return "I could not calculate that expression.";
    }
  }

  for (const item of knowledge) {
    const words = [item.question, ...item.keywords];

    for (const word of words) {
      if (text.includes(word.toLowerCase())) {
        return item.answer;
      }
    }
  }

  return `I don't have enough information in my offline knowledge base to answer that question yet.

Try asking about science, technology, mathematics, history, geography, English, health, money, life skills, the environment or arts.

NOIR AI can only answer questions covered by its current built-in knowledge.`;
}

function sendMessage(message) {
  message = message.trim();

  if (!message) return;

  const welcome = chat.querySelector(".welcome");
  if (welcome) welcome.remove();

  addMessage("user", message);

  const answer = findAnswer(message);
  addMessage("bot", answer);

  conversation.push({
    user: message,
    assistant: answer,
    time: new Date().toISOString()
  });

  saveHistory();
  input.value = "";
}

form.addEventListener("submit", function(event) {
  event.preventDefault();
  sendMessage(input.value);
});

document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.textContent);
  });
});

const categoryBox = document.getElementById("categories");

categories.forEach(category => {
  const button = document.createElement("button");
  button.textContent = category;

  button.addEventListener("click", () => {
    sendMessage("Tell me about " + category);
  });

  categoryBox.appendChild(button);
});

document.getElementById("newChat").addEventListener("click", () => {
  chat.innerHTML = `
    <div class="welcome">
      <h1>Welcome to NOIR AI</h1>
      <p>Ask me about science, technology, mathematics, history and more.</p>
    </div>
  `;
});

document.getElementById("clearHistory").addEventListener("click", () => {
  conversation = [];
  localStorage.removeItem("noir_history");
  chat.innerHTML = "";
});

document.getElementById("exportChat").addEventListener("click", () => {
  const file = new Blob(
    [JSON.stringify(conversation, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = url;
  link.download = "noir-ai-conversation.json";
  link.click();

  URL.revokeObjectURL(url);
});

// Restore previous conversation
conversation.forEach(item => {
  addMessage("user", item.user);
  addMessage("bot", item.assistant);
});
