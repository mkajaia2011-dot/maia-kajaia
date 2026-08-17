// ინტერაქტიული ქვიზის ლოგიკა და კითხვების ბანკი
const quizQuestions = [
  {
    id: 1,
    question: "რომელია წყლის (H₂O) უნიკალური ფიზიკური თვისება, რაც განასხვავებს მას თითქმის ყველა სხვა სითხისგან?",
    options: [
      "გაყინვისას მისი მოცულობა იზრდება და სიმკვრივე მცირდება (ყინული წყალზე ტივტივებს)",
      "გახურებისას იშლება წყალბადად და ჟანგბადად 50°C-ზე",
      "მასში მხოლოდ მეტალები იხსნება",
      "იყინება 100°C-ზე და დუღს 0°C-ზე"
    ],
    correct: 0,
    explanation: "სწორია! წყალი უნიკალურია იმით, რომ გაყინვისას (0°C-ზე) კრისტალური მესრის სტრუქტურის გამო ფართოვდება და მისი სიმკვრივე მცირდება. ამიტომ ყინული წყალზე ტივტივებს, რაც იცავს წყალსაცავების ფსკერზე არსებულ ცოცხალ ორგანიზმებს გაყინვისგან."
  },
  {
    id: 2,
    question: "ჩამოთვლილთაგან რომელია ფიზიკური მოვლენის (და არა ქიმიურის) მაგალითი?",
    options: [
      "რკინის ლურსმნის დაჟანგვა ტენიან ჰაერზე",
      "წყლის ადუღება და ორთქლად ქცევა",
      "შაქრის დაწვა და ნახშირად ქცევა",
      "სოდისა და ძმრის შერევისას გაზის გამოყოფა"
    ],
    correct: 1,
    explanation: "სწორია! წყლის ადუღებისას იცვლება მხოლოდ მისი აგრეგატული მდგომარეობა (თხევადიდან აირადში), მაგრამ მოლეკულური შედგენილობა (H₂O) იგივე რჩება. დანარჩენ სამ შემთხვევაში კი წარმოიქმნება სრულიად ახალი ნივთიერებები (ქიმიური მოვლენა)."
  },
  {
    id: 3,
    question: "რა არის ქიმიური გარდაქმნის (რეაქციის) მთავარი განმსაზღვრელი არსი?",
    options: [
      "მხოლოდ ნივთიერების ფორმის ან ზომის შეცვლა",
      "საწყისი ნივთიერებისგან ახალი თვისებების მქონე ახალი ნივთიერების (ან ნივთიერებების) წარმოქმნა",
      "ნივთიერების ტემპერატურის უცვლელად შენარჩუნება",
      "მხოლოდ აგრეგატული მდგომარეობის შეცვლა"
    ],
    correct: 1,
    explanation: "სწორია! ქიმიური მოვლენის დროს ხდება ქიმიური ბმების გარდაქმნა და საწყისი ნივთიერებებისგან (რეაგენტებისგან) მიიღება ახალი ნივთიერებები (პროდუქტები) განსხვავებული თვისებებით."
  },
  {
    id: 4,
    question: "როდესაც სოდას ვურევთ ძმარს, რა მოვლენა მიუთითებს ქიმიური რეაქციის მიმდინარეობაზე?",
    options: [
      "ნახშირორჟანგის (CO₂) აირის ინტენსიური გამოყოფა და ქაფი",
      "სინჯარის მყისიერი გაყინვა ყინულის ლოლუებად",
      "სითხის მკვეთრ ლურჯ ფერში შეღებვა",
      "არანაირი ცვლილება არ ხდება"
    ],
    correct: 0,
    explanation: "სწორია! სოდისა და ძმრის ურთიერთქმედებისას ხდება რეაქცია: NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑. სწორედ ნახშირორჟანგის (CO₂) აირის გამოყოფა და ბუშტუკები არის რეაქციის თვალსაჩინო ნიშანი."
  },
  {
    id: 5,
    question: "ჩამოთვლილთაგან რომელი არ წარმოადგენს ქიმიური რეაქციის თანმხლებ ძირითად ნიშანს?",
    options: [
      "აირის გამოყოფა",
      "ნალექის წარმოქმნა",
      "სითბოს ან სინათლის გამოყოფა/შთანთქმა",
      "ნივთიერების უბრალოდ სხვა ჭურჭელში გადასხმა"
    ],
    correct: 3,
    explanation: "სწორია! ნივთიერების ერთი ჭურჭლიდან მეორეში გადასხმა მექანიკური ქმედებაა და არ წარმოადგენს ქიმიურ რეაქციას. ქიმიური რეაქციის ნიშნებია: აირის გამოყოფა, ნალექი, ფერის ცვლა, სითბოს/სინათლის ეფექტი და სუნის გაჩენა."
  },
  {
    id: 6,
    question: "რატომ იცვლის რკინა ფერს დაჟანგვისას (ვერცხლისფრიდან წითელ-ყავისფერში)?",
    options: [
      "რადგან რკინა დნება ოთახის ტემპერატურაზე",
      "რადგან ჟანგბადთან და წყალთან ურთიერთქმედებით წარმოიქმნება ახალი ნივთიერება — რკინის ოქსიდ-ჰიდრატი (ჟანგი)",
      "რადგან რკინას სცილდება მაგნიტური ველი და ის იქცევა ოქროდ",
      "რადგან რკინა წყალში იხსნება როგორც მარილი"
    ],
    correct: 1,
    explanation: "სწორია! კოროზიის (დაჟანგვის) დროს რკინა შედის ქიმიურ რეაქციაში ჰაერში არსებულ ჟანგბადთან და ტენთან, რის შედეგადაც წარმოიქმნება ახალი ქიმიური ნაერთი (ჟანგი), რომელსაც ყავისფერ-მოწითალო ფერი აქვს."
  },
  {
    id: 7,
    question: "რა ემართება წყლის მოლეკულებს, როდესაც ტემპერატურა 100°C-ს აღემატება?",
    options: [
      "ისინი წყვეტენ მოძრაობას და იყინებიან",
      "მათი კინეტიკური ენერგია იმდენად იზრდება, რომ წყალბადური ბმები ირღვევა და მოლეკულები დიდი სიჩქარით ქაოტურად იფანტებიან (ორთქლი)",
      "მოლეკულები იშლებიან ცალკეულ პროტონებად და ნეიტრონებად",
      "ისინი მძიმდებიან და ჭურჭლის ფსკერზე ილექებიან"
    ],
    correct: 1,
    explanation: "სწორია! დუღილის ტემპერატურაზე (100°C) მოლეკულების სითბური მოძრაობის სიჩქარე აღემატება მოლეკულათაშორისი მიზიდვის ძალებს. წყალი გადადის აირად ფაზაში (ორთქლი) და იკავებს მთელ ხელმისაწვდომ სივრცეს."
  }
];

