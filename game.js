const question = document.getElementById("question");
const choices = Array.from(document.getElementsByClassName("choice-text"));

let currentQuestion = {};
let acceptingAnswers = true;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];

let questions = [
    {
        "question": "Which animal is known to have the longest lifespan?",
        "choice1": "Blue Whale",
        "choice2": "Galapagos tortoise",
        "choice3": "Elephant",
        "choice4": "Greenlnad Shark",
        "answer": 4
    },
    {
        "question": "Which planet has the most moons?",
        "choice1": "Neptune",
        "choice2": "Jupiter",
        "choice3": "Saturn",
        "choice4": "Uranus",
        "answer": 3
    },
    {
        "question": "What is the only food that doesn't spoil?",
        "choice1": "Rice",
        "choice2": "Sugar",
        "choice3": "Salt",
        "choice4": "Honey",
        "answer": 4
    },
    {
        "question": "Which country has the most pyramids in the world?",
        "choice1": "South Africa",
        "choice2": "USA",
        "choice3": "Mexico",
        "choice4": "Egypt",
        "answer": 4
    },
    {
        "question": "What is the tallest mountain in the solar system?",
        "choice1": "Mount Everest",
        "choice2": "Makalu",
        "choice3": "Olympus Mons",
        "choice4": "Mauna Kea",
        "answer": 3
    },
    {
        "question": "Which fruit was once considered a symbol of hospitality?",
        "choice1": "Banana",
        "choice2": "Apple",
        "choice3": "Grapes",
        "choice4": "Pineapple",
        "answer": 4
    },
    {
        "question": "What is the smallest bone in the human body?",
        "choice1": "Stapes",
        "choice2": "Femur",
        "choice3": "Ulna",
        "choice4": "Tibia",
        "answer": 1
    },
    {
        "question": "Which bird is known for mimicking human speech?",
        "choice1": "Crow",
        "choice2": "Parrot",
        "choice3": "Sparrow",
        "choice4": "Owl",
        "answer": 2
    },
    {
        "question": "Which element is named after the sun?",
        "choice1": "Hydrogen",
        "choice2": "Carbon",
        "choice3": "Helium",
        "choice4": "Neon",
        "answer": 3
    },
    {
        "question": "Which country invented ice cream?",
        "choice1": "USA",
        "choice2": "China",
        "choice3": "France",
        "choice4": "Italy",
        "answer": 2
    },
    {
        "question": "What is the fastest land animal?",
        "choice1": "Horse",
        "choice2": "Cheetah",
        "choice3": "Lion",
        "choice4": "Greyhound",
        "answer": 2
    },
    {
        "question": "Which ocean is the deepest?",
        "choice1": "Southern Ocean",
        "choice2": "Altantic Ocean",
        "choice3": "Pacific Ocean",
        "choice4": "Indian Ocean",
        "answer": 3
    },
    {
        "question": "Which animal can sleep for up to three years?",
        "choice1": "Snail",
        "choice2": "Johnny",
        "choice3": "Bear",
        "choice4": "Bat",
        "answer": 1
    },
    {
        "question": "Which planet spins the fastest?",
        "choice1": "Neptune",
        "choice2": "Jupiter",
        "choice3": "Saturn",
        "choice4": "Uranus",
        "answer": 2
    },
    {
        "question": "Which country has the most volcanoes?",
        "choice1": "Russia",
        "choice2": "Japan",
        "choice3": "USA",
        "choice4": "Indonesia",
        "answer": 4
    },
    {
        "question": "What color is hippo sweat?",
        "choice1": "Clear",
        "choice2": "Green",
        "choice3": "Red",
        "choice4": "Blue",
        "answer": 3
    },
    {
        "question": "What fruit can float in water because its 25% air?",
        "choice1": "Apple",
        "choice2": "Grapes",
        "choice3": "Banana",
        "choice4": "Pear",
        "answer": 1
    },
    {
        "question": "What is the national animal of Scotland?",
        "choice1": "Eagle",
        "choice2": "Unicorn",
        "choice3": "Wolf",
        "choice4": "Lion",
        "answer": 2
    },
    {
        "question": "How cooked am I for exam block?",
        "choice1": "Not cooked",
        "choice2": "Might be cooked",
        "choice3": "Very cooked",
        "choice4": "Burnt",
        "answer": 4
    },
    {
        "question": "How many hearts does an octopus have?",
        "choice1": "3",
        "choice2": "2",
        "choice3": "4",
        "choice4": "1",
        "answer": 1
    }
]





const CORRECT_BONUS = 10;
const MAX_QUESTION = 20;

startGame = () => {
    questionCounter = 0;
    score = 0;
    availableQuestions = [...questions];
    getNewQuestion();
};

getNewQuestion = () => {

    if(availableQuestions.length === 0 || questionCounter >= MAX_QUESTION){

        return window.location.assign("/end.html");
    }
    questionCounter++;
    const questionIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[questionIndex];
    question.innerText = currentQuestion.question;

    choices.forEach( choice => {
        const number = choice.dataset['number'];
        choice.innerText = currentQuestion['choice' + number];
    });

    availableQuestions.splice(questionIndex, 1);
    acceptingAnswers = true;
};

choices.forEach(choice => {
    choice.addEventListener("click", e => {
      if(!acceptingAnswers) return;

      acceptingAnswers = false;
      const selectedChoice = e.target;
      const selectedAnswer = selectedChoice.dataset["number"];
      
      const classToApply = 
            selectedAnswer == currentQuestion.answer ? "correct" : "incorrect";

      selectedChoice.parentElement.classList.add(classToApply);

      setTimeout( () => {
        selectedChoice.parentElement.classList.remove(classToApply);
        getNewQuestion();
      }, 1000);


    });
});

startGame();