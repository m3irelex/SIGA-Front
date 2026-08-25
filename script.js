window.addEventListener('load', () => {
    
    function animarLuz(tempo) {
        const velocidade = tempo / 1000; 
        const alturaMinima = 42; 
        const alturaMaxima = 50; 
        const oscilacao = (Math.sin(velocidade) + 1) / 2;
        const alturaAtual = alturaMinima + (oscilacao * (alturaMaxima - alturaMinima));
        
        document.body.style.setProperty('--altura-max', `${alturaAtual}vh`);
        
        requestAnimationFrame(animarLuz);
    }

    requestAnimationFrame(animarLuz);
});