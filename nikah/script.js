const noBtn = document.getElementById('noBtn');

noBtn.addEventListener('mouseover', () => {

  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 70);

  noBtn.style.position = 'absolute';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';

});

function accepted(){

  document.getElementById('message').style.display = 'block';

  createConfetti();

}

function createConfetti(){

  for(let i = 0; i < 100; i++){

    const confetti = document.createElement('div');

    confetti.innerHTML = '❤';

    confetti.style.position = 'absolute';

    confetti.style.left = Math.random() * window.innerWidth + 'px';

    confetti.style.top = '-20px';

    confetti.style.fontSize =
    Math.random() * 30 + 10 + 'px';

    confetti.style.color = 'white';

    confetti.style.animation =
    `fall ${Math.random() * 3 + 2}s linear`;

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 5000);

  }

}

const style = document.createElement('style');

style.innerHTML = `

@keyframes fall{

  to{
    transform:translateY(110vh) rotate(720deg);
    opacity:0;
  }

}

`;

document.head.appendChild(style);