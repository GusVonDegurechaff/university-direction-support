const SUBJECT_NAMES = {
    mathematics: "Математика",
    russian: "Русский язык",
    informatics: "Информатика",
    social: "Обществознание",
    foreign: "Иностранный язык",
    history: "История"
};

const DIRECTIONS = [
    {
        code: "09.03.03",
        name: "Прикладная информатика",
        profile: "Информационные системы и технологии",
        subjects: ["mathematics", "informatics", "russian"],
        passScore: 220,
        interests: ["programming", "data"]
    },
    {
        code: "01.03.02",
        name: "Прикладная математика и информатика",
        profile: "Математическое моделирование",
        subjects: ["mathematics", "informatics", "russian"],
        passScore: 240,
        interests: ["programming", "data"]
    },
    {
        code: "38.03.01",
        name: "Экономика",
        profile: "Финансы и кредит",
        subjects: ["mathematics", "social", "russian"],
        passScore: 210,
        interests: ["economics", "data"]
    },
    {
        code: "38.03.02",
        name: "Менеджмент",
        profile: "Управление проектами",
        subjects: ["mathematics", "social", "russian"],
        passScore: 200,
        interests: ["management", "economics"]
    },
    {
        code: "40.03.01",
        name: "Юриспруденция",
        profile: "Гражданское право",
        subjects: ["social", "history", "russian"],
        passScore: 230,
        interests: ["law"]
    },
    {
        code: "54.03.01",
        name: "Дизайн",
        profile: "Графический дизайн",
        subjects: ["russian", "social", "foreign"],
        passScore: 190,
        interests: ["design"]
    }
];

function getScore(id) {
    const value = parseInt(document.getElementById(id).value, 10);
    if (Number.isNaN(value)) return 0;
    return Math.min(100, Math.max(0, value));
}

function getInterests() {
    return Array.from(document.querySelectorAll(".interest:checked"))
        .map(el => el.value);
}

function calculateRecommendations() {
    const scores = {};
    Object.keys(SUBJECT_NAMES).forEach(key => {
        scores[key] = getScore(key);
    });

    const selectedInterests = getInterests();

    const results = DIRECTIONS.map(direction => {
        const subjectSum = direction.subjects
            .reduce((sum, key) => sum + scores[key], 0);

        const overlap = direction.interests
            .filter(item => selectedInterests.includes(item)).length;

        const interestBonus = overlap * 10;
        const total = subjectSum + interestBonus;

        return {
            direction,
            subjectSum,
            interestBonus,
            total,
            pass: subjectSum >= direction.passScore
        };
    });

    results.sort((a, b) => b.total - a.total);
    renderResults(results.slice(0, 5));
}

function renderResults(results) {
    const container = document.getElementById("results");
    container.classList.remove("hidden");

    if (!results.length) {
        container.innerHTML = "<h2>Рекомендации</h2><p>Нет данных для расчёта.</p>";
        return;
    }

    const rows = results.map((item, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${item.direction.code}</td>
            <td>${item.direction.name}</td>
            <td>${item.direction.profile}</td>
            <td>${item.subjectSum}</td>
            <td>${item.interestBonus}</td>
            <td>${item.total}</td>
            <td>${item.direction.passScore}</td>
            <td>${item.pass ? "Проходит" : "Не проходит"}</td>
        </tr>
    `).join("");

    container.innerHTML = `
        <h2>Рекомендации</h2>
        <p>Направления отсортированы по итоговому баллу. Итоговый балл = сумма профильных экзаменов + 10 баллов за каждый совпавший интерес.</p>
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>№</th>
                        <th>Код</th>
                        <th>Направление</th>
                        <th>Профиль</th>
                        <th>Сумма по профильным</th>
                        <th>Бонус за интересы</th>
                        <th>Итоговый балл</th>
                        <th>Проходной</th>
                        <th>Статус</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
    `;
}

document.getElementById("calcBtn")
    .addEventListener("click", calculateRecommendations);