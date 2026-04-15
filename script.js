// 1. МӘЗІР ФИЛЬТРАЦИЯСЫ

const filterButtons = document.querySelectorAll('.menu-categories button');

const menuItems = document.querySelectorAll('.menu-item');



if (filterButtons.length > 0) {

    filterButtons.forEach(btn => {

        btn.addEventListener('click', () => {

            // Активті батырма стилін ауыстыру

            const activeBtn = document.querySelector('.menu-categories button.active');

            if (activeBtn) activeBtn.classList.remove('active');

            btn.classList.add('active');



            const filterValue = btn.getAttribute('data-filter');



            menuItems.forEach(item => {

                if (filterValue === 'all' || item.classList.contains(filterValue)) {

                    item.style.display = 'block';

                } else {

                    item.style.display = 'none';

                }

            });

        });

    });

}



// 2. СЕБЕТ (CART) ФУНКЦИОНАЛЫ

let cart = [];

let total = 0;



// "Қосу" батырмаларын бақылау

document.querySelectorAll('.add-to-cart').forEach((button) => {

    button.addEventListener('click', (e) => {

        // Егер бұл агенттік батырмасы болса, себетке қоспайды (тек тағамдар үшін)

        if (button.closest('.agency-card')) return; 



        const itemInfo = button.parentElement;

        const name = itemInfo.querySelector('h3').innerText;

        const priceText = itemInfo.querySelector('.price').innerText;

        const price = parseInt(priceText.replace(/\D/g, '')); // Тек санды бөліп алу



        addToCart(name, price);

    });

});



function addToCart(name, price) {

    cart.push({name, price});

    total += price;

    updateCartUI();

    alert(name + " себетке қосылды!");

}



function updateCartUI() {

    const list = document.getElementById('cartItemsList');

    const totalSpan = document.getElementById('totalPrice');

    

    if (list && totalSpan) {

        list.innerHTML = ""; 

        cart.forEach((item) => {

            list.innerHTML += `<li>${item.name} <span style="float:right">${item.price} KZT</span></li>`;

        });

        totalSpan.innerText = total.toLocaleString(); 

    }

}



function orderCart() {

    if(cart.length === 0) {

        alert("Себет бос!");

        return;

    }

    alert("Тапсырыс қабылданды! Жалпы сома: " + total + " KZT. Менеджер сізге хабарласады.");

    cart = [];

    total = 0;

    updateCartUI();

    closeModal('cartModal'); // Себет терезесін жабу

}



// 3. БРОНДАУ ФОРМАСЫН РАСТАУ

const bookingForm = document.getElementById('mainBookingForm');

if (bookingForm) {

    bookingForm.onsubmit = function(e) {

        e.preventDefault();

        alert("Рахмет! Сұранысыңыз қабылданды. Менеджер жақын арада +7... нөміріне хабарласады.");

        this.reset();

    };

}



// 4. ТЕРЕЗЕЛЕРДІ (MODAL & KNS) БАСҚАРУ

// Ашу функциясы

function openModal(id) {

    const modal = document.getElementById(id);

    if (modal) modal.style.display = 'flex';

}



// Жабу функциясы

function closeModal(id) {

    const modal = document.getElementById(id);

    if (modal) modal.style.display = 'none';

}



// KNS бөліміне арналған арнайы Toggle (Беттің ішінде ашылу)

function toggleKNS(id) {

    const detailBlock = document.getElementById(id);

    if (!detailBlock) return;



    if (detailBlock.style.display === 'block') {

        detailBlock.style.display = 'none';

    } else {

        // Барлық басқа ашық тұрған детальдарды жабу (аккордеон стилі)

        document.querySelectorAll('.details-content').forEach(el => el.style.display = 'none');

        detailBlock.style.display = 'block';

    }

}



// Бір терезені жауып, екіншісін ашу (мысалы, тіркелуден кіруге өту)

function switchModal(currentId, nextId) {

    closeModal(currentId);

    openModal(nextId);

}



// ТЕРЕЗЕ СЫРТЫН БАСҚАНДА ЖАБУ (Global Listener)

