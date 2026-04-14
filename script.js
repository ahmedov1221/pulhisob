let pul = prompt("Qancha pulingiz bor?");

let jami =
500 * 1000 +
250 * 1000 +
120 * 1300;

let text = document.querySelector(".text");

if (pul >= jami) {
    text.innerHTML = 'Oq yol, Alisher!';
    console.log('Oq yol, Alisher!');
} else {
    text.innerHTML = 'Alisher, ozgina sabr qilish kerak bolar ekan.';
    console.log('Alisher, ozgina sabr qilish kerak bolar ekan.');
}