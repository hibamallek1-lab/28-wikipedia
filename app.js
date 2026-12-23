const url =
  'https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=20&format=json&origin=*&srsearch='

const formDOM = document.querySelector('.form')
const inputDOM = document.querySelector('.form-input')
const resultDOM = document.querySelector('.results')

const fetchPages = async (searchValue) => {
  resultDOM.innerHTML = '<div class="loading"></div>'
  try {
    const response = await fetch(`${url}${searchValue}`)
    const data = await response.json()
    const { search } = data.query
    if (search.length < 1) {
      resultDOM.innerHTML = `<h4 class="error">no matching results. Please try again</h4>`
      return
    }
    resultDOM.innerHTML = `<div class="articles">${search
      .map((page) => {
        const { title, snippet, pageid } = page
        return `<a href="https://en.wikipedia.org/?curid=${pageid}" target="_blank" rel="noopener">
          <h4>${title}</h4>
          <p>${snippet}</p>
        </a>`
      })
      .join('')}</div>`
  } catch (error) {
    resultDOM.innerHTML = `<h4 class="error">there was an error...</h4>`
  }
}

formDOM.addEventListener('submit', (e) => {
  e.preventDefault()
  const value = inputDOM.value
  if (!value) {
    resultDOM.innerHTML = `<h4 class="error">please enter valid search term</h4>`
    return
  }
  fetchPages(value)
})
