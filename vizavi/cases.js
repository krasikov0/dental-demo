if (window.clinic.demo) {
  document.querySelector('main').hidden = false;
  document.getElementById('cases-demo-label').hidden = false;
} else {
  location.replace('index.html');
}
