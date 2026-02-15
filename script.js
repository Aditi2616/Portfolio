document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Thank you, ' + document.getElementById('name').value + '! I will contact you soon.');
  this.reset();
});
