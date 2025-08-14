const consumo = {
    adulto: { carne: 400, cerveja: 1200, bebida: 1000 },
    crianca: { carne: 200, bebida: 500 }
};
const consumoExtra = {
    adulto: { carne: 650, cerveja: 2000, bebida: 1500 },
    crianca: { carne: 325, bebida: 750 }
};
document.getElementById("churrascoForm").addEventListener("submit", (e) => {
    let adultos = parseInt(document.getElementById("adultos").value);
    let criancas = parseInt(document.getElementById("criancas").value);
    let horas = parseInt(document.getElementById("horas").value);

    e.preventDefault();
    const total = calculo(adultos, criancas, horas);
    renderizar(total);
});

function calculo(a, c, h) {
    let base
    if (h > 6) {
        base = consumoExtra;
    }
    else {
        base = consumo;
    }
    return {
        carne: (base.adulto.carne * a) + (base.crianca.carne * c),
        cerveja: base.adulto.cerveja * a,
        bebida: (base.adulto.bebida * a) + (base.crianca.bebida * c)
    }
};
function renderizar(total) {
    let carne = document.getElementById("carne")
    let cerveja = document.getElementById("cerveja")
    let bebida = document.getElementById("bebida")

    carne.textContent = `Carne: ${total.carne}g`
    cerveja.textContent = `Cerveja: ${total.cerveja}ml`
    bebida.textContent = `Bebida: ${total.bebida}ml`
}