// mainDisplay function
function mainDisplay() {
  document.getElementById("shadow").classList.remove("d-none");
}
// mainRemove function
function mainRemove() {
  document.getElementById("shadow").classList.add("d-none");
}
// cross remove function
var x = document.getElementById("buttonIcon");
x.addEventListener("click", mainRemove);

// main variables
var imageInput = document.getElementById("userIamge");
var fullNameInput = document.getElementById("fullName");
var phoneNameInput = document.getElementById("phoneNumber");
var emailAdressInput = document.getElementById("emailAdress");
var AddressInput = document.getElementById("Address");
var RelationInput = document.getElementById("Relation");
var NotesInput = document.getElementById("Notes");
var FavoriteInput = document.getElementById("Favorite");
var EmergencyInput = document.getElementById("Emergency");
var favCount = document.getElementById("favCount");
var emergCount = document.getElementById("emergCount");
var contactDiv = document.getElementById("contactDiv");
var totalContact = document.getElementById("totalContact");
var contactSearch = document.getElementById("contactSearch");

var contactList;

if (localStorage.getItem("contacts") == null) {
  contactList = [];
} else {
  contactList = JSON.parse(localStorage.getItem("contacts"));
  contactDisplay();
}
// delete function
function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then(result => {
    if (result.isConfirmed) contactList.splice(index, 1);
    contactDisplay();
    localStorage.setItem("contacts", JSON.stringify(contactList));
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success",
    });
  });
}
// add function
function addcontact() {
  if (!validationform()) return;
  var contactInfo = {
    name: fullNameInput.value,
    phone: phoneNameInput.value,
    email: emailAdressInput.value,
    address: AddressInput.value,
    Relation: RelationInput.value,
    Notes: NotesInput.value,
    Favorite: FavoriteInput.checked,
    Emergency: EmergencyInput.checked,
  };

  contactList.push(contactInfo);
  console.log(contactList);

  cancel();
  contactDisplay();
  localStorage.setItem("contacts", JSON.stringify(contactList));
  mainRemove();

  Swal.fire({
    title: "Added!",
    text: "Contact had being Added successfully!",
    icon: "success",
  });
}
// cancel function
function cancel() {
  fullNameInput.value = null;
  phoneNameInput.value = null;
  emailAdressInput.value = null;
  AddressInput.value = null;
  RelationInput.value = null;
  NotesInput.value = null;
  FavoriteInput.checked = false;
  EmergencyInput.checked = false;
}
// display function

function contactDisplay() {
  var cartoon = "";
  var favoerCount = 0;
  var emergerCount = 0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].Favorite) {
      favoerCount++;
    }
    if (contactList[i].Emergency) {
      emergerCount++;
    }

    cartoon += `
                  <div class="col-md-6 bg-white rounded-3 p-3 text-start">
                    <div class="top-item d-flex column-gap-3 mb-3">
                      <div
                        class="first favorit-bg rounded-3 position-relative d-flex align-items-center justify-content-center"
                      >
                        <span class="text-white fw-bold">${contactList[i].name.charAt(0)}${contactList[i].name.charAt(1)}</span>
                        <i
                          class="${contactList[i].Favorite ? "fix1" : " "}  fa-solid text-white fa-star position-absolute d-flex justify-content-center align-items-center"
                        ></i>
                        <i
                          class="  ${contactList[i].Emergency ? "fix2" : " "}    fa-solid text-white fa-heart-pulse d-flex justify-content-center align-items-center position-absolute"
                        ></i>
                      </div>
                      <div class="left-sit text-start">
                        <h4 class="fs-6 fw-bold">${contactList[i].name}</h4>
                        <div class="inside">
                          <i
                            class="fa-solid fa-phone fs-8 py-2 pe-3 ps-2 me-1 rounded-2 bg-bul"
                          ></i>
                          <span class="text-secondary">${contactList[i].phone}</span>
                        </div>
                      </div>
                    </div>
                    <div class="inside text-start mb-2">
                      <i
                        class="fa-solid fa-envelope fs-8 py-2 pe-3 ps-2 me-1 rounded-2 violet violet-bg"
                      ></i>
                      <span class="text-secondary"
                        >${contactList[i].email}</span
                      >
                    </div>
                    <div class="inside text-start mb-2">
                      <i
                        class="fa-solid fa-location-dot fs-8 py-2 pe-3 ps-2 me-1 rounded-2 location location-bg"
                      ></i>
                      <span class="text-secondary">${contactList[i].address}</span>
                    </div>
                    <div class="two-span mb-2">
                      <span
                        class="location location-bg rounded-3 fs-7 py-1 px-2"
                        >${contactList[i].Relation}</span
                      >
                      <span class="emerg rounded-3 fs-7 py-1 px-2 emer-bg">
                        <i class="fa-solid fa-heart-pulse emerg"></i>
                        Emergency</span
                      >
                    </div>
                    <div class="foot-page  d-flex justify-content-between mt-3 border-top ">
                      <div class="left-foot d-flex mt-3">
                        <i
                          class="fa-solid fa-phone fs-7 location py-2 pe-4 ps-2 me-2 rounded-2 phone"
                        ></i>
                        <i
                          class="fa-solid fa-envelope fs-7 py-2 px-3  rounded-2 violet envelope d-flex justify-content-center"
                        ></i>
                      </div>
                      <div class="right-foot d-flex mt-3">
                        <i
                          class="fa-solid  fa-star fs-6 star me-1 px-3 d-flex justify-content-center align-items-center "  style="color: rgb(255, 212, 59);"
                        ></i>
                        <i
                          class="fa-solid emerg fa-heart-pulse pulse fs-6 me-2 px-3 d-flex justify-content-center align-items-center"
                        ></i>
                        <button class="border-0" onclick="contactEdit(${i})">
                          <i
                            class="fa-solid fa-pen fs-6 pt-2 me-1 px-3 text-secondary pen d-flex justify-content-center"
                          ></i>
                        </button>
                        <button class="border-0"   onclick="deleteContact(${i})">
                          <i
                            class="fa-solid  fa-trash fs-6 pt-2 me-1 px-3 text-secondary trash d-flex justify-content-center"
                          ></i>
                        </button>
                      </div>
                    </div>
                  </div>
    
    `;
  }
  document.getElementById("contactDiv").innerHTML = cartoon;
  totalContact.innerHTML = contactList.length;
  favCount.innerHTML = favoerCount;
  emergCount.innerHTML = emergerCount;
}
// search function
function search() {
  var Text = contactSearch.value.toLowerCase();

  var box = "";
  for (i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name.toLowerCase().includes(Text) ||
      contactList[i].phone.toLowerCase().includes(Text) ||
      contactList[i].email.includes(Text)
    ) {
      box += `
                  <div class="col-md-6 bg-white rounded-3 p-3 text-start">
                    <div class="top-item d-flex column-gap-3 mb-3">
                      <div
                        class="first favorit-bg rounded-3 position-relative d-flex align-items-center justify-content-center"
                      >
                        <span class="text-white fw-bold">${contactList[i].name.charAt(0)}${contactList[i].name.charAt(1)}</span>
                        <i
                          class="${contactList[i].Favorite ? "fix1" : " "}  fa-solid text-white fa-star position-absolute d-flex justify-content-center align-items-center"
                        ></i>
                        <i
                          class="  ${contactList[i].Emergency ? "fix2" : " "}    fa-solid text-white fa-heart-pulse d-flex justify-content-center align-items-center position-absolute"
                        ></i>
                      </div>
                      <div class="left-sit text-start">
                        <h4 class="fs-6 fw-bold">${contactList[i].name}</h4>
                        <div class="inside">
                          <i
                            class="fa-solid fa-phone fs-8 py-2 pe-3 ps-2 me-1 rounded-2 bg-bul"
                          ></i>
                          <span class="text-secondary">${contactList[i].phone}</span>
                        </div>
                      </div>
                    </div>
                    <div class="inside text-start mb-2">
                      <i
                        class="fa-solid fa-envelope fs-8 py-2 pe-3 ps-2 me-1 rounded-2 violet violet-bg"
                      ></i>
                      <span class="text-secondary"
                        >${contactList[i].email}</span
                      >
                    </div>
                    <div class="inside text-start mb-2">
                      <i
                        class="fa-solid fa-location-dot fs-8 py-2 pe-3 ps-2 me-1 rounded-2 location location-bg"
                      ></i>
                      <span class="text-secondary">${contactList[i].address}</span>
                    </div>
                    <div class="two-span mb-2">
                      <span
                        class="location location-bg rounded-3 fs-7 py-1 px-2"
                        >${contactList[i].Relation}</span
                      >
                      <span class="emerg rounded-3 fs-7 py-1 px-2 emer-bg">
                        <i class="fa-solid fa-heart-pulse emerg"></i>
                        Emergency</span
                      >
                    </div>
                    <div class="foot-page  d-flex justify-content-between mt-3 border-top ">
                      <div class="left-foot d-flex mt-3">
                        <i
                          class="fa-solid fa-phone fs-7 location py-2 pe-4 ps-2 me-2 rounded-2 phone"
                        ></i>
                        <i
                          class="fa-solid fa-envelope fs-7 py-2 px-3  rounded-2 violet envelope d-flex justify-content-center"
                        ></i>
                      </div>
                      <div class="right-foot d-flex mt-3">
                        <i
                          class="fa-solid  fa-star fs-6 star me-1 px-3 d-flex justify-content-center align-items-center "  style="color: rgb(255, 212, 59);"
                        ></i>
                        <i
                          class="fa-solid emerg fa-heart-pulse pulse fs-6 me-2 px-3 d-flex justify-content-center align-items-center"
                        ></i>
                        <i class="fa-solid fa-pen fs-6 pt-2 me-1 px-3 text-secondary pen d-flex justify-content-center"></i>
                        <button class="border-0"   onclick="deleteContact(${i})">
                          <i
                            class="fa-solid  fa-trash fs-6 pt-2 me-1 px-3 text-secondary trash d-flex justify-content-center"
                          ></i>
                        </button>
                      </div>
                    </div>
                  </div>
    `;
    }
  }
  contactDiv.innerHTML = box;
}

