// === Данные для последовательности (15 фото) ===
const galleryData = [
    { img: "https://sun9-62.vkuserphoto.ru/s/v1/ig2/be3brcuv_qrdI8bwfNivEO0fh8p64wp3H53LaVq7HcFcMsDsi62PQkGOwmPmjlFDqjil2BXYuPh5nIjBP-JlyY0m.jpg?quality=95&as=32x30,48x45,72x68,108x102,160x152,240x228,360x341,480x455,540x512,640x607,720x683,809x767&from=bu&u=CRj5DdMXi7no_4SS_1mBRZx7IfAqOUuYDzfmY3i7Xm4&cs=809x0", text: "Мамочка, спасибо тебе за твою бесконечную любовь и заботу! 💛" },
    { img: "https://sun9-52.vkuserphoto.ru/s/v1/ig2/_Oqbt5svSR3jgfxUag9oe_NiaSaIPf6hX9hYv_IwufivMjNarT3GXhdZNwjBUluDD5Ac3kDiUAxBmileq1zDbmkbuCJZdA.jpg?quality=95&as=32x70,48x104,72x156,108x235,160x348,240x522,360x782,480x1043,540x1174,640x1391,720x1565,1080x2347,1178x2560&from=bu&u=TrcATIHRRiCyheHEHM_1VjR8YKsyXtPVoI7AMym3Ymw&cs=1178x0", text: "Твои руки — самые добрые и тёплые на всём свете 🫂" },
    { img: "https://sun9-72.vkuserphoto.ru/s/v1/ig2/VHrcuR8UTrQ-UZTD8hl8YaROUNL7hBtO1vyAeAGD1UpkTwpT1JHH115h1JfzVHdSfBrViNpwF6GWpZ_pQ3zbbEhlc6m96A.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,780x1040&from=bu&u=4gut4s3JGRmDpkhupBaGdYx4rxD581i6emk3E_e88AA&cs=780x0", text: "Спасибо, что всегда веришь в меня и поддерживаешь во всём ✨" },
    { img: "https://sun9-61.vkuserphoto.ru/s/v1/ig2/yuv3YnVcqBoFeITkZEN-uBWWczCAWY0LhDTYdTGHenDy_AO14jP8lO1PmrCIXvfblwLwhjL9swcZ-ZaOn8ETHl-fSrrq6A.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,780x1040&from=bu&cs=780x0", text: "Ты — мой главный пример доброты, мудрости и силы 🌻" },
    { img: "https://sun9-50.vkuserphoto.ru/s/v1/ig2/bJZRF9P5csydBKKCElLLSJUkFsTNwLlcOoLmA8y76cTSOtgQlZnclkAKWJ9dRYQPTCehfUdvYxSwYPLFgNQtgFNQ.jpg?quality=95&as=32x39,48x59,72x88,108x133,160x196,240x295,360x442,480x589,540x663,640x786,720x884,896x1100&from=bu&cs=896x0", text: "Каждая твоя улыбка согревает моё сердце, как весеннее солнце ☀️" },
    { img: "https://sun9-49.vkuserphoto.ru/s/v1/ig2/k6BUI_Jp_PFs3NyU2bGMNU7ZL963bLViXsLswEBZnoZcCB3wsN7g8CIM1d0AvP51aNwmYdSdFwhU97nV3hZ2N91Tudk7EA.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x319,360x478,480x638,540x718,640x851,720x957,963x1280&from=bu&cs=963x0", text: "Спасибо за бессонные ночи, за терпение и за твою невероятную заботу 🌸" },
    { img: "https://sun9-49.vkuserphoto.ru/s/v1/ig2/OLLeaEhlp2UDFcgNIfBXDS_d8qtbEf_o3fsFyq9Wt5DeoOr517YJ7-_wLOLalwl1kXdaDAXBaGargWmtLiqFtfHx.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1200x1600&from=bu&cs=1200x0", text: "Ты делаешь этот мир уютнее и светлее просто тем, что ты есть 🏡" },
    { img: "https://sun9-72.vkuserphoto.ru/s/v1/ig2/kSX4-susKo6a7fsFSBeT5CV5mIh8aiP-Iisz5M6Y758NweAwIr5Thny61y3osijHkI8ApCYkB0M5uxLwVCe5vj3t.jpg?quality=95&as=32x42,48x63,72x95,108x142,160x211,240x316,360x474,480x632,540x711,640x843,720x949,1080x1423&from=bu&cs=1080x0", text: "Моя самая красивая, самая нежная и самая лучшая мама на свете 💖" },
    { img: "https://sun9-53.vkuserphoto.ru/s/v1/ig2/JERCamfr1NXqrxlj--cLh_jn15GHrNjIfdyq-1kdTlmUP2joAVn83H10qFhXHk2kaLYAlcOKJYeoYpd_7NWkqXmn-VLd8A.jpg?quality=95&as=32x41,48x61,72x92,108x137,160x203,240x305,360x458,480x610,540x686,640x814,720x915,1080x1373&from=bu&cs=1080x0", text: "Спасибо за все уроки жизни и за то, что ты всегда рядом 🌷" },
    { img: "https://sun9-15.vkuserphoto.ru/s/v1/ig2/8dhgAz8mP28FnFsl-Faz3_EBnokF52dPDHWXcbWQ6Q0Gl0y8eLtLbXxFJw6RFI813amnYj8z8V0McOjLgE_Yr4WI.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1200x1600&from=bu&cs=1200x0", text: "Твоя любовь — это мой самый надёжный тыл и опора 🛡️" },
    { img: "https://sun9-16.vkuserphoto.ru/s/v1/ig2/ffl14cn325E8xLrb7FnXbEmWN1xs8LrQDWNzWMWexRlnuPv1DEKSHLSUcF0GcVyuvVsm7inQRUVv0mV-RHwljNrr.jpg?quality=96&as=32x48,48x72,72x108,108x162,160x240,240x360,360x540,480x720,540x810,640x960,720x1080,1080x1620,1280x1920,1440x2160&from=bu&cs=1440x0", text: "Я бесконечно горжусь тем, что я твой ребёнок 🥰" },
    { img: "https://sun9-7.vkuserphoto.ru/s/v1/ig2/L1dNl_PcQgG62iUm5Tf9kP9rWcuk7wTJSiefH0DZVdDUonR4YTPoNZRy7_5O26-k6obOOtucNa71JhbAV50xRAQc.jpg?quality=96&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,810x1080&from=bu&cs=810x0", text: "Пусть каждый твой день будет наполнен радостью, как ты наполняешь мою жизнь! 🎁" },
    { img: "https://sun9-49.vkuserphoto.ru/s/v1/ig2/JEy6iu6D9qMv_G7qMTPVOJSgaLMTVHG1zDzekOlHgrsj-hcjngYvgaHvkdKJ97vTxkOdcbpm8bQeYhuS8XVybiAE.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,780x1040&from=bu&cs=780x0", text: "Ты — моё вдохновение и мой самый родной человек на Земле 🌍" },
    { img: "https://sun9-82.vkuserphoto.ru/s/v1/ig2/f0b_df7n3vEawG20nDSII9ujKHsHpoobMBCy235Ubm3K8gi6qSnvx3sHQ5Z1k-AhH0SYrhtfQG1gk0FkjJFPwey7.jpg?quality=95&as=32x40,48x60,72x90,108x135,160x200,240x300,360x450,480x600,540x675,640x800,720x900,780x975&from=bu&u=hjwsSjSTXOzGFtFMt14UpSlJUY79nwHkMpJGifmZUuc&cs=780x0", text: "Спасибо за твоё тепло, которое я берегу в сердце всю жизнь ❤️" },
    { img: "https://sun9-71.vkuserphoto.ru/s/v1/ig2/kg4OwJiEgpJ9utIy8C0OFHM_jjm6jxS7esK25Bn3ssplQJOfwNjzbSGNUIUXwwHvIdTB4EH628UdhKKF2jfaNkAP.jpg?quality=96&as=32x48,48x72,72x108,108x162,160x240,240x360,360x540,480x720,540x810,640x960,720x1080,1080x1620,1280x1920,1440x2160&from=bu&cs=1440x0", text: "Люблю тебя больше всех на свете, мамочка! С Днём матери! 💐" }
];

let currentIndex = 0;

// === 1. Фоновые элементы ===
function createFloatingItems() {
    const container = document.getElementById('heartsContainer');
    const items = ['💛', '💖', '🌻', '🌸', '✨', '🌷'];
    setInterval(() => {
        const item = document.createElement('div');
        item.classList.add('floating-item');
        item.textContent = items[Math.floor(Math.random() * items.length)];
        item.style.left = Math.random() * 100 + 'vw';
        item.style.animationDuration = (Math.random() * 5 + 6) + 's';
        item.style.fontSize = (Math.random() * 20 + 18) + 'px';
        container.appendChild(item);
        setTimeout(() => item.remove(), 11000);
    }, 450);
}

// === 2. Шлейф искр за курсором ===
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.85) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.textContent = ['✨', '💛', '🌸', '🌻'][Math.floor(Math.random() * 4)];
        sparkle.style.left = (e.pageX - 10) + 'px';
        sparkle.style.top = (e.pageY - 10) + 'px';
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1200);
    }
});

// === 3. Печатная машинка ===
function typeWriter(element, text, speed = 55) {
    return new Promise(resolve => {
        element.innerHTML = '';
        let i = 0;
        const chars = Array.from(text); 
        function type() {
            if (i < chars.length) {
                element.innerHTML += chars[i];
                i++;
                const randomSpeed = speed + (Math.random() * 30 - 15);
                setTimeout(type, randomSpeed);
            } else {
                resolve();
            }
        }
        type();
    });
}

// === 4. Логика последовательности: Сначала фото, потом текст ===
async function playSequence() {
    if (currentIndex >= galleryData.length) {
        const sequenceScreen = document.getElementById('sequenceScreen');
        sequenceScreen.style.opacity = '0';
        await new Promise(r => setTimeout(r, 800));
        
        sequenceScreen.style.display = 'none';
        const finalSection = document.getElementById('finalSection');
        finalSection.style.display = 'flex';
        setTimeout(() => finalSection.classList.add('visible'), 100);
        return;
    }

    const data = galleryData[currentIndex];
    const textBlock = document.getElementById('textBlock');
    const typedText = document.getElementById('typedText');
    const imageBlock = document.getElementById('imageBlock');
    const polaroid = document.getElementById('polaroid');
    const currentImage = document.getElementById('currentImage');

    // 1. Если это не первый слайд, плавно убираем предыдущий
    if (currentIndex > 0) {
        polaroid.classList.remove('show-photo');
        polaroid.classList.add('hide-photo');
        textBlock.classList.add('fade-out');
        await new Promise(r => setTimeout(r, 600));
        
        imageBlock.classList.remove('show');
        polaroid.classList.remove('hide-photo'); // Сброс для следующего
    }

    // 2. Подготовка нового слайда
    currentImage.src = data.img;
    typedText.innerHTML = '';
    textBlock.classList.remove('fade-out');

    // 3. СНАЧАЛА показываем фото
    imageBlock.classList.add('show');
    await new Promise(r => setTimeout(r, 100)); // Микро-задержка для срабатывания CSS
    polaroid.classList.add('show-photo');

    // 4. Даём время рассмотреть фото
    await new Promise(r => setTimeout(r, 800));

    // 5. ПОТОМ печатаем текст
    await typeWriter(typedText, data.text, 55);

    // 6. Даём время на прочтение перед следующим слайдом
    await new Promise(r => setTimeout(r, 4000));

    currentIndex++;
    playSequence();
}

// === 5. Кнопка "Начать" ===
document.getElementById('magicButton').addEventListener('click', function() {
    const intro = document.getElementById('introScreen');
    const sequenceScreen = document.getElementById('sequenceScreen');
    const bgMusic = document.getElementById('bgMusic');
    const musicControl = document.getElementById('musicControl');

    bgMusic.play().then(() => {
        musicControl.classList.add('visible', 'playing');
    }).catch(err => {
        console.log("Музыка не найдена или заблокирована. Проверьте путь к файлу.", err);
        musicControl.classList.add('visible');
    });

    intro.classList.add('hidden');

    setTimeout(() => {
        intro.style.display = 'none';
        sequenceScreen.style.display = 'flex';
        setTimeout(() => {
            sequenceScreen.classList.add('visible');
            playSequence();
        }, 100);
    }, 1000);
});

// === 6. Музыка ===
const bgMusicEl = document.getElementById('bgMusic');
const musicControlEl = document.getElementById('musicControl');

musicControlEl.addEventListener('click', () => {
    if (bgMusicEl.paused) {
        bgMusicEl.play();
        musicControlEl.classList.add('playing');
        musicControlEl.textContent = '🎵';
    } else {
        bgMusicEl.pause();
        musicControlEl.classList.remove('playing');
        musicControlEl.textContent = '⏸️';
    }
});

// === 7. Финальный подарок ===
const giftBox = document.getElementById('giftBox');
const finalReveal = document.getElementById('finalReveal');
const hugButton = document.getElementById('hugButton');

// Функция создания взрыва лепестков/сердечек
function createBurst() {
    const items = ['💛', '🌸', '✨', '🌻', '🫂', '💖'];
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const el = document.createElement('div');
            el.textContent = items[Math.floor(Math.random() * items.length)];
            el.style.position = 'fixed';
            el.style.left = '50%';
            el.style.top = '50%';
            el.style.fontSize = (Math.random() * 20 + 20) + 'px';
            el.style.pointerEvents = 'none';
            el.style.zIndex = '101';
            el.style.transition = 'all 1.5s cubic-bezier(0.25, 1, 0.5, 1)';
            
            document.body.appendChild(el);
            
            // Случайный разлёт
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 300 + 100;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            requestAnimationFrame(() => {
                el.style.transform = `translate(${x}px, ${y}px) scale(0) rotate(${Math.random() * 360}deg)`;
                el.style.opacity = '0';
            });
            
            setTimeout(() => el.remove(), 1500);
        }, i * 30);
    }
}

giftBox.addEventListener('click', () => {
    createBurst();
    bgMusicEl.pause();
    musicControlEl.classList.remove('playing');
    
    setTimeout(() => {
        finalReveal.classList.add('visible');
    }, 300);
});

hugButton.addEventListener('click', () => {
    createBurst();
    hugButton.textContent = 'Обнимашки отправлены! ✅';
    hugButton.style.background = '#81C784';
    setTimeout(() => {
        hugButton.textContent = 'Отправить ещё обнимашки 🫂';
        hugButton.style.background = 'linear-gradient(45deg, #FFB74D, #FF8F00)';
    }, 2000);
});

// Инициализация фоновых элементов при загрузке
createFloatingItems();