window.onclick = function(event) {

    // Модальді терезелер үшін (overlay)

    if (event.target.classList.contains('modal-overlay')) {

        event.target.style.display = 'none';

    }

    

    // Ескі кодтағы id арқылы жабу (егер класс болмаса)

    if (event.target.id === 'loginModal' || event.target.id === 'cartModal') {

        event.target.style.display = 'none';

    }

};



// 5. ЛОГИН ТЕРЕЗЕСІ (Егер батырмаңыз болса)

const openLoginBtn = document.querySelector('.btn-login-open');

if (openLoginBtn) {

    openLoginBtn.onclick = (e) => {

        e.preventDefault();

        openModal('loginModal');

    };

}

<script>

function toggleKNS(id) {

    const element = document.getElementById(id);

    const allDetails = document.querySelectorAll('.details-content');

    

    // Басқа ашық тұрған блоқтарды жабу

    allDetails.forEach(detail => {

        if(detail.id !== id) detail.style.display = 'none';

    });



    // Тандалған блокты ашу немесе жабу

    if (element.style.display === "block") {

        element.style.display = "none";

    } else {

        element.style.display = "block";

    }

}

</script>

<script>

    const hallData = {

        'grand-hall': {

            title: 'Үлкен Зал (Grand Ballroom)',

            image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200',

            desc: 'Біздің ең үлкен залымыз кез келген ауқымды іс-шараны жоғары деңгейде өткізуге мүмкіндік береді.',

            features: ['Сыйымдылығы: 500 адам', 'Luxe декор', 'Кәсіби акустика', 'Би алаңы']

        },

        'medium-hall': {

            title: 'Орташа Зал',

            image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200',

            desc: 'Жайлы атмосфера мен талғампаз дизайн ұштасқан орын.',

            features: ['Сыйымдылығы: 150 адам', 'Фотозона', 'VIP қызмет', 'Заманауи жарық']

        },

        'karaoke-hall': {

            title: 'Караоке VIP',

            image: 'https://images.unsplash.com/photo-1514525253361-b83f859b73c0?auto=format&fit=crop&w=1200',

            desc: 'Достармен көңіл көтеруге және жеке мерекелерге арналған ең үздік таңдау.',

            features: ['Evolution жүйесі', '20 адамға дейін', 'Дәмді ас мәзірі', 'Жеке дыбыс техникі']

        }

    };



    function openHallModal(hallKey) {

        const hall = hallData[hallKey];

        const content = `

            <img src="${hall.image}" class="hall-detail-img">

            <div class="hall-detail-info">

                <h2>${hall.title}</h2>

                <p>${hall.desc}</p>

                <div class="hall-features">

                    ${hall.features.map(f => `<div class="feature">${f}</div>`).join('')}

                </div>

                <button class="btn-gold" style="width: auto;" onclick="closeHallModal()">Жабу</button>

            </div>

        `;

        document.getElementById('hallContent').innerHTML = content;

        document.getElementById('hallModal').style.display = 'flex';

        document.body.style.overflow = 'hidden'; // Артқы жақ айналмай тұру үшін

    }



    function closeHallModal() {

        document.getElementById('hallModal').style.display = 'none';

        document.body.style.overflow = 'auto';

    }



    // Сыртқы жақты басқанда жабылу

    window.onclick = function(event) {

        const modal = document.getElementById('hallModal');

        if (event.target == modal) closeHallModal();

    }

</script>



function searchFunction() {
    // 1. Енгізілген мәтінді алу
    let input = document.getElementById('menuSearch');
    let filter = input.value.toLowerCase();
    
    // 2. Барлық ізделетін элементтерді алу (Мәзір және Агенттік карточкалары)
    let menuItems = document.querySelectorAll('.menu-item, .agency-card');

    menuItems.forEach(item => {
        // Карточка ішіндегі тақырыпты (h3) табамыз
        let title = item.querySelector('h3').innerText.toLowerCase();
        
        // Егер мәтін сәйкес келсе - көрсету, келмесе - жасыру
        if (title.includes(filter)) {
            item.classList.remove('hide-item');
        } else {
            item.classList.add('hide-item');
        }
    });
}