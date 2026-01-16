let desejo = 'comida'

let comidas = ['Doces','Tortas','Sorvetes']
let games = ['PS5', 'Notebook Gamer']

if(desejo === 'comida'){
    console.log('Lista de desejos abaixo')
    console.log('=================')
    for(let c = 0 ; c<comidas.length ; c++){
        console.log(comidas[c])
    }
}else if(desejo === 'game'){
    console.log('Lista de desejos abaixo')
    console.log('=================')
    for(let c = 0 ; c<games.length ; c++){
        console.log(games[c])
    }
}else if(desejo === '' || desejo === undefined || desejo === null){
    console.log('Lista de desejos não dfinida ou não atribuída')
}else{
    console.log("Desjo não reconhecido, por tanto não a lista para o desejo informado")
}