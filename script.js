import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCQ_Lelqhx4UyZH8EWB8VFnGnQqkFLISLs",
    authDomain: "swift-fix-85bad.firebaseapp.com",
    projectId: "swift-fix-85bad",
    storageBucket: "swift-fix-85bad.firebasestorage.app",
    messagingSenderId: "479492489541",
    appId: "1:479492489541:web:eb8a6bfac554d66f75be2c",
    measurementId: "G-8K7QGEKS4P"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.addEventListener('DOMContentLoaded', () => {

    // 1. МОДАЛЬНЫЕ ОКНА
    const modals = document.querySelectorAll('.modal');
    const closeBtns = document.querySelectorAll('.close-btn');

    function openModal(id) {
        document.getElementById(id).classList.add('active');
    }

    function closeModals() {
        modals.forEach(m => m.classList.remove('active'));
    }

    document.getElementById('open-login').onclick = () => openModal('modal-login');
    document.getElementById('open-register').onclick = () => openModal('modal-register');

    document.querySelectorAll('.btn-book').forEach(btn => {
        btn.onclick = () => openModal('modal-callback');
    });

    closeBtns.forEach(btn => btn.onclick = closeModals);
    window.onclick = (e) => { if (e.target.classList.contains('modal')) closeModals(); };

    // 2. РАСКРЫТИЕ ОТЗЫВОВ
    const btnMoreReviews = document.getElementById('btn-more-reviews');
    const hiddenReviews = document.querySelectorAll('.hidden-review');
    let reviewsExpanded = false;

    if (btnMoreReviews) {
        btnMoreReviews.addEventListener('click', () => {
            reviewsExpanded = !reviewsExpanded;
            hiddenReviews.forEach(review => {
                if (reviewsExpanded) {
                    review.classList.add('show');
                } else {
                    review.classList.remove('show');
                }
            });
            btnMoreReviews.textContent = reviewsExpanded ? 'Скрыть отзывы' : 'Ещё отзывы';
        });
    }

    // 3. АНИМАЦИИ ПРИ СКРОЛЛЕ
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-section').forEach(section => {
        observer.observe(section);
    });

    // 4. СМЕНА БАННЕРА ПРИ КЛИКЕ НА БРЕНД
    const brandData = {
        samsung: {
            title: 'Ремонт смартфонов<br>Samsung Galaxy',
            subtitle: 'Восстановите свою<br>мобильную жизнь в<br>мгновение ока!',
            image: 'img/samsung.png',
            theme: 'dark'
        },
        google: {
            title: 'Ремонт смартфонов<br>Google Pixel',
            subtitle: 'Восстановите свою<br>мобильную жизнь в<br>мгновение ока!',
            image: 'img/google.png',
            theme: 'light'
        },
        oneplus: {
            title: 'Ремонт смартфонов<br>OnePlus',
            subtitle: 'Восстановите свою<br>мобильную жизнь в<br>мгновение ока!',
            image: 'img/oneplus.png',
            theme: 'dark'
        },
        xiaomi: {
            title: 'Ремонт смартфонов<br>Xiaomi',
            subtitle: 'Восстановите свою<br>мобильную жизнь в<br>мгновение ока!',
            image: 'img/xiaomi.png',
            theme: 'dark'
        },
        apple: {
            title: 'Ремонт смартфонов<br>Apple iPhone',
            subtitle: 'Восстановите свою<br>мобильную жизнь в<br>мгновение ока!',
            image: 'img/apple.png',
            theme: 'dark'
        }
    };

    document.querySelectorAll('.brand-card').forEach(card => {
        card.addEventListener('click', () => {
            const brand = card.getAttribute('data-brand');
            const data = brandData[brand];

            if (data) {
                const hero = document.getElementById('hero-section');
                const title = document.getElementById('hero-title');
                const subtitle = document.getElementById('hero-subtitle');

                hero.classList.remove('hero--dark', 'hero--light');
                hero.classList.add(data.theme === 'light' ? 'hero--light' : 'hero--dark');
                hero.style.backgroundImage = `url('${data.image}')`;
                hero.style.backgroundColor = '';

                title.innerHTML = data.title;
                subtitle.innerHTML = data.subtitle;

                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // 5. МОДАЛКА УСПЕХА
    const successModal = document.getElementById('modal-success');

    function showSuccess() {
        closeModals();
        successModal.classList.add('active');
    }

    // 6. РЕГИСТРАЦИЯ ЧЕРЕЗ FIREBASE
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = registerForm.email.value;
            const password = registerForm.password.value;

            createUserWithEmailAndPassword(auth, email, password)
                .then(() => {
                    alert('Регистрация прошла успешно!');
                    closeModals();
                    registerForm.reset();
                })
                .catch(err => {
                    if (err.code === 'auth/email-already-in-use') {
                        alert('Пользователь с таким email уже существует');
                    } else if (err.code === 'auth/weak-password') {
                        alert('Пароль слишком простой (минимум 6 символов)');
                    } else if (err.code === 'auth/invalid-email') {
                        alert('Некорректный email');
                    } else if (err.code === 'auth/operation-not-allowed') {
                        alert('Вход по email не включён в Firebase. Включите Email/password в консоли.');
                    } else {
                        alert('Ошибка: ' + err.message);
                    }
                });
        });
    }

    // 7. ВХОД ЧЕРЕЗ FIREBASE
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = loginForm.email.value;
            const password = loginForm.password.value;

            signInWithEmailAndPassword(auth, email, password)
                .then(() => {
                    alert('Добро пожаловать!');
                    closeModals();
                    loginForm.reset();
                })
                .catch(err => {
                    if (err.code === 'auth/user-not-found') {
                        alert('Пользователь не найден');
                    } else if (err.code === 'auth/wrong-password') {
                        alert('Неверный пароль');
                    } else if (err.code === 'auth/invalid-credential') {
                        alert('Неверный email или пароль');
                    } else if (err.code === 'auth/invalid-email') {
                        alert('Некорректный email');
                    } else {
                        alert('Ошибка: ' + err.message);
                    }
                });
        });
    }

    // 8. ФОРМЫ ЗАЯВОК (без сервера — просто показываем окно успеха)
    ['repair-form', 'callback-form', 'callback-form-main', 'contact-form'].forEach(id => {
        const form = document.getElementById(id);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                if (!form.checkValidity()) {
                    form.reportValidity();
                    return;
                }
                showSuccess();
                form.reset();
            });
        }
    });

});