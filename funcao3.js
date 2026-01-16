const valores = (...args)=>{
    console.log(`Quantidade: ${args.length}`)
    if(args.length > 10){
        console.log('Foram informados mais de 10 argumentos')
    }else if(args.length > 5){
        console.log('Foram informados mais de 5 argumentos')
    }else if(args.length > 1){
        console.log('Foram informados mais de um argumentos')
    }else{
        console.log('Foi informado apensa um argumento')
    }
    for(let i = 0 ; i<args.length ; i++){
        console.log(`${i} - ${args[i]}`)
    }
}

valores()