class QuizManager {
  constructor() {
    this.currentIndex = 0;
    this.score = 0;
    this.userAnswers = [];
    this.quizContainer = document.getElementById("quiz-card-wrapper");
  }

  init() {
    this.currentIndex = 0;
    this.score = 0;
    this.userAnswers = [];
    this.renderQuestion();
  }

  renderQuestion() {
    if (!this.quizContainer) return;

    if (this.currentIndex >= quizQuestions.length) {
      this.renderResults();
      return;
    }

    const q = quizQuestions[this.currentIndex];
    const progressPercent = ((this.currentIndex + 1) / quizQuestions.length) * 100;

    this.quizContainer.innerHTML = `
      <div class="quiz-progress-bar-container">
        <div class="quiz-progress-fill" style="width: ${progressPercent}%"></div>
      </div>
      
      <div class="quiz-header-meta">
        <span class="quiz-counter">კითხვა ${this.currentIndex + 1} / ${quizQuestions.length}</span>
        <span class="quiz-score-badge">ქულა: ${this.score}</span>
      </div>

      <h3 class="quiz-question-text">${q.question}</h3>

      <div class="quiz-options-list">
        ${q.options.map((opt, idx) => `
          <button class="quiz-opt-btn" onclick="quizApp.selectOption(${idx})">
            <span class="opt-letter">${['A', 'B', 'C', 'D'][idx]}</span>
            <span class="opt-text">${opt}</span>
          </button>
        `).join('')}
      </div>

      <div id="quiz-feedback-box" class="quiz-feedback" style="display: none;"></div>
    `;
  }

  selectOption(selectedIndex) {
    const q = quizQuestions[this.currentIndex];
    const isCorrect = selectedIndex === q.correct;
    const buttons = document.querySelectorAll(".quiz-opt-btn");

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correct) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("incorrect");
      }
    });

    if (isCorrect) {
      this.score++;
    }

    const feedbackBox = document.getElementById("quiz-feedback-box");
    if (feedbackBox) {
      feedbackBox.style.display = "block";
      feedbackBox.className = `quiz-feedback ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`;
      feedbackBox.innerHTML = `
        <div class="feedback-title">${isCorrect ? '🎉 სწორია!' : '❌ არასწორია!'}</div>
        <p class="feedback-desc">${q.explanation}</p>
        <button class="btn btn-primary next-q-btn" onclick="quizApp.nextQuestion()">
          ${this.currentIndex < quizQuestions.length - 1 ? 'შემდეგი კითხვა ➔' : 'შედეგების ნახვა 🏆'}
        </button>
      `;
    }
  }

  nextQuestion() {
    this.currentIndex++;
    this.renderQuestion();
  }

  renderResults() {
    const total = quizQuestions.length;
    const percentage = Math.round((this.score / total) * 100);
    let message = "";
    let medal = "🌟";

    if (percentage === 100) {
      message = "შესანიშნავია! თქვენ უნაკლოდ იცით ქიმიის ფუნდამენტური ასპექტები!";
      medal = "🥇";
    } else if (percentage >= 70) {
      message = "ძალიან კარგი შედეგია! კარგად გესმით ნივთიერებები და გარდაქმნები.";
      medal = "🥈";
    } else {
      message = "კარგი მცდელობაა! გადახედეთ თეორიულ მასალასა და ვირტუალურ ლაბორატორიას და სცადეთ თავიდან.";
      medal = "🥉";
    }

    this.quizContainer.innerHTML = `
      <div class="quiz-results-card">
        <div class="medal-icon">${medal}</div>
        <h2>ტესტირება დასრულდა!</h2>
        <div class="score-circle">
          <span class="score-num">${this.score}</span> / ${total}
          <div class="score-percent">(${percentage}%)</div>
        </div>
        <p class="results-message">${message}</p>
        <button class="btn btn-primary restart-btn" onclick="quizApp.init()">
          🔄 თავიდან გავლა
        </button>
      </div>
    `;
  }
}
