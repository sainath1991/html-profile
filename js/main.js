let menuOpen = document.querySelector('.mob-nav')
let navigation = document.querySelector('.navigation')
console.log(menuOpen)
console.log(navigation)

menuOpen.addEventListener('click', function() {
  navigation.classList.toggle('show')
})