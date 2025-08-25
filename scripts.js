let list = document.querySelectorAll('.item')
let next = document.querySelector('#next')
let prev = document.querySelector('#prev')

let count = list.length
let active = 0

next.onclick = () => {
    let activeOld = document.querySelector('.active')
    activeOld.classList.remove('active')


    if (active >= count - 1) {
        active = 0
    } else if (active < count) {
        active = active + 1
    }
    list[active].classList.add('active')

}

prev.onclick = () => {
    let activeOld = document.querySelector('.active')
    activeOld.classList.remove('active')

    if (active <= 0) {
        active = count -1
    } else if (active > - 1) {
        active = active - 1
    }
    list[active].classList.add('active')
}