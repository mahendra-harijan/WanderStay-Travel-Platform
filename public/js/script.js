// for  a form validation in client side
// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()


// for a flash mesasge transation 
 setTimeout(function () {
    var alertBox = document.getElementById("myAlert");
    if (alertBox) {
      var bsAlert = bootstrap.Alert.getOrCreateInstance(alertBox);
      bsAlert.close();
    }
  }, 5000);