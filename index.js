let des = document.getElementById('des').getContext('2d')

let estradaOffset = 0
let inimigos = [
    new CarroInimigo(1100, alturaAleatoria(),50,50,'green'),
    new CarroInimigo(1300, alturaAleatoria(),50,50,'blue'),
    new CarroInimigo(1500, alturaAleatoria(),50,50,'pink'),
    new CarroInimigo(1700, alturaAleatoria(),50,50,'yellow'),
    new CarroInimigo(1900, alturaAleatoria(),50,50,'purple'),
    new CarroInimigo(1900, alturaAleatoria(),50,50,'red'),
    new CarroInimigo(1900, alturaAleatoria(),50,50,'white')
]
let carro = new Carro(100,325,50,50,'red')

function desenha(){
    for(let i = 0; i < inimigos.length; i++){
        inimigos[i].des_carro_old2()
    }
    carro.des_carro_old()

}

function desenhaEstrada(){

    // GRAMA
    des.fillStyle = "green"
    des.fillRect(0, 0, 1200, 700)

    // ESTRADA
    des.fillStyle = "#555"
    des.fillRect(0, 100, 1200, 500)

    // LINHAS BRANCAS DO MEIO
    des.fillStyle = "white"

    for(let i = 0; i < 1200; i += 80){
        des.fillRect(i - estradaOffset, 340, 40, 10)
    }

}

function atualiza(){
    estradaOffset += 4

    if(estradaOffset > 80){
        estradaOffset = 0
    }
    carro.mov_car_jogador()
    for(let i = 0; i < inimigos.length; i++){
        inimigos[i].mov_car()
    }
}


function main(){
    des.clearRect(0,0,1200,700)
    desenhaEstrada()
    desenha()
    atualiza()
    requestAnimationFrame(main)
}

main()