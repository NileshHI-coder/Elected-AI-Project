/* ── ElectEd AI Assistant — script.js ─────────────────── */

// Predefined keyword responses for Indian election topics
const BOT_RESPONSES = {
  voter: {
    keywords: ["voter", "register", "registration", "enroll", "electoral roll", "voter id", "epic"],
    reply: `<strong>🗒 Voter Registration in India</strong><br><br>
To register as a voter in India, you must:<br><br>
<ul style="padding-left:1.2rem; margin-top:4px;">
  <li>Be an <strong>Indian citizen aged 18+</strong> by January 1 of the qualifying year</li>
  <li>Have a permanent residence in the constituency where you register</li>
</ul><br>
<strong>How to register:</strong><br>
<ol style="padding-left:1.2rem; margin-top:4px;">
  <li>Visit <a href="https://voters.eci.gov.in" target="_blank" style="color:#1D5FAA;">voters.eci.gov.in</a> or the Voter Helpline App</li>
  <li>Fill <strong>Form 6</strong> with proof of age and address</li>
  <li>Submit Aadhaar, PAN, or Passport as ID proof</li>
  <li>Track your application status online</li>
</ol><br>
You can also register at your nearest Electoral Registration Officer (ERO) or through BLOs (Booth Level Officers).`
  },

  evm: {
    keywords: ["evm", "electronic voting", "voting machine", "ballot unit", "control unit", "vvpat"],
    reply: `<strong>🖥 Electronic Voting Machine (EVM)</strong><br><br>
India uses EVMs — tamper-proof electronic devices that replaced paper ballots for efficiency and accuracy.<br><br>
<strong>How an EVM works:</strong><br>
<ul style="padding-left:1.2rem; margin-top:4px;">
  <li><strong>Control Unit</strong> — held by the Presiding Officer; activates the ballot unit for each voter</li>
  <li><strong>Ballot Unit</strong> — inside the voting compartment; shows candidate names and party symbols</li>
  <li>Voter presses the button next to their choice — a beep confirms the vote</li>
</ul><br>
<strong>VVPAT (Voter Verifiable Paper Audit Trail)</strong> generates a paper slip showing your vote, displayed for 7 seconds so voters can verify, then dropped into a sealed box.<br><br>
EVMs are manufactured by <strong>BEL and ECIL</strong> under ECI supervision and undergo rigorous multi-stage testing before each election.`
  },

  nota: {
    keywords: ["nota", "none of the above", "reject", "reject all candidates"],
    reply: `<strong>✖ NOTA — None of the Above</strong><br><br>
NOTA was introduced following a <strong>Supreme Court order in September 2013</strong>, allowing voters to formally reject all candidates on the ballot.<br><br>
<strong>Key facts about NOTA:</strong><br>
<ul style="padding-left:1.2rem; margin-top:4px;">
  <li>The NOTA button is the <strong>last option on the EVM</strong>, represented by a crossed-out ballot symbol</li>
  <li>It records voter disapproval officially, unlike spoiling a ballot</li>
  <li>India is among ~25 countries worldwide offering a formal "none" option</li>
  <li><strong>Important:</strong> NOTA votes do not invalidate the election — the candidate with the next highest valid votes still wins</li>
  <li>If NOTA gets the most votes, a <strong>re-election is NOT triggered</strong> under current law</li>
</ul><br>
NOTA provides citizens a powerful tool to signal dissatisfaction with all available candidates.`
  },

  "lok sabha": {
    keywords: ["lok sabha", "parliament", "lower house", "mp", "member of parliament", "general election", "prime minister election"],
    reply: `<strong>🏛 Lok Sabha Elections</strong><br><br>
The <strong>Lok Sabha</strong> (House of the People) is the lower house of India's Parliament and the primary legislative body.<br><br>
<strong>Key facts:</strong><br>
<ul style="padding-left:1.2rem; margin-top:4px;">
  <li><strong>543 elected constituencies</strong> across India + 2 nominated Anglo-Indian seats (now discontinued)</li>
  <li>Elections held every <strong>5 years</strong> unless dissolved earlier by the President on PM's advice</li>
  <li><strong>First-Past-The-Post</strong> system: candidate with most votes in a constituency wins</li>
  <li>A party or coalition needs <strong>272+ seats</strong> (majority) to form the government</li>
  <li>The majority leader is invited by the President to become <strong>Prime Minister</strong></li>
  <li>Elections are conducted in <strong>multiple phases</strong> over several weeks across India</li>
</ul><br>
The most recent General Elections were held in 2024, with over <strong>960 million eligible voters</strong> — the world's largest democratic exercise.`
  },

  rajya: {
    keywords: ["rajya sabha", "upper house", "council of states", "rajya"],
    reply: `<strong>🏛 Rajya Sabha — The Upper House</strong><br><br>
The Rajya Sabha (Council of States) is the upper house of India's Parliament with <strong>245 members</strong> (233 elected + 12 nominated by the President).<br><br>
<strong>Key differences from Lok Sabha:</strong><br>
<ul style="padding-left:1.2rem; margin-top:4px;">
  <li>Members are <strong>NOT directly elected</strong> by the public — they are elected by State Legislative Assemblies</li>
  <li>Rajya Sabha is a <strong>permanent body</strong> — it cannot be dissolved</li>
  <li>One-third of members retire every <strong>two years</strong></li>
  <li>Members serve <strong>6-year terms</strong></li>
  <li>The Vice President of India serves as the <strong>ex-officio Chairman</strong></li>
</ul><br>
Rajya Sabha represents the interests of India's states and UTs at the national legislative level.`
  },

  "election commission": {
    keywords: ["election commission", "eci", "chief election commissioner", "cec"],
    reply: `<strong>⚖ Election Commission of India (ECI)</strong><br><br>
Established in <strong>1950 under Article 324</strong> of the Indian Constitution, the ECI is an autonomous constitutional body that ensures free and fair elections.<br><br>
<strong>Structure:</strong><br>
<ul style="padding-left:1.2rem; margin-top:4px;">
  <li>Led by the <strong>Chief Election Commissioner (CEC)</strong></li>
  <li>Supported by <strong>Election Commissioners</strong> (usually 2)</li>
  <li>CEC can only be removed through impeachment by Parliament</li>
</ul><br>
<strong>Key functions:</strong><br>
<ul style="padding-left:1.2rem; margin-top:4px;">
  <li>Superintends, directs, and controls elections to Parliament and State Legislatures</li>
  <li>Announces election schedule and enforces Model Code of Conduct</li>
  <li>Registers and regulates political parties</li>
  <li>Sets limits on election expenditure</li>
</ul>`
  },

  "model code": {
    keywords: ["model code", "mcc", "code of conduct", "election conduct"],
    reply: `<strong>📜 Model Code of Conduct (MCC)</strong><br><br>
The MCC is a set of guidelines issued by the ECI that comes into effect the moment elections are announced and remains active until results are declared.<br><br>
<strong>What the MCC governs:</strong><br>
<ul style="padding-left:1.2rem; margin-top:4px;">
  <li>Conduct of political parties and candidates — no hate speech, no voter bribery</li>
  <li>The ruling government cannot announce new schemes or policies that could influence voters</li>
  <li>Use of government machinery or funds for campaigning is prohibited</li>
  <li>Election rallies and meetings must follow ECI guidelines on timing and permission</li>
  <li>Paid news and exit polls are regulated</li>
</ul><br>
While not a statutory law, the MCC is backed by the ECI's constitutional authority under Article 324 and is taken seriously by all parties.`
  },

  constituency: {
    keywords: ["constituency", "seat", "ward", "polling booth", "polling station"],
    reply: `<strong>📍 Electoral Constituencies in India</strong><br><br>
India is divided into electoral constituencies at multiple levels:<br><br>
<ul style="padding-left:1.2rem; margin-top:4px;">
  <li><strong>543 Lok Sabha constituencies</strong> (Parliamentary Constituencies)</li>
  <li><strong>4,120+ Vidhan Sabha constituencies</strong> (State Assembly)</li>
  <li>Each state is divided into assembly segments, which together form Parliamentary Constituencies</li>
</ul><br>
<strong>Delimitation</strong> is the process of redrawing constituency boundaries — done by the Delimitation Commission based on the Census, last conducted for 2008 elections.<br><br>
Each constituency has multiple <strong>polling booths</strong> (stations). There are over <strong>1 million polling stations</strong> across India in general elections.`
  },

  "vidhan sabha": {
    keywords: ["vidhan sabha", "state assembly", "legislative assembly", "mla", "chief minister"],
    reply: `<strong>🏛 Vidhan Sabha — State Legislative Assembly</strong><br><br>
Each Indian state has a Vidhan Sabha (State Legislative Assembly). Members (MLAs) are directly elected by voters.<br><br>
<strong>Key facts:</strong><br>
<ul style="padding-left:1.2rem; margin-top:4px;">
  <li>The party with a majority of seats forms the state government</li>
  <li>Its leader is invited by the Governor to become <strong>Chief Minister</strong></li>
  <li>State assemblies have between <strong>60 and 403 members</strong> depending on the state</li>
  <li>Elections every <strong>5 years</strong></li>
  <li>Some states also have an upper house — <strong>Vidhan Parishad</strong> (Legislative Council)</li>
</ul>`
  }
};

