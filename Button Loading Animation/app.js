const loadButton=document.querySelector('#loadButton');
const loader=document.querySelector('#loader');
const demoForm=document.querySelector('#my-form');

loadButton.addEventListener('click',() => {
    loadButton.disabled =true;
    loader.style.display='inline-block';

    setTimeout(() =>{
        loadButton.disabled=false;
        loader.style.display='none';
        demoForm.reset();
    },2000);
});