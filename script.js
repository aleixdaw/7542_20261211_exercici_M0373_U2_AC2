// =========================================================================
// PLAYGROUND 2: NIVELL INTERMIG (7 TASQUES)
// Recorda: Pots accedir directament als elements HTML pel seu ID (ex: outT1.textContent...)
// =========================================================================

// =========================================================================
// BLOC 1: VALIDACIÓ D'INPUTS, CÀLCULS I CLASSES DINÀMIQUES
// =========================================================================

// TASCA 1: Calculadora d'IMC amb semàfor visual
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
    let altura = Number(inT1Alcada.value);
    let pes = Number(inT1Pes.value);
    let massa = Number(pes / (altura * altura))
    
    outT1.textContent = massa;
    if (massa < 18.5 || massa > 25) {
        outT1.classList.add = "alerta-activa";
    } else {
        outT1.classList.remove = "alerta-activa";
    }
}

// TASCA 2: Control d'aforament d'un local (Màxim 5 persones)
btnT2Entrar.addEventListener('click', entrarTasca2);
btnT2Sortir.addEventListener('click', sortirTasca2);

let contador = 0;

function entrarTasca2() {
    if (contador < 5) {
        contador++;
        outT2.textContent = `Persones dins: ${contador} /5 `;
    }
    comprovarAforament();
}
function sortirTasca2() {
    if (contador > 0) {
        contador--;
        outT2.textContent = `Persones dins: ${contador} /5 `;
    }
    comprovarAforament();
}
function comprovarAforament() {
    if (contador === 5) {
        outT2.textContent = "AFORAMENT COMPLET";
        outT2.classList.add = "alerta-activa";
    }
}

// TASCA 3: Validador de fortalesa de contrasenya
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
    let contrasenya = inT3Pass.value;
    let longitud = contrasenya.length;
    if(longitud < 6) {
        outT3.textContent = "Dèbil";
        outT3.style.backgroundColor = "red";
    }
    else if(longitud >= 6 && longitud <= 10) {
        outT3.textContent = "Mitjana";
        outT3.style.backgroundColor = "yellow";
    }
    else if(longitud > 10) {
        outT3.textContent = "Forta";
        outT3.style.backgroundColor = "green";
    }
    else{
        outT3.textContent = "Sin comentarios";
        outT3.style.backgroundColor = "white";
    }
}

// TASCA 4: Calculadora de descompte en botiga
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {
    let precio = Number(inT4Preu.value);
    let codigo = inT4Codi.value;

    if (codigo === "PROMO10" && precio >= 50) {
        precio = precio * 0.8; 
    }
    else if (codigo === "PROMO10" || precio >= 50) {
        precio = precio * 0.9;
    }
    else {
        precio = precio;
    }
    
    outT4.textContent = precio + "€";
}
// =========================================================================
// BLOC 2: BUCLES AMB LÒGICA CONDICIONAL I ACUMULADORS
// =========================================================================

// TASCA 5: Suma només dels números parells fins a N
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {

    let suma = 0; 
    let N = Number(inT5Max.value);
    for (let i = 1; i <= N; i++) {
        if (i % 2 === 0) {
            suma = suma + i;
        }
    }
    outT5.textContent = suma;    
}

// TASCA 6: Taula de multiplicar amb destacat
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {

    let N = Number(inT6Num.value);

    for (let i = 0; i <= 10; i++) {
        let resultat = N * i;

        if (resultat % 5 === 0) {
            resultat = resultat + "⭐";
        }

        outT6.innerHTML += `${N} x ${i} = ${resultat}<br>`;
    }
}

    

// =========================================================================
// BLOC 3: VARIABLES D'ESTAT I JOCS DE LÒGICA
// =========================================================================

// TASCA 7: Endevina el número secret (1-10) amb límit de 3 intents
btnT7.addEventListener('click', executarTasca7);

    
    let intents = 0;

    function executarTasca7() {
    const secret = Math.floor(Math.random() * 10) + 1;
    let N = Number(inT7Intent.value);
    let mensaje = "";
    
        if (intents < 3) {

            if(N === secret) {
                mensaje = "Has encertat!";
            }
            else {
                mensaje = "Has fallat!"
                if (N < secret) {
                    mensaje += " El número secret és més gran.";
                }
                else {
                    mensaje += " El número secret és més petit.";
                }
            }
            outT7.textContent = mensaje;
            intents++;
        if (intents === 3) {
            btnT7.disabled = true;
        }
        }
    }