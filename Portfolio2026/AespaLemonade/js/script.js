const formatarDigito = (digito) => `0${digito}`.slice(-2);
const atualizar = (tempo) => {
    const segundos = document.getElementById('segundos');
    const minutos = document.getElementById('minutos');
    const horas = document.getElementById('horas');
    const dias = document.getElementById('dias');

    const qtdSegundos = tempo % 60;
    const qtdMinutos = Math.floor((tempo % (60*60)) / 60);
    const qtdHoras = Math.floor((tempo % (60*60*24)) / (60*60));
    const qtdDias = Math.floor(tempo / (60*60*24));

    segundos.textContent = formatarDigito(qtdSegundos);
    minutos.textContent = formatarDigito(qtdMinutos);
    horas.textContent = formatarDigito(qtdHoras);
    dias.textContent = formatarDigito(qtdDias);
};
let tempo = (4 * 24 * 60 * 60) + (13 * 60 * 60) + (10 * 60);
  atualizar(tempo);
  const contagem = setInterval(() => {
    tempo--; 
    atualizar(tempo);
  } , 1000 );