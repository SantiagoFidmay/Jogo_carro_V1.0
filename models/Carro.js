class Obj{
    constructor(x,y,w,h,a){
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.a = a
    }

    des_quad(){
        des.fillStyle = this.a
        des.fillRect(this.x,this.y,this.w,this.h)
    }
}

function alturaAleatoria(){
    return Math.random() * 500 + 100
}




        class Carro extends Obj{
            mov_car_jogador(){
                if(this.y < 60){
                    this.y = 60
                }
                
                if(this.y > 600){
                    this.y = 600
                }

                if(teclas["w"]){
                    this.y -= 5
                }
            
                if(teclas["s"]){
                    this.y += 5
                }
            
            }
            des_carro_old() {
                // Roda dianteira esquerda (agora superior frente)
                des.beginPath()
                des.lineWidth = '5'
                des.strokeStyle = 'black'
                des.fillStyle = 'black'
                des.rect(this.x + 60, this.y - 50, 10, 10) 
                des.stroke()
                des.fill()
            
                // Roda dianteira direita (agora inferior frente)
                des.beginPath()
                des.rect(this.x + 60, this.y, 10, 10)
                des.stroke()
                des.fill()
            
                // Roda traseira esquerda (agora superior trás)
                des.beginPath()
                des.rect(this.x + 10, this.y - 50, 10, 10)
                des.stroke()
                des.fill()
            
                // Roda traseira direita (agora inferior trás)
                des.beginPath()
                des.rect(this.x + 10, this.y, 10, 10)
                des.stroke()
                des.fill()
            
                // Trapézio do corpo (Corpo principal rotacionado)
                des.beginPath()
                des.moveTo(this.x, this.y - 50) 
                des.lineTo(this.x, this.y)
                des.lineTo(this.x + 50, this.y - 10)
                des.lineTo(this.x + 50, this.y - 40)
                des.closePath()
                des.lineWidth = '5'
                des.strokeStyle = 'blue'
                des.fillStyle = this.a
                des.stroke()
                des.fill()
            
                // Corpo frente (retângulo do "nariz")
                des.beginPath()
                des.rect(this.x + 50, this.y - 40, 20, 30)
                des.stroke()
                des.fill()
            
                // Asa frontal (vertical na ponta direita)
                des.beginPath()
                des.rect(this.x + 70, this.y - 50, 10, 50)
                des.stroke()
                des.fill()
            }


            
    }
    




class CarroInimigo extends Obj{
    des_carro_old2() {
        // Roda dianteira esquerda (agora superior frente)
        des.beginPath()
        des.lineWidth = '5'
        des.strokeStyle = 'black'
        des.fillStyle = 'black'
        des.rect(this.x + 60, this.y - 50, 10, 10) 
        des.stroke()
        des.fill()
    
        // Roda dianteira direita (agora inferior frente)
        des.beginPath()
        des.rect(this.x + 60, this.y, 10, 10)
        des.stroke()
        des.fill()
    
        // Roda traseira esquerda (agora superior trás)
        des.beginPath()
        des.rect(this.x + 10, this.y - 50, 10, 10)
        des.stroke()
        des.fill()
    
        // Roda traseira direita (agora inferior trás)
        des.beginPath()
        des.rect(this.x + 10, this.y, 10, 10)
        des.stroke()
        des.fill()
    
        // Trapézio do corpo (Corpo principal rotacionado)
        des.beginPath()
        des.moveTo(this.x, this.y - 50) 
        des.lineTo(this.x, this.y)
        des.lineTo(this.x + 50, this.y - 10)
        des.lineTo(this.x + 50, this.y - 40)
        des.closePath()
        des.lineWidth = '5'
        des.strokeStyle = 'blue'
        des.fillStyle = this.a
        des.stroke()
        des.fill()
    
        // Corpo frente (retângulo do "nariz")
        des.beginPath()
        des.rect(this.x + 50, this.y - 40, 20, 30)
        des.stroke()
        des.fill()
    
        // Asa frontal (vertical na ponta direita)
        des.beginPath()
        des.rect(this.x + 70, this.y - 50, 10, 50)
        des.stroke()
        des.fill()
    }

    mov_car(){
        this.x -= 4   // <-- FAZ ELE ANDAR
    
        if(this.x < -20){
            this.x = 1300
            this.y = alturaAleatoria()
        }
    }
}
let teclas = {}

document.addEventListener("keydown", (e)=>{
    teclas[e.key.toLowerCase()] = true
})

document.addEventListener("keyup", (e)=>{
    teclas[e.key.toLowerCase()] = false
})
