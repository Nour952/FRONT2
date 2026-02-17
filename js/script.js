



function showQuiz() {
    document.getElementById('intro-page').style.display = 'none';
    document.getElementById('universities-section').style.display = 'none';
    const quizCard = document.getElementById('quiz-card');
    quizCard.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function generateResult() {
    const interest = document.getElementById('userInterest').value;
    const resultBox = document.getElementById('result-box');
    let message = "";

    if (interest === "tech") message = "ننصحك بـ حاسبات ومعلومات والذكاء الاصطناعي! 💻";
    else if (interest === "medical") message = "كليات الطب أو الصيدلة هي الأنسب لك! 🩺";
    else if (interest === "art") message = "أنت مبدع، ننصحك بكلية الفنون والتصميم! 🎨";
    else if (interest === "business") message = "عقلك الإداري يناسب إدارة الأعمال! 📊";

    resultBox.innerHTML = message;
    resultBox.style.display = "block";
}
