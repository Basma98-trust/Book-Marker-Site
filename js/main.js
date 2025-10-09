var siteNameInput = document.getElementById("siteName");
var siteURLInput = document.getElementById("siteURL");

var sitesList = [];

// check if array have data
if (localStorage.getItem("sitesList")) {
  sitesList = JSON.parse(localStorage.getItem("sitesList"));
  displaySite(sitesList);
}

function addSite() {
  if (
    isSiteInputsValid(siteRegex.siteNameRegex, siteNameInput) &&
    isSiteInputsValid(siteRegex.siteURLRegex, siteURLInput)
  ) {
    // Create Site
    var siteData = {
      name: siteNameInput.value,
      url: siteURLInput.value,
    };

    // push site in siteslist array
    sitesList.push(siteData);

    //   then store it in local storage
    localStorage.setItem("sitesList", JSON.stringify(sitesList));

    // loop over all sites and display them
    displaySite(sitesList);

    // reset all inputs after adding site
    resetAllInputs();
  }
}

function displaySite(targetArray) {
  var cartona = "";

  for (var i = 0; i < targetArray.length; i++) {
    cartona += `
        
         <tr>
                <td class="p-2">${i + 1}</td>
                <td class="p-2">${targetArray[i].name}</td>
                <td class="p-2">
                  <button class="my-btn-success btn btn-success">
                    <a class="text-decoration-none text-white" href="${
                      targetArray[i].url
                    }" target="_blank"><i class="fa-solid fa-eye"></i> Visit</a>
                  </button>
                </td>
                <td class="p-2">
                  <button class="my-btn-danger btn btn-danger" onclick= "deleteSite(${i})">
                    <i class="fa-solid fa-trash-can"></i> Delete
                  </button>
                </td>
              </tr>
        
        `;
  }

  document.getElementById("rowData").innerHTML = cartona;
}

function resetAllInputs() {
  siteNameInput.value = "";
  siteURLInput.value = "";

  siteNameInput.classList.remove("is-valid", "is-invalid");
  siteURLInput.classList.remove("is-valid", "is-invalid");
}

function deleteSite(index) {
  sitesList.splice(index, 1);

  //   then store it in local storage
  localStorage.setItem("sitesList", JSON.stringify(sitesList));

  // loop over all products and display them
  displaySite(sitesList);
}

var siteRegex = {
  siteNameRegex: /^[A-Za-z]{3,}$/,
  siteURLRegex: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_+.~#?&//=]*)$/,
};

function isSiteInputsValid(regex, siteInputElement) {
  if (regex.test(siteInputElement.value)) {
    siteInputElement.classList.add("is-valid");
    siteInputElement.classList.remove("is-invalid");

     siteInputElement.nextElementSibling.classList.replace("d-block", "d-none");

   
    return true;
  } else {
    siteInputElement.classList.add("is-invalid");
    siteInputElement.classList.remove("is-valid");
    siteInputElement.nextElementSibling.classList.replace("d-none", "d-block");
    return false;
  }
}
