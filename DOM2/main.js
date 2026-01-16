addEventListener('DOMContentLoaded',()=>{

    const container = document.querySelector('.container')
    const box_click = document.querySelector('.box-click')
    const clicker = document.querySelector('.clicker')
    const span = document.querySelector('span')
    let status

    box_click.addEventListener('click',()=>{
        if(status === true){
            clicker.classList.add('clicker-white')
            box_click.classList.add('box-click-dark')
            document.body.classList.add('container-white')
            status = false
        }else{
            clicker.classList.remove('clicker-white')
            box_click.classList.remove('box-click-dark')
            document.body.classList.remove('container-white')
            status = true
        }
    })

})