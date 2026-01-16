const form = document.querySelector('form')
const input = document.querySelector('input')
const btn = document.querySelector('.btn')
const content_name = document.querySelector('.content-name')
const p = document.querySelector('p')

form.addEventListener('submit',(e)=>{
    e.preventDefault()
    p.innerText = ''
    content_name.innerHTML += `${input.value}<br/>`
    input.value = ''
})


