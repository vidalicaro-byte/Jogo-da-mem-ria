let primeiraCarta = null
let segundaCarta = null
let bloqueado = false
let pontos = 0
let paresEncontrados = 0

const cartas = document.querySelectorAll('.carta')

cartas.forEach((carta) => {
    let numeroAleatorio = Math.random()
     carta.style.order = Math.floor(Math.random() * 100)
})

const placar = document.querySelector('#pontos')
const mensagemVitoria = document.querySelector('#mensagem-vitoria')


cartas.forEach((carta) => {
    carta.addEventListener('click', () => {

        if (bloqueado) return

        if (carta === primeiraCarta) return

        if (carta.classList.contains('acertou')) return

        carta.classList.add('flip')

        if (primeiraCarta === null) {
            primeiraCarta = carta
        } else {
            segundaCarta = carta

            if (primeiraCarta.dataset.card === segundaCarta.dataset.card) {
                primeiraCarta.classList.add('acertou')
                segundaCarta.classList.add('acertou')

                pontos++
                paresEncontrados++

                placar.textContent = pontos
                
                primeiraCarta = null
                segundaCarta = null

                if (paresEncontrados === cartas.length / 2) {
                    mensagemVitoria.textContent = 'Parabéns! Você venceu o jogo!'
                }

            } else {
                bloqueado = true

                setTimeout(() => {
                    primeiraCarta.classList.remove('flip')
                    segundaCarta.classList.remove('flip')

                    primeiraCarta = null
                    segundaCarta = null
                    bloqueado = false
                }, 1000)
            }
        }
    })
})