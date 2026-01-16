// v e v = v
// v e f = f
// f e v = f
// f e f = f

// v ou v = v
// v ou f = v
// f ou v = v
// f ou f = f

// let n1 = 20
// console.log('Resultado',n1%2)
// console.log(n1 % 2 === 0)

// if(n1 % 2 === 0){
//     console.log('O número é par')
// }else{
//     console.log('O número é impar')
// }

// let idade = 19
// if(idade >= 18){
//     console.log('Acesso liberado')
// }else{
//     console.log('Acesso bloqueado')
// }

// let status = false
// if(!status){
//     console.log('Acesso negado')
// }else{
//     console.log('Acesso liberado')
// }

// if(status){
//     console.log('Acesso liberado')
// }else{
//     console.log('Acesso negado')
// }

// let user = 'Alex'
// if(user){
//     console.log(user)
// }else{
//     console.log('Não tem usuário acessando o sistema')
// }

let user
let pass
if(user && pass){
    console.log('Acesso liberado')
}else{
    console.log('Acesso negado')
}

let idade = 18
let nacionalidade = 'brasileiro'

if(idade >= 18 && nacionalidade === 'brasileiro'){
    console.log('Elegível para o alistamento militar')
}else{
    console.log('Inelegível para o alistamento militar')
}

let message
let erro = "Usuário ou senha não existe"

let script = message || erro

if(message || erro){
    console.log(script)
}else{
    console.log(script)
}
