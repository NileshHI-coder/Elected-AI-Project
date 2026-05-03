# 🗳️ ElectEd AI – Election Information Chatbot

ElectEd AI is a web-based chatbot designed to provide accurate and quick information about the Indian election system. It combines a **rule-based response system** with **AI-powered dynamic responses** to deliver both reliability and flexibility.

---

## 🚀 Features

* 📚 Predefined answers for common election topics (voter registration, EVM, NOTA, etc.)
* 🤖 AI-powered responses for complex or unknown queries
* ⚡ Hybrid chatbot (Keyword Matching + AI)
* 💻 Simple and interactive user interface
* 🔐 Secure handling of API keys using environment variables

---

## 🧠 Working Principle

The chatbot follows a hybrid approach:

1. User enters a query
2. System checks for predefined keyword matches
3. If a match is found → instant response is returned
4. If no match → query is sent to AI model
5. AI generates a dynamic response

This ensures:

* Fast responses for common queries
* Intelligent answers for new or complex questions

---

## 🏗️ Technology Used

* Backend: Python (Flask)
* Frontend: HTML, CSS, JavaScript
* AI Integration: Google Gemini

---

## ⚠️ Important Note on AI API Limitation

During development, an issue was encountered with the AI API:

* The free-tier API sometimes returns errors such as:

  * `Quota exceeded`
  * `limit: 0`
* This means the project **does not have active usage quota**, even though the API key is valid.

### 🔍 Reason

The limitation is due to:

* Free-tier restrictions imposed by the API provider
* Project-level quota settings (not code-related)
* Regional or account-based access limitations

---

## 🛠️ How the System Handles This

To ensure the chatbot still works properly:

* ✅ A **fallback mechanism** is implemented
* ✅ Predefined responses handle most important queries
* ✅ Even if AI fails, the chatbot continues functioning

---

## 🎯 Conclusion

ElectEd AI demonstrates a **hybrid chatbot architecture**, where:

* Rule-based logic ensures reliability
* AI integration enhances intelligence

Even with API limitations, the system remains **functional, user-friendly, and informative**, making it suitable for educational and demonstration purposes.

---

## 👨‍💻 Author

Developed by Nilesh Prajapati