btnSaved = document.getElementById("Save");
btnUpdate = document.getElementById("updated");

var currentIndex = 0;
// edit function
function contactEdit(index) {
  mainDisplay();
  fullNameInput.value = contactList[index].name;
  phoneNameInput.value = contactList[index].phone;
  emailAdressInput.value = contactList[index].email;
  AddressInput.value = contactList[index].address;
  RelationInput.value = contactList[index].Relation;
  NotesInput.value = contactList[index].Notes;
  FavoriteInput.checked = contactList[index].Favorite;
  EmergencyInput.checked = contactList[index].Emergency;

  btnSaved.classList.add("d-none");
  btnUpdate.classList.remove("d-none");

  currentIndex = index;
}
// update function
function updateContact() {
  var contactInfo = {
    name: fullNameInput.value,
    phone: phoneNameInput.value,
    email: emailAdressInput.value,
    address: AddressInput.value,
    Relation: RelationInput.value,
    Notes: NotesInput.value,
    Favorite: FavoriteInput.checked,
    Emergency: EmergencyInput.checked,
  };
  contactList.splice(currentIndex, 1, contactInfo);
  mainRemove();
  Swal.fire({
    title: "Updated!",
    text: "Contact had being Updated successfully!",
    icon: "success",
  });

  contactDisplay();
  localStorage.setItem("contacts", JSON.stringify(contactList));
}

// fullname validation

fullNameInput.addEventListener("input", function () {
  if (fullNameInput.value.length < 3) {
    fullNameInput.classList.add("is-invalid");
  } else {
    fullNameInput.classList.remove("is-invalid");
    fullNameInput.classList.add("is-valid");
  }
});

function fullNamevalidition() {
  var name = fullNameInput.value.trim();
  var nameError = document.getElementById("nameError");
  var regex = /^[A-Za-z\s]{3,30}$/;

  if (name == "") {
    nameError.classList.replace("d-none", "d-block");
    nameError.innerHTML = "name is required";
    return false;
  }

  if (!regex.test(name)) {
    nameError.classList.replace("d-none", "d-block");
    nameError.innerHTML = "name is not correct";
    return false;
  }
  nameError.classList.replace("d-block", "d-none");
  return true;
}
function phonevalidition() {
  var phone = phoneNameInput.value.trim();
  var phoneError = document.getElementById("phoneError");
  var regex = /^01[0125][0-9]{8}$/;

  if (phone == "") {
    phoneError.classList.replace("d-none", "d-block");
    phoneError.innerHTML = "phone is required";
    return false;
  }

  if (!regex.test(phone)) {
    phoneError.classList.replace("d-none", "d-block");
    phoneError.innerHTML = "phone is not correct";
    return false;
  }
  phoneError.classList.replace("d-block", "d-none");
  return true;
}
function emailvalidition() {
  var email = emailAdressInput.value.trim();
  var emailError = document.getElementById("emailError");
  var regex = /^[A-z]\w{2,10}@(yahoo|gmail)\.(com|net)$/;

  if (email == "") {
    emailError.classList.replace("d-none", "d-block");
    emailError.innerHTML = "email is required";
    return false;
  }

  if (!regex.test(email)) {
    emailError.classList.replace("d-none", "d-block");
    emailError.innerHTML = "email is not correct";
    return false;
  }
  emailError.classList.replace("d-block", "d-none");
  return true;
}

function validationform() {
  var isNameValid = fullNamevalidition();
  var isPhoneValid = phonevalidition();
  var isemailValid = emailvalidition();

  return isNameValid & isPhoneValid & isemailValid;
}
