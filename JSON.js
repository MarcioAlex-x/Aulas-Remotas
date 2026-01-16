const myJson = [
    {
        "nome":"Alex",
        "profissao":"Professor",
        "area_aturacao":"TI"
    }
]

const infosMap = () =>{
    const data = myJson.map((el)=>{
        console.log(el)
    })
}

infosMap()
