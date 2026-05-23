/* TODAS LAS CARDS */
const cards = document.querySelectorAll('.card');

/* RECORRER */
cards.forEach(card => {

    const info = card.querySelector('.info-extra');

    /* CLICK */
    card.addEventListener('click', (e) => {

        e.stopPropagation();

        /* CERRAR OTRAS */
        document.querySelectorAll('.info-extra')
        .forEach(item => {

            if(item !== info){
                item.classList.remove('show');
            }

        });

        /* MOSTRAR / OCULTAR */
        info.classList.toggle('show');

    });

});

/* CERRAR AL HACER CLICK AFUERA */
document.addEventListener('click', () => {

    document.querySelectorAll('.info-extra')
    .forEach(info => {
        info.classList.remove('show');
    });

});