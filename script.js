const copyBtn = document.querySelector('button')
const textarea = document.querySelector('textarea')


copyBtn.addEventListener('click', () => {
    textarea.select()
    let textValue = textarea.value;


    navigator.clipboard.writeText(textValue)
    copyBtn.innerText = 'copied'
    copyBtn.style.backgroundColor = '#03A9f8'



    setTimeout(() => {
     copyBtn.innerText = 'copy it'
     copyBtn.style.backgroundColor = '#B3E5FC'
    }, 1500);

})

