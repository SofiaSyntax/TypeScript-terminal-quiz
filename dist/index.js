"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
let questions = [
    { text: "Finish the lyric: 'Sweet dreams are made of ____'", correctAnswer: "This", help: "One word, starts with 'T'." },
    { text: "Emoji riddle: 🎸🔥👑 (Who is this?)", correctAnswer: "Elvis Presley", help: "Known as the King of Rock 'n' Roll." },
    { text: "Which instrument has 88 keys but can’t open a single door?", correctAnswer: "Piano", help: "A large keyboard instrument." },
    { text: "If you mix rock and opera, which famous British band comes to mind?", correctAnswer: "Queen", help: "They wrote 'Bohemian Rhapsody'." },
    { text: "Who sang the line: 'I’m gonna swing from the chandelier, from the chandelier…'?", correctAnswer: "Sia", help: "Australian singer, also wrote 'Elastic Heart'." },
    { text: "Which of these is NOT a real music genre: Jazz, K-Pop, Flop-Hop, Reggae?", correctAnswer: "Flop-Hop", help: "It rhymes with 'stop'." },
    { text: "Which Disney movie features the song 'Let It Go'?", correctAnswer: "Frozen", help: "Princesses Anna and Elsa." },
    { text: "Which artist once released an album only available on a USB stick hidden inside a chocolate bar?", correctAnswer: "Prince", help: "The artist behind 'Purple Rain'." },
    { text: "How many members are there in the group BTS?", correctAnswer: 7, help: "More than 5, fewer than 9." },
    { text: "True or False: Michael Jackson’s album 'Thriller' is the best-selling album of all time.", correctAnswer: true, help: "It features the iconic song 'Beat It' and the famous zombie music video." }
];
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
function checkAnswer(question, userAnswer) {
    let correct = false;
    if (typeof question.correctAnswer === "string") {
        correct = userAnswer.trim().toLowerCase() === question.correctAnswer.toLowerCase();
    }
    else if (typeof question.correctAnswer === "number") {
        correct = Number(userAnswer) === question.correctAnswer;
    }
    else if (typeof question.correctAnswer === "boolean") {
        const normalized = userAnswer.trim().toLowerCase();
        const asBool = normalized === "true" || normalized === "t" || normalized === "yes" || normalized === "y";
        correct = asBool === question.correctAnswer;
    }
    if (correct) {
        console.log("Correct! +1 points");
        return 1;
    }
    else {
        console.log(`Wrong! -1 point (Correct answer: ${question.correctAnswer})`);
        return -1;
    }
}
async function main() {
    const rl = node_readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    let score = 0;
    for (const q of questions) {
        console.log(q.text);
        let answer;
        if (q.help) {
            answer = await ask(rl, "(Type 'y' for hint, or answer directly): ");
        }
        else {
            answer = await ask(rl, "Your answer: ");
        }
        // If user asks for hint
        if (answer.trim().toLowerCase() === "y" && q.help) {
            console.log("💡 Hint:", q.help);
            answer = await ask(rl, "Your answer: ");
        }
        score += checkAnswer(q, answer);
        console.log();
    }
    console.log(`Your final score is: ${score} out of 10 points`);
    rl.close();
}
main();
