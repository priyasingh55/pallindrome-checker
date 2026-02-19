console.log('Hello!');

//Pallindrome checker
const inputText = document.getElementById('pallindromeChecker');
const button = document.getElementById('check');
button.addEventListener('click', () => {
  let input = inputText.value;
  let isPallindrome = true;
  for (let i = 0; i < input.length / 2; i++) {
    if (input[i] !== input[input.length - 1 - i]) {
      isPallindrome = false;
    }
  }

  alert(
    isPallindrome ? 'it is pallindrome in nature' : 'it is not a pallindrome'
  );
  inputText.value = '';
});
