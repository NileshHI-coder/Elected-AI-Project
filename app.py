from flask import Flask, request, jsonify
from dotenv import load_dotenv
import os
import google.generativeai as genai
from flask import render_template

load_dotenv()

# Create client

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.0-flash")

app = Flask(__name__)

# Your keyword responses
keyword_responses = {
       "voter": "To register as a voter in India, you need to be an Indian citizen aged 18 or above. You can register online at voters.eci.gov.in or visit your local Electoral Registration Officer (ERO). You'll need documents like Aadhaar, PAN, or Passport as proof of identity and address.",
        "evm": "An Electronic Voting Machine (EVM) is a simple electronic device used to record votes in Indian elections. It consists of two units — the Control Unit (with the polling officer) and the Balloting Unit (in the voting compartment). EVMs are tamper-proof, battery-operated, and approved by the Election Commission of India.",
        "nota": "NOTA stands for 'None of the Above'. It was introduced by the Supreme Court of India in 2013, allowing voters to reject all candidates on the ballot. The NOTA button is the last option on the EVM. However, even if NOTA gets the most votes, the candidate with the next highest votes still wins.",
        "lok sabha": "The Lok Sabha is the lower house of India's Parliament. It consists of 543 elected constituencies across India. Elections are held every 5 years (unless dissolved early). The party or coalition with 272+ seats forms the government, and its leader becomes the Prime Minister.",
        "rajya sabha": "The Rajya Sabha is the upper house of India's Parliament with 245 members. Unlike Lok Sabha, Rajya Sabha members are not directly elected by the public — they are elected by State Legislative Assemblies. One-third of members retire every two years.",
        "election commission": "The Election Commission of India (ECI) is a constitutional body established in 1950 under Article 324 of the Constitution. It is headed by the Chief Election Commissioner (CEC) and is responsible for overseeing, directing, and controlling the preparation of electoral rolls and conduct of elections.",
        "constituency": "India is divided into electoral constituencies for the purpose of elections. There are 543 Lok Sabha constituencies (parliamentary) and 4,120+ Vidhan Sabha constituencies (state assembly). Each constituency elects one representative through the First-Past-The-Post voting system.",
        "ballot": "In India, Electronic Voting Machines (EVMs) have largely replaced paper ballots. Each ballot unit displays candidate names and their party symbols. Voters press the button next to their preferred candidate. A Voter Verifiable Paper Audit Trail (VVPAT) generates a printed slip for verification.",
        "president": "The President of India is elected indirectly by an Electoral College consisting of elected members of both Houses of Parliament and elected members of Legislative Assemblies of States and UTs. The President serves a 5-year term and is the constitutional head of state.",
        "prime minister": "The Prime Minister of India is the head of government. The President appoints the leader of the party/coalition with a majority in Lok Sabha as PM. The PM advises the President on key appointments and leads the Council of Ministers.",
        "vidhan sabha": "The Vidhan Sabha (State Legislative Assembly) is the lower house of each state's legislature. Members are directly elected by voters in state constituencies. The party with a majority forms the state government, and its leader becomes the Chief Minister.",
        "schedule": "Indian general elections are conducted in multiple phases spread over several weeks to ensure adequate deployment of security forces. The Election Commission announces the election schedule, including dates for nomination, scrutiny, withdrawal, voting, and counting of votes.",
        "model code": "The Model Code of Conduct (MCC) is a set of guidelines issued by the ECI that comes into effect as soon as elections are announced. It regulates the conduct of political parties, candidates, and governments to ensure free and fair elections.",
        "voter id": "A Voter ID, also known as EPIC (Electors Photo Identity Card), is issued by the Election Commission of India. It serves as both identity proof and proof of registration as a voter.",
        "epic": "EPIC stands for Electors Photo Identity Card. It is the official voter ID card issued by the Election Commission of India to eligible voters.",
        "eligibility": "To be eligible to vote in India, a person must be a citizen of India, at least 18 years old, and registered in the electoral roll of their constituency.",
        "election process": "The election process in India includes announcement of schedule, nomination filing, scrutiny, campaigning, voting, counting of votes, and declaration of results.",
        "first past the post": "India follows the First-Past-The-Post system, where the candidate who receives the highest number of votes in a constituency wins, even if they do not have an absolute majority.",
        "by election": "A by-election is conducted to fill a vacancy in a constituency that arises due to resignation, death, or disqualification of a sitting member before the end of their term.",
        "general election": "General elections are held to elect members of the Lok Sabha. These elections usually take place every 5 years unless dissolved earlier.",
        "state election": "State elections are conducted to elect members of the Vidhan Sabha (State Legislative Assembly). These are held every 5 years in each state.",
        "symbol": "Each political party in India is assigned a unique election symbol by the Election Commission, which helps voters identify candidates, especially in rural areas.",
        "independent candidate": "An independent candidate is a person contesting elections without being affiliated with any political party.",
        "coalition": "A coalition government is formed when multiple political parties join together to achieve a majority in the legislature.",
        "majority": "A party or coalition needs at least 272 seats in Lok Sabha to form the central government in India.",
        "vvp": "VVPAT stands for Voter Verifiable Paper Audit Trail. It allows voters to verify that their vote has been cast correctly by displaying a printed slip.",
        "security deposit": "Candidates contesting elections must deposit a security amount. This amount is forfeited if the candidate fails to secure a minimum percentage of votes.",
        "nomination": "Nomination is the process by which a candidate officially files their application to contest an election, along with required documents and deposit.",
        "campaign": "Election campaigning involves political parties and candidates promoting their policies and persuading voters through rallies, advertisements, and public meetings.",
        "exit poll": "An exit poll is a survey conducted immediately after voters have cast their votes to predict election outcomes.",
        "opinion poll": "An opinion poll is conducted before elections to understand public sentiment and predict possible outcomes.",
        "counting": "Counting of votes is conducted after polling is completed. Votes recorded in EVMs are counted and results are declared by the Election Commission.",
        "result": "Election results are officially declared by the Election Commission after counting is completed. The candidate with the highest votes is declared the winner."
}


@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    user_input = request.json["message"].lower()

    # Keyword match
    for key in keyword_responses:
        if key in user_input:
            return jsonify({"response": keyword_responses[key]})

    # Gemini AI
    try:
        response = model.generate_content(
            contents=f"You are an Indian election assistant. Answer shortly.\nUser: {user_input}"
        )

        reply = response.text

    except Exception as e:
        print("ERROR:", e) 
        reply = "Error connecting to AI."

    return jsonify({"response": reply})
if __name__ == "__main__":
    app.run(debug=True)