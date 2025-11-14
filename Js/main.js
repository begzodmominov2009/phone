document.addEventListener("DOMContentLoaded", () => {
    let ochirish = document.getElementById("ochirish");
    let home = document.getElementById("home")
    let ekranHome = document.getElementById("ekran-home")
    let ichkiEkran = document.getElementById("ichki-ekran")
    let ekran = document.querySelector(".ekran");
    let clock = document.getElementById("clock")
    let callView = document.getElementById("callView")
    let call = document.getElementById("call")
    let callChiqish = document.getElementById("call-chiqish")
    let bezuk = document.getElementById("bezuk")
    let rejimBezuk = document.getElementById("rejim-bezuk")
    let timeInput = document.getElementById("time-input")
    let music = document.getElementById("music")
    let soatgaKirish = document.getElementById("soatga-kirish")
    let soat = document.getElementById("soat")
    let soatanChiqish = document.getElementById("soatan-chiqish")
    soatgaKirish.addEventListener("click", () => {
        soat.classList.remove("hidden")
        ichkiEkran.classList.add("hidden")
        soatanChiqish.classList.remove("hidden")
    })
    soatanChiqish.addEventListener("click", () => {
        soat.classList.add("hidden")
        ichkiEkran.classList.remove("hidden")
        soatanChiqish.classList.add("hidden")
    })
    let alarm = setInterval(() => {
        let time = new Date()
        let currenTime = time.toLocaleTimeString("it-IT")
        let currenTimeWithoutSekund = currenTime.split(":").slice(0, 2).join(":")
        console.log(currenTimeWithoutSekund);

        if (timeInput.value === currenTimeWithoutSekund) {
            music.play()
        }
    }, 1000)
    let pause = document.getElementById("pause")
     pause.addEventListener("click", () => {
        clearInterval(alarm)
        music.pause()
        music.currentTime = 0
    })
    let davomEtish = document.getElementById("davom-etish")
    davomEtish.addEventListener("click" , () => {
        setInterval(alarm)
        music.play()
        music.currenTime = 0
    })

    let timer;
    bezuk.addEventListener("click", () => {
        if (!rejimBezuk.classList.contains("hidden")) {
            rejimBezuk.textContent = "Выключен беззвучный режим ✅"
            clearTimeout(timer)
        } else {
            rejimBezuk.textContent = "Включен беззвучный режим 🔕";
            rejimBezuk.classList.remove("hidden")
        }
        timer = setTimeout(() => {
            rejimBezuk.classList.add("hidden")
        }, 1000);
    });
    callView.addEventListener("click", () => {
        call.classList.remove("hidden")
        ichkiEkran.classList.add("hidden")
    })
    ochirish.addEventListener("click", () => {
        ekran.classList.toggle("hidden");
        ekranHome.classList.remove("hidden")
        ichkiEkran.classList.add("hidden")
    });
    callChiqish.addEventListener("click", () => {
        call.classList.add("hidden")
        ichkiEkran.classList.remove("hidden")
    })

    home.addEventListener("click", () => {
        ekranHome.classList.add("hidden", "duration-200")
        ichkiEkran.classList.remove("hidden", "duration-200")
    })

    let time = new Date().toLocaleTimeString().split(":");
    let soatMinute = `${time[0]}:${time[1]}`
    clock.textContent = soatMinute;
});
