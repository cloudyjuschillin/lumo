const tutorSearch = document.querySelector("#tutor-search");
const subjectFilter = document.querySelector("#subject-filter");
const tutorCards = Array.from(document.querySelectorAll(".tutor-card"));
const noTutorsMessage = document.querySelector("#no-tutors");

function filterTutors() {
    const query = tutorSearch.value.trim().toLocaleLowerCase();
    const subject = subjectFilter.value;
    let visibleCount = 0;

    tutorCards.forEach((card) => {
        const matchesSearch = card.dataset.search.includes(query);
        const matchesSubject = subject === "all" || card.dataset.subject === subject;
        const visible = matchesSearch && matchesSubject;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
    });

    noTutorsMessage.hidden = visibleCount > 0;
}

tutorSearch.addEventListener("input", filterTutors);
subjectFilter.addEventListener("change", filterTutors);
