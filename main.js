const btns = document.querySelectorAll("[data-target]");
const close_modals = document.querySelectorAll(".close-modal");
const overLay = document.getElementById("overLay");
//  For opeining popup

btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelector(btn.dataset.target).classList.add("active");
        overLay.classList.add("active")
    });
});

//   For closing popup using "x" sign

close_modals.forEach((btn) => {
    btn.addEventListener("click", () => {
        const modal = btn.closest(".modal");
        modal.classList.remove("active");
        overLay.classList.remove("active");
    });
});

// After opening popup, if you click outside the popup, it will close.

window.onclick = (event) => {
    if (event.target == overLay) {
        const modals = document.querySelectorAll(".modal");
        modals.forEach((modal) => modal.classList.remove("active"));
        overLay.classList.remove("active");
    }
};
//    let anyname = "kenny";
//  let clicked = overLay.addEventListener("click", function(e) {
//     window.Text = "Please fill in the form very well";
//     clicked = document.createElement ('h1')
//     clicked = document.body.style = 'color: red';
//     clicked = document.body.style = 'font-size: 100px';
//     console.log(clicked);
//  })

// Contact form validation 

function validate() {
    var name = document.getElementById("name").value;
    var subject = document.getElementById("subject").value;
    var phone = document.getElementById("phone").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var error_message = document.getElementById("error_message");
    error_message.style.padding = "10px";
    var text;

    if (name.length < 2) {
        text = "Please fill in the form correctly!! ";
        error_message.innerHTML = text;
        return false;
    }
    if (subject.length < 10) {
        text = "Please Enter Correct Subject (Minimum 10 characters)";
        error_message.innerHTML = text;
        return false;
    }
    if (isNaN(phone) || phone.length != 10) {
        text = "Please Enter a valid Phone number (10-digit)";
        error_message.innerHTML = text;
        return false;
    }
    if (message.length >= 500) {
        text = "Please enter less than 500 characters";
        error_message.innerHTML = text;
        return false
    }

    alert ("Form submitted successfully! Thank you for contacting us");
     return true;
   }

   function filter() {
     var filterValue, input, productList, productName, h4, i;
     input = document.getElementById("search");
     filterValue = input.value.toUpperCase();
     productList = document.getElementById("product-list");
     productName = productList.getElementsByClassName("col-4");

      for (i = 0; i < productName.length; i++) {
        h4 = productName[i].getElementsByTagName("h4") [0];

        if (h4.innerHTML.toUpperCase().indexOf(filterValue) > -1) {
            productName[i].style.display = "";
        }
        else {
            productName[i].style.display = "none"
        }
      }
   }

   function sortList() {
    var productList, productName, i, switching, b, c, shouldSwitch;
    productList = document.getElementById("product-list");
    productName = productList.getElementsByClassName("col-4");
    switching = true;
     while (switching) {
        switching = false;
        // Loop is running through each product

        for  (i = 0; i < (productName.length - 1); i++) {
            shouldSwitch = false;
            b = productName[i].getElementsByTagName("span")[0].innerHTML;
            c = productName[i+1].getElementsByTagName("span")[0].innerHTML;

            if (Number (b) > Number(c)) {
                shouldSwitch = true;
                break;
            }
        }

        if (shouldSwitch) {
            productName[i].parentNode.insertBefore(productName[i + 1], productName[i]);
            switching = true;
        }
     }
   }

//    DarkMode

let body = document.querySelector("body");
let dark = document.querySelector("#dark");


dark.onclick = function () {
  if (dark.checked == true) {
    body.classList.add("darkMode");
  } else {
    body.classList.remove("darkMode");
  }
};


// End DarkMode  