let n1 = 2
let n2 = 4

const somar = (x,y)=>{
    console.log(x+y)
}

somar(n1, n2)

const subtracao = (x,y)=>{
    console.log(x-y)
}

subtracao(9,2)

const valores = (...args) =>{
    console.log(args)
    for(let i = 0 ; i<args.length; i++){
        console.log(args[i])
    }
}

valores(4,5,8,9)

