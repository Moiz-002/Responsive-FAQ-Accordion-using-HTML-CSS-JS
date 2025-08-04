const toggleButtons = document.querySelectorAll('.toggle-button');
let currentOpenButton = null;
let currentFaqAnswer = null;

toggleButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const clickedButton = e.currentTarget;
    const answerId = `faq${clickedButton.value}`;
    const answerElement = document.querySelector(`#${answerId}`);

    if (currentOpenButton === clickedButton) {
      clickedButton.innerHTML = `<img src="./images/icon-plus.svg" alt="Icon Plus" class="toggle-icon" />`;
      answerElement.classList.add('hidden');
      currentOpenButton = null;
      currentFaqAnswer = null;
    } else {
      if (currentOpenButton) {
        currentOpenButton.innerHTML = `<img src="./images/icon-plus.svg" alt="Icon Plus" class="toggle-icon" />`;
        document.querySelector(`#${currentFaqAnswer}`).classList.add('hidden');
      }

      clickedButton.innerHTML = `<img src="./images/icon-minus.svg" alt="Icon Minus" class="toggle-icon" />`;
      answerElement.classList.remove('hidden');

      currentOpenButton = clickedButton;
      currentFaqAnswer = answerId;
    }
  });
});
