let idade_candidato = 23
let idade_aceitavel = 18
if(idade_candidato>=idade_aceitavel){
    console.log('Candidato aceito por idade')
}else{
    console.log('Candidato rejeitado por idade')
}

let saldo = 2000
let compra = 2001

if(saldo >= compra){
    console.log('Compra aprovada')
}else{
    console.log('Compra rejeitada')
}

let idade_alistando = 19
let nacionalidade_alistando = 'brasileiro'

if(idade_alistando >= 18 && nacionalidade_alistando !== 'brasileiro'){
    console.log('Inelegível para o alistamento militar')
}else{
    console.log('Elegível para o alistamento militar')
}

let salario_base = 1518
let renda = 4000

if(renda < salario_base/2){
    console.log('Usuário em situação de miséria')
}else if(renda < salario_base){
    console.log('Usuário em situação de vulnerabilidade')
}else{
    console.log('Usuário em situação de atenção')
}