// ─── UTILITY FUNCTIONS ──────────────────────────────────

function getTime() {
  const now = new Date();
  return now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function autoResize(el) {
  el.style.height = "auto";
  el.style.height = Math.min(el.scrollHeight, 120) + "px";
}

function scrollToBottom() {
  const area = document.getElementById("chatArea");
  area.scrollTo({ top: area.scrollHeight, behavior: "smooth" });
}

// ─── RENDER MESSAGES ────────────────────────────────────

function appendUserMessage(text) {
  const area = document.getElementById("chatArea");
  const row = document.createElement("div");
  row.className = "message-row user-row";
  row.innerHTML = `
    <div class="avatar user-avatar">You</div>
    <div class="bubble user-bubble">
      ${escapeHtml(text)}
      <div class="bubble-time">${getTime()}</div>
    </div>`;
  area.appendChild(row);
  scrollToBottom();
}

function appendBotMessage(html, isError = false) {
  const area = document.getElementById("chatArea");
  const typingRow = document.getElementById("typingRow");
  if (typingRow) typingRow.remove();

  const row = document.createElement("div");
  row.className = "message-row bot-row";
  row.innerHTML = `
    <div class="avatar bot-avatar">🗳️</div>
    <div class="bubble bot-bubble${isError ? " error-bubble" : ""}">
      ${isError ? "" : '<div class="bubble-label">ElectEd AI</div>'}
      ${html}
      <div class="bubble-time">${getTime()}</div>
    </div>`;
  area.appendChild(row);
  scrollToBottom();
}

function showTyping() {
  const area = document.getElementById("chatArea");
  const row = document.createElement("div");
  row.className = "message-row bot-row";
  row.id = "typingRow";
  row.innerHTML = `
    <div class="avatar bot-avatar">🗳️</div>
    <div class="bubble bot-bubble">
      <div class="typing-indicator">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>`;
  area.appendChild(row);
  scrollToBottom();
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

// ─── KEYWORD MATCHING ────────────────────────────────────

function findPredefinedResponse(text) {
  const lower = text.toLowerCase();
  for (const key in BOT_RESPONSES) {
    const entry = BOT_RESPONSES[key];
    if (entry.keywords.some(kw => lower.includes(kw))) {
      return entry.reply;
    }
  }
  return null;
}

// ─── SEND MESSAGE ────────────────────────────────────────

async function sendMessage() {
  const input = document.getElementById("userInput");
  const sendBtn = document.getElementById("sendBtn");
  const text = input.value.trim();

  if (!text) return;

  // Render user message
  appendUserMessage(text);
  input.value = "";
  input.style.height = "auto";
  sendBtn.disabled = true;

  // Show typing indicator
  showTyping();

  // Check predefined responses first
  const predefined = findPredefinedResponse(text);

  if (predefined) {
    setTimeout(() => {
      appendBotMessage(predefined);
      sendBtn.disabled = false;
      input.focus();
    }, 700 + Math.random() * 500);
    return;
  }

  // Fallback to backend API
  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text })
    });

    if (!res.ok) throw new Error(`Server error: ${res.status}`);

    const data = await res.json();
    const reply = data.response || "I'm sorry, I didn't get a response. Please try again.";
    appendBotMessage(escapeHtml(reply));

  } catch (err) {
    console.error("Chat API error:", err);
    appendBotMessage(
      "⚠️ I'm having trouble connecting right now. Please try again in a moment, or visit <a href='https://eci.gov.in' target='_blank' style='color:#1D5FAA;'>eci.gov.in</a> for official election information.",
      true
    );
  } finally {
    sendBtn.disabled = false;
    input.focus();
  }
}

// ─── QUICK SEND (pill buttons) ───────────────────────────

function sendQuick(text) {
  const input = document.getElementById("userInput");
  input.value = text;
  sendMessage();
}

// ─── KEYBOARD HANDLER ────────────────────────────────────

function handleKey(event) {
  const input = event.target;
  autoResize(input);

  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
}

// ─── INIT ────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("userInput");
  if (input) {
    input.addEventListener("input", () => autoResize(input));
    input.focus();
  }
});
