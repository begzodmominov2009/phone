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
    let timer;
    bezuk.addEventListener("click", () => {
        if(!rejimBezuk.classList.contains("hidden")){
            rejimBezuk.textContent =  "Выключен беззвучный режим ✅"
            clearTimeout(timer)
        }else{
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
