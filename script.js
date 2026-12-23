// Данные для карточек
const phone = "+7 (777) 000-11-22";

const profs = [
    { id: "logoped", title: "Логопед-дефектолог", desc: "Помогает запустить речь, скорректировать звукопроизношение и развить словарный запас ребенка в мягкой игровой форме.", fact: "«Раннее обращение к логопеду в возрасте до 4 лет ускоряет процесс формирования чистой речи почти в два раза. Игровой формат помогает ребенку осваивать звуки без стресса.»", characterImg: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80", bgImg: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80" },
    { id: "aba", title: "АВА-терапист", desc: "Помогает адаптировать поведение, развить навыки самообслуживания и социальную коммуникацию при расстройстве аутистического спектра.", fact: "«Системное применение АВА-терапии основано на позитивном подкреплении. Это помогает ребенку мягко усваивать социально важные бытовые навыки.»", characterImg: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80", bgImg: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1600&q=80" },
    { id: "neuro", title: "Нейропсихолог", desc: "Работает с памятью, вниманием, пространственным мышлением и координацией движений через специальную нейрогимнастику.", fact: "«Мозг ребенка обладаем высокой пластичностью. Правильно подобранный курс нейрокоррекции помогает развить концентрацию и самоконтроль.»", characterImg: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=800&q=80", bgImg: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1600&q=80" },
    { id: "pedagog", title: "Специальный педагог", desc: "Адаптирует школьную и дошкольную программу под индивидуальные особенности и темп развития ребенка.", fact: "«Индивидуальный педагогический маршрут позволяет ребенку успешно осваивать знания без переутомления и страха перед учебой.»", characterImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80", bgImg: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80" }
];

const specs = [
    { id: 1, categoryId: "logoped", name: "Елена Вадимовна Соколова", experience: "8 лет стажа", rating: "4.9", reviewsCount: 24, phone: "+7 (707) 123-45-67", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80", bio: "Специализируюсь на запуске речи у детей с ЗРР, РАС и задержкой психоречевого развития.", diplomas: ["КазНПУ им. Абая (Специальная педагогика)", "Логопедическая нейрокоррекция"], reviews: [{ name: "Айгерим К.", rating: 5, text: "Елена Вадимовна помогла сыну заговорить первыми фразами через 3 месяца занятий!" }] },
    { id: 2, categoryId: "logoped", name: "Анна Петровна Иванова", experience: "5 лет стажа", rating: "4.8", reviewsCount: 15, phone: "+7 (708) 222-33-44", avatar: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=300&q=80", bio: "Коррекция звукопроизношения, постановка сложных звуков и развитие мелкой моторики.", diplomas: ["МПГУ (Дефектология)", "Сертифицированный логомассажист"], reviews: [{ name: "Алина М.", rating: 5, text: "Очень терпеливый и добрый педагог. Поставили звук 'Р' легко и без слез." }] },
    { id: 3, categoryId: "aba", name: "Дмитрий Алексеевич Морозов", experience: "6 лет стажа", rating: "5.0", reviewsCount: 18, phone: "+7 (701) 987-65-43", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80", bio: "Коррекция нежелательного поведения, формирование навыков самообслуживания и социализации.", diplomas: ["BCBA Module International Diploma", "Клинический психолог"], reviews: [{ name: "Сергей П.", rating: 5, text: "Дмитрий помог нам справиться с истериками. Появилась четкая структура дня." }] },
    { id: 4, categoryId: "neuro", name: "Ольга Сергеевна Романова", experience: "10 лет стажа", rating: "4.9", reviewsCount: 29, phone: "+7 (777) 555-12-34", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80", bio: "Нейродиагностика и сенсорная интеграция для детей дошкольного и школьного возраста.", diplomas: ["МГУ им. Ломоносова (Нейропсихология)", "Сенсорная интеграция по Джин Айрес"], reviews: [{ name: "Оксана Т.", rating: 5, text: "Улучшилась концентрация внимания в школе. Отличный курс!" }] },
    { id: 5, categoryId: "pedagog", name: "Гульнара Сериковна Ахметова", experience: "12 лет стажа", rating: "5.0", reviewsCount: 31, phone: "+7 (705) 333-88-99", avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=80", bio: "Адаптация учебных программ и подготовка к школе для детей с особыми образовательными потребностями.", diplomas: ["Олигофренопедагогика высшей категории"], reviews: [{ name: "Динара М.", rating: 5, text: "Гульнара Сериковна нашла подход к ребенку с первой встречи!" }] }
];

// Найти HTML-элемент по его id.
function get(id) {
    return document.getElementById(id);
}

function show(id) {
    get(id).classList.remove('hidden');
}

function hide(id) {
    get(id).classList.add('hidden');
}

function findSpec(id) {
    for (let s of specs) {
        if (s.id === id) return s;
    }
}

function findProf(id) {
    for (let p of profs) {
        if (p.id === id) return p;
    }
}

// Сохранение данных в браузере.
function load(key, fallback) {
    try {
        let data = JSON.parse(localStorage.getItem(key));
        if (data === null) return fallback;
        if (Array.isArray(fallback) && !Array.isArray(data)) return fallback;
        return data;
    } catch {
        return fallback;
    }
}

function save(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch {
        alert('Не удалось сохранить данные в браузере.');
    }
}

let index = 0;
let moving = false;
let selected = null;
let favs = load('mentorFavorites', []);
let favCat = 'all';
let user = load('mentorUser', null);
let reviews = load('mentorReviews', []);
let plans = load('mentorConsultations', []);
let stars = 5;

// Переключение профессии.
function updateProf() {
    let p = profs[index];
    get('profTitle').innerText = p.title;
    get('profDesc').innerText = p.desc;
    get('profFact').innerText = p.fact;
    get('profCharacter').src = p.characterImg;
    get('showcaseBg').style.backgroundImage = "url('" + p.bgImg + "')";
    refreshExperts();
}

function selectProfession(i) {
    if (moving || i === index) return;
    index = i;
    moving = true;
    get('expertCategory').value = 'current';

    let buttons = document.querySelectorAll('.prof-btn');
    for (let n = 0; n < buttons.length; n++) {
        buttons[n].classList.remove('active-ring');
    }
    buttons[i].classList.add('active-ring');

    let img = get('profCharacter');
    let left = get('leftProfCard');
    let right = get('rightFactCard');
    let bg = get('showcaseBg');

    img.classList.add('char-exit-right');
    left.classList.add('side-flip-down');
    right.classList.add('side-flip-down');
    bg.classList.add('bg-exit-down');

    // Ждём окончания первой части анимации.
    setTimeout(function() {
        updateProf();
        img.classList.replace('char-exit-right', 'char-enter-left');
        left.classList.replace('side-flip-down', 'side-prep-up');
        right.classList.replace('side-flip-down', 'side-prep-up');
        bg.classList.replace('bg-exit-down', 'bg-enter-reset');

        // Браузер применяет начальные стили новых карточек.
        img.getBoundingClientRect();

        img.classList.remove('char-enter-left');
        left.classList.remove('side-prep-up');
        right.classList.remove('side-prep-up');
        bg.classList.remove('bg-enter-reset');

        setTimeout(function() { moving = false; }, 420);
    }, 340);
}

function scrollToExperts() {
    get('expertsList').scrollIntoView({ behavior: 'smooth' });
}

// Поиск и сортировка специалистов.
function refreshExperts() {
    let search = get('expertSearch').value.trim().toLowerCase();
    let all = get('expertCategory').value === 'all';
    let sort = get('expertSort').value;
    let list = [];
    let p = profs[index];

    get('currentCategoryHeading').innerText = 'Специалисты: ' + p.title;
    if (all) get('currentCategoryHeading').innerText = 'Все специалисты';

    for (let s of specs) {
        let text = s.name + ' ' + s.bio + ' ' + findProf(s.categoryId).title;
        if ((all || s.categoryId === p.id) && text.toLowerCase().includes(search)) {
            list.push(s);
        }
    }

    if (sort === 'rating') list.sort(function(a, b) { return Number(b.rating) - Number(a.rating); });
    if (sort === 'experience') list.sort(function(a, b) { return parseInt(b.experience) - parseInt(a.experience); });
    if (sort === 'name') list.sort(function(a, b) { return a.name.localeCompare(b.name, 'ru'); });

    get('expertsCountText').innerText = 'Найдено специалистов: ' + list.length;
    let html = '';
    for (let s of list) {
        let heart = 'fa-regular';
        let liked = '';
        let title = 'Добавить в избранные';
        if (favs.includes(s.id)) {
            heart = 'fa-solid';
            liked = 'liked';
            title = 'Удалить из избранных';
        }
        html += `
            <div class="expert-card">
                <button onclick="toggleFavorite(${s.id})" class="card-heart ${liked}" title="${title}">
                    <i class="${heart} fa-heart"></i>
                </button>
                <div>
                    <div class="card-head">
                        <img src="${s.avatar}" alt="${s.name}">
                        <div>
                            <h4>${s.name}</h4>
                            <span class="category">${findProf(s.categoryId).title}</span>
                        </div>
                    </div>
                    <div class="card-info">
                        <div><i class="fa-solid fa-briefcase amber"></i> ${s.experience}</div>
                        <div><i class="fa-solid fa-star"></i> ${s.rating} (${s.reviewsCount})</div>
                    </div>
                    <p class="card-bio">${s.bio}</p>
                </div>
                <button onclick="openModal(${s.id})" class="open-btn">
                    <span>Открыть профиль и контакты</span><i class="fa-solid fa-chevron-right"></i>
                </button>
            </div>`;
    }
    if (!html) html = '<p class="empty">Ничего не найдено. Измените поиск или сбросьте фильтры.</p>';
    get('expertsGrid').innerHTML = html;
}

function resetExpertFilters() {
    get('expertSearch').value = '';
    get('expertCategory').value = 'current';
    get('expertSort').value = 'default';
    refreshExperts();
}

// Открытие и закрытие профиля.
function openModal(id) {
    let s = findSpec(id);
    if (!s) return;
    selected = id;
    get('profileImage').src = s.avatar;
    get('profileName').innerText = s.name;
    get('profileExperience').innerText = s.experience;
    get('profileRating').innerText = '★ ' + s.rating + ' (' + s.reviewsCount + ' отзывов)';
    get('profileBio').innerText = s.bio;
    get('planForm').reset();
    get('consultationDate').min = localToday();
    get('consultationMessage').innerText = '';
    updateHeart();
    showReviews(s);
    show('expertModal');
}

function closeModal() {
    hide('expertModal');
    selected = null;
}

// Избранное.
function updateHeart() {
    let btn = get('modalFavBtn');
    let icon = get('modalFavIcon');
    btn.classList.remove('liked');
    icon.className = 'fa-regular fa-heart';
    if (favs.includes(selected)) {
        btn.classList.add('liked');
        icon.className = 'fa-solid fa-heart';
    }
}

function toggleFavorite(id) {
    let pos = favs.indexOf(id);
    if (pos >= 0) favs.splice(pos, 1);
    else favs.push(id);
    save('mentorFavorites', favs);
    get('favHeaderBadge').innerText = favs.length;
    refreshExperts();
    if (id === selected) updateHeart();
}

function toggleModalFavorite() {
    if (selected !== null) toggleFavorite(selected);
}

function openFavoritesModal() {
    renderFavorites();
    show('favoritesModal');
}

function closeFavoritesModal() {
    hide('favoritesModal');
}

function filterFavorites(id) {
    favCat = id;
    for (let btn of document.querySelectorAll('.fav-filter-btn')) {
        btn.classList.remove('active');
    }
    get('favBtn-' + id).classList.add('active');
    renderFavorites();
}

function renderFavorites() {
    let html = '';
    for (let s of specs) {
        if (!favs.includes(s.id)) continue;
        if (favCat !== 'all' && s.categoryId !== favCat) continue;
        html += `
            <div class="favorite-card">
                <button onclick="toggleFavorite(${s.id}); renderFavorites();" class="delete-btn" title="Удалить">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
                <div>
                    <div class="favorite-head">
                        <img src="${s.avatar}" alt="">
                        <div><h4>${s.name}</h4><span class="category">${findProf(s.categoryId).title}</span></div>
                    </div>
                    <p class="manager"><i class="fa-solid fa-headset amber"></i> Менеджер: ${phone}</p>
                </div>
                <button onclick="closeFavoritesModal(); openModal(${s.id});" class="open-btn">Открыть профиль</button>
            </div>`;
    }
    if (!html) {
        html = `<div class="fav-empty">
            <i class="fa-regular fa-heart"></i>
            <h4>Список избранного пуст</h4>
            <p>Нажимайте на сердечко в карточке или профиле врача, чтобы сохранить его сюда.</p>
        </div>`;
    }
    get('favoritesListGrid').innerHTML = html;
}

// Имя пользователя.
function updateUser() {
    if (user) {
        get('userAccountName').innerText = user.name;
        show('userAccountBadge');
    } else hide('userAccountBadge');
}

function logoutUser() {
    user = null;
    localStorage.removeItem('mentorUser');
    updateUser();
}

function handleLeaveReviewClick() {
    if (user) openReviewModal();
    else show('authModal');
}

function closeAuthModal() {
    hide('authModal');
}

function handleAuthSubmit(event) {
    event.preventDefault();
    let name = get('authNameInput').value.trim();
    if (!name) return;
    user = { name: name };
    save('mentorUser', user);
    updateUser();
    closeAuthModal();
    openReviewModal();
}

// Отзывы.
function openReviewModal() {
    setReviewRating(5);
    get('reviewTextInput').value = '';
    get('reviewAuthorSubtext').innerText = 'Автор: ' + user.name;
    show('reviewModal');
}

function closeReviewModal() {
    hide('reviewModal');
}

function setReviewRating(n) {
    stars = n;
    let buttons = document.querySelectorAll('.star-btn');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('dim');
        if (i >= n) buttons[i].classList.add('dim');
    }
}

// Текст пользователя не вставляем как HTML.
function safe(text) {
    let span = document.createElement('span');
    span.textContent = String(text);
    return span.innerHTML;
}

function showReviews(s) {
    let html = '';
    for (let r of s.reviews) {
        html += `<div class="review">
            <div class="review-top"><span>${safe(r.name)}</span><span>${'★'.repeat(r.rating || 5)}</span></div>
            <p>${safe(r.text)}</p>
        </div>`;
    }
    get('profileReviews').innerHTML = html;
}

function addReview(s, r) {
    if (s.ratingTotal === undefined) {
        s.ratingTotal = Number(s.rating) * s.reviewsCount;
    }
    s.ratingTotal += r.rating;
    s.reviewsCount++;
    s.rating = (s.ratingTotal / s.reviewsCount).toFixed(1);
    s.reviews.unshift(r);
}

function handleReviewSubmit(event) {
    event.preventDefault();
    if (!user || selected === null) return;
    let text = get('reviewTextInput').value.trim();
    let s = findSpec(selected);
    if (!text || !s) return;
    let r = { specId: selected, name: user.name, rating: stars, text: text };
    reviews.push(r);
    save('mentorReviews', reviews);
    addReview(s, r);
    refreshExperts();
    closeReviewModal();
    openModal(selected);
}

// Личный план консультаций.
function localToday() {
    let today = new Date();
    let year = today.getFullYear();
    let month = String(today.getMonth() + 1).padStart(2, '0');
    let day = String(today.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
}

function saveConsultation(event) {
    event.preventDefault();
    if (selected === null) return;
    let date = get('consultationDate').value;
    let time = get('consultationTime').value;
    let msg = get('consultationMessage');
    if (!date || !time || new Date(date + 'T' + time) <= new Date()) {
        msg.innerText = 'Выберите дату и время в будущем.';
        return;
    }
    for (let p of plans) {
        if (p.specId === selected && p.date === date && p.time === time) {
            msg.innerText = 'Эта консультация уже есть в вашем плане.';
            return;
        }
    }
    plans.push({ id: Date.now(), specId: selected, date: date, time: time });
    save('mentorConsultations', plans);
    renderPlans();
    msg.innerText = 'Дата добавлена в личный план. Запрос специалисту не отправлен.';
    event.target.reset();
}

function renderPlans() {
    let html = '';
    plans.sort(function(a, b) {
        return (a.date + a.time).localeCompare(b.date + b.time);
    });
    for (let p of plans) {
        let s = findSpec(p.specId);
        if (!s) continue;
        let date = p.date.split('-').reverse().join('.');
        html += `<div class="plan-card">
            <h3>${s.name}</h3>
            <p>${safe(date)} в ${safe(p.time)}</p>
            <button onclick="removeConsultation(${Number(p.id)})">Удалить из плана</button>
        </div>`;
    }
    if (!html) html = '<p class="plan-empty">Пока нет запланированных консультаций.</p>';
    get('consultationList').innerHTML = html;
}

function removeConsultation(id) {
    for (let i = 0; i < plans.length; i++) {
        if (plans[i].id === id) {
            plans.splice(i, 1);
            break;
        }
    }
    save('mentorConsultations', plans);
    renderPlans();
}

// При нажатии Escape закрываем верхнее окно.
document.addEventListener('keydown', function(event) {
    if (event.key !== 'Escape') return;
    if (!get('reviewModal').classList.contains('hidden')) closeReviewModal();
    else if (!get('authModal').classList.contains('hidden')) closeAuthModal();
    else if (!get('expertModal').classList.contains('hidden')) closeModal();
    else closeFavoritesModal();
});

// Запуск сайта. Скрипт подключён в самом низу HTML.
for (let i = favs.length - 1; i >= 0; i--) {
    if (!findSpec(favs[i])) favs.splice(i, 1);
}
for (let r of reviews) {
    let s = findSpec(r.specId);
    if (s && Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5) addReview(s, r);
}
if (user && typeof user.name !== 'string') user = null;
if (user && user.contact) {
    user = { name: user.name };
    save('mentorUser', user);
}
updateUser();
get('favHeaderBadge').innerText = favs.length;
renderPlans();
updateProf();
