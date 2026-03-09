import url from 'url';
const urlString='https://www.google.com/search?q=kfc&oq=kfc&gs_lcrp=EgZjaHJvbWUqBwgAEAAYjwIyBwgAEAAYjwIyEwgBEC4YxwEYsQMYyQMY0QMYgAQyCggCEAAYsQMYgAQyCggDEAAYkgMYgAQyCggEEAAYkgMYgAQyBwgFEAAYgAQyBwgGEAAYgAQyBggHEAUYQNIBCDY3NThqMGo3qAIAsAIA&sourceid=chrome&ie=UTF-8';

//constructing a URL object
const urlObj = new URL(urlString);
console.log(urlObj)

//Extracting current file path
const __filename= url.fileURLToPath(import.meta.url)
console.log(__filename)

//turning URL object to url string
console.log(url.format(urlObj))

console.log(urlObj.search)
const params = new URLSearchParams(urlObj.search)
console.log('search params',params)