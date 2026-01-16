const usuario = 'Alex'
const senha = '1234'
const idade = 32
const status = false

if(usuario === 'Ale' && senha === '1234'){
    if(status === true){
        console.log(`Bem vindo de volta ${usuario}`)
    }else{
        console.log('Necessário atualizar os dados cadastrais.')
    }
}else{
    console.log('Usuário ou senha incorretos')
}

