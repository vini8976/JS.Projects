const form = document.querySelector('form')

form.addEventListener('submit', function(e){
    e.preventDefault()

const height  = parseInt(document.querySelector('#height').value)
const weight = parseInt(document.querySelector('#weight').value)
const results  = (document.querySelector('#results').value)

if(height === '' || height <0 || isNaN(height)){
results.innerHTML = "PLease give a valid height"
// to add value to results we will use innerHTML
}
})