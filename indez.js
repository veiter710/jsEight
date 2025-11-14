let home = document.querySelector(".home")
let about = document.querySelector(".about")
let catalog = document.querySelector(".catalog")
let div = document.querySelector(".con")

function suda(text) {
    div.innerHTML = text
}

home.addEventListener('click', (t)=>{
    t.preventDefault();
    
    suda('<h1>Найдите свой мир среди наших полок.</h1> <p>Добро пожаловать в место, где рождаются литературные открытия. Мы создали это пространство для вас — с тщательно подобранным ассортиментом, уютными уголками и атмосферой, в которой хочется оставаться надолго.</p>')
})

about.addEventListener('click', (t)=>{
    t.preventDefault();
    
   suda('<p>Мы — творческое пространство, где книга является центром притяжения. Здесь вы найдете тщательно отобранные новинки, бестселлеры и редкие издания, а также уютный уголок, где можно обсудить прочитанное за чашкой кофе. Наша миссия — не просто продавать, а знакомить, вдохновлять и объединять.</p>')
})

catalog.addEventListener('click', (t)=>{
    t.preventDefault();
    
   suda('<h1>Каталог</h1> <p>Выбирайте:</p> <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIvxrBKA55f5u0YdHdU_Me8iGXKW5OpnHvaMqZhKXIh4hJIBryGtsDbsBSvm7XxExDDKY&usqp=CAU">')
})