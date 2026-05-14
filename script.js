const books = [
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        year: 2008,
        isRead: true
    },
    {
        title: "JavaScript: The Good Parts",
        author: "Douglas Crockford",
        year: 2008,
        isRead: false
    },
    {
        title: "Eloquent JavaScript",
        author: "Marijn Haverbeke",
        year: 2018,
        isRead: true
    },
    {
        title: "You Don’t Know JS",
        author: "Kyle Simpson",
        year: 2015,
        isRead: false
    }
];

function getBookMessages(booksArray) {
    const messages = [];

    for (const book of booksArray) {
        if (book.isRead) {
            messages.push(`Вже прочитано: '${book.title}' автора ${book.author} (${book.year})`);
        } else {
            messages.push(`Слід прочитати: '${book.title}' автора ${book.author} (${book.year})`);
        }
    }

    return messages;
}

const toCamelCase = (text) => {
    const words = text
        .toLowerCase()
        .split(/[\s_-]+/)
        .filter((word) => word.length > 0);

    if (words.length === 0) {
        return "";
    }

    return words
        .map((word, index) => {
            if (index === 0) {
                return word;
            }

            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join("");
};

function caesarCipher(str, shift, decrypt = false) {
    const lowerAlphabet = "abcdefghijklmnopqrstuvwxyz";
    const upperAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const direction = decrypt ? -1 : 1;
    const normalizedShift = ((shift % 26) + 26) % 26;
    let result = "";

    for (const char of str) {
        if (lowerAlphabet.includes(char)) {
            const currentIndex = lowerAlphabet.indexOf(char);
            const newIndex = (currentIndex + direction * normalizedShift + 26) % 26;
            result += lowerAlphabet[newIndex];
        } else if (upperAlphabet.includes(char)) {
            const currentIndex = upperAlphabet.indexOf(char);
            const newIndex = (currentIndex + direction * normalizedShift + 26) % 26;
            result += upperAlphabet[newIndex];
        } else {
            result += char;
        }
    }

    return result;
}

function runAllTasks() {
    const output = [];

    output.push("=== ЛАБОРАТОРНА РОБОТА №11 ===");
    output.push("Варіант №3");
    output.push("");

    output.push("=== Завдання 3. Трекер прочитаних книг ===");
    const bookMessages = getBookMessages(books);
    for (const message of bookMessages) {
        output.push(message);
    }
    output.push("");

    output.push("=== Завдання 9. Форматування тексту в camelCase ===");
    const camelCaseExamples = [
        "hello world example",
        "javascript_basics_lab",
        "front-end-development",
        "  user profile settings  "
    ];

    for (const example of camelCaseExamples) {
        output.push(`Початковий рядок: "${example}"`);
        output.push(`camelCase: ${toCamelCase(example)}`);
        output.push("-");
    }
    output.push("");

    output.push("=== Завдання 12. Шифратор Цезаря ===");
    const originalText = "Hello, JavaScript World!";
    const shift = 3;
    const encryptedText = caesarCipher(originalText, shift);
    const decryptedText = caesarCipher(encryptedText, shift, true);

    output.push(`Початковий текст: ${originalText}`);
    output.push(`Зсув: ${shift}`);
    output.push(`Зашифрований текст: ${encryptedText}`);
    output.push(`Розшифрований текст: ${decryptedText}`);
    output.push("");

    output.push("=== Перевірка завершена ===");

    console.clear();
    for (const line of output) {
        console.log(line);
    }

    const outputElement = document.getElementById("output");
    outputElement.textContent = output.join("\n");
}

const runButton = document.getElementById("runButton");
runButton.addEventListener("click", runAllTasks);

runAllTasks();