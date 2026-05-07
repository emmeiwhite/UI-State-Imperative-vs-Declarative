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

async function getAdvice() {
  try {
    const response = await fetch(url)
    const data = await response.json()

    console.log(data)
  } catch (error) {}
}
