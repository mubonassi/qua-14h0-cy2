function helloWorld(){
  alert('Holle Werld!');
}

function mudarTexto(){
  const paragrafo1 = document.getElementById('"paragrafo1');

  paragrafo1.textContent = 'O texto foi mudado';
}

function transferirTexto(){
  const paragrafo2 = document.getElementById('paragrafo2');
  const txt2 = document.getElementById('txt2');

  paragrafo2.textContent = txt2.value;
}

function personalizarTexto(){
  const paragrafo3 = document.getElementById('paragrafo3');
  const txt3 = document.getElementById('txt3').value;
  const cor3 = document.getElementById('cor3').value;

  paragrafo3.textContent = txt3;
  paragrafo3.style.backgroundColor = cor3;
}

function personalizarImagem(){
  const url = document.getElementById('url').value;
  const largura = Number(document.getElementById('largura').value);
  const altura = Number(document.getElementById('altura').value);
  const imagem = document.getElementById('imagem');

  imagem.src = url;
  imagem.width = largura;
  imagem.height = altura;
}

document.getElementById('formulario').addEventListener('submit',function(event){
  event.preventDefault();

  const titulo = document.getElementById('titulo').value;
  const corpo = document.getElementById('corpo').value;
  const url = document.getElementById('url2').value;
  const aTitulo = document.getElementById('aTitulo');
  const aCorpo = document.getElementById('aCorpo');
  const aImagem = document.getElementById('aImagem');
  
  aTitulo.textContent = titulo;
  aCorpo.textContent = corpo;
  aImagem.src = url;
});
