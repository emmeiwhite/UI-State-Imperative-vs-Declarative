//1.  Designing state values (The data that changes in our application)
let count = 0
let advice = ''
let error = ''
let loading = false

// Third Party URL for data, First get data, then save in state variable
const url = 'https://api.adviceslip.com/advice'

/** 2. Now, comes the direct DOM Manipulation part */

const btnElem = document.querySelector('button')
const adviceElem = document.querySelector('.advice')
const countElem = document.querySelector('.count')

// For loading and error states we'll have to handle UI manually
const mainElem = document.querySelector('.main-content')

async function getAdvice() {
  adviceElem.textContent = 'Loading ...'
  try {
    const response = await fetch(url)
    const data = await response.json()

    const { advice } = data.slip
    count += 1

    /* --
    const htmlTemplate = `<div class="main-content flex flex-col justify-center items-center">

      <h1 class="count text-5xl">${count}</h1>

      <p class="advice my-5">${advice}</p>
      <button class="px-4 py-2 border border-orange-600 rounded-sm">Get Advice</button>
    </div>`

    mainElem.innerHTML = htmlTemplate
    -- */

    adviceElem.textContent = advice
  } catch (error) {
    adviceElem.textContent = 'Error Loading Advice'
  }
}

// 3. Important part: Events. It is the events which modifies UI by one way or the other.
// Events can be user-events, system-events (response of API) etc

btnElem.addEventListener('click', function () {
  getAdvice()
})
