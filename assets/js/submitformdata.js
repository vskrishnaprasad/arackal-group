// function submitFormData(){

// }

const form = document.getElementById("form");

const successAlert = document.getElementById("successAlert");
const contactDetails = document.getElementById("contactDetails");
const getInTouvchHeading = document.getElementById("getInTouvchHeading");
const googleMaps = document.getElementById("googleMaps");
const result = document.getElementById("form");



form.addEventListener("submit", function (e) {
    
  if(!validateForm())
  {
    return;
  }

  const formData = new FormData(form);
  e.preventDefault();
  var object = {};
  formData.forEach((value, key) => {
    object[key] = value;
  });
  console.log(object)
  var data = `?NAME=${object.NAME}&MAIL=${object.MAIL}&PHONE=${object.PHONE}&SUBJECT=${object.SUBJECT}&MESSAGE=${object.MESSAGE}`;
  fetch("https://script.google.com/macros/s/AKfycbzS95y7sLMd8zXfICkBLaYgjcDhc8-zYFF3a4ZycZhgWLIhSqM2EC-z39T4vMHiPfkf/exec"+data, {
    method: "GET",
    mode: 'cors',
  })
    .then(async (response) => {
      let json = await response.json();
      if (response.status == 200) {
        console.log("success : ", json)
      } else {
        console.log(response);
      }
    })
    .catch((error) => {
      console.log(error);
    })
    .then(function () {
        console.log("done");
        // form.reset();
        result.style.display = "none";
        contactDetails.style.display = "none";
        successAlert.style.display = "block";
        getInTouvchHeading.style.display = "none";
        googleMaps.style.display = "none";
        setTimeout(() => {
            window.open("./index.html","_self")
        }, 3000);
    });
});



// Form validation code will come here.
const validateForm = () => {
    if( form.NAME.value == "" ) {
       alert( "Please provide your name!" );
       form.Name.focus() ;
       return false;
    }
    if( form.MAIL.value == "" ) {
       alert( "Please provide your Email!" );
       form.EMail.focus() ;
       return false;
    }
    
    if( form.PHONE.value == "" ) {
        alert( "Please provide your phone number!" );
        form.EMail.focus() ;
        return false;
     }
    
     if( form.SUBJECT.value == "" ) {
        alert( "Please provide your subject!" );
        form.EMail.focus() ;
        return false;
     }
     
    return( true );
 }