var bookmarkName = document.getElementById('bookmarkName');
var websiteUrl = document.getElementById('websiteUrl');
var websiteContainer;
var linkCount = 1;


if (localStorage.getItem('website') == null) {
    websiteContainer = []
}
else {
    websiteContainer = JSON.parse(localStorage.getItem('website'));
    linkCount = websiteContainer.length + 1;

    display()
}
function addWebsite() {

    if (
        validateForm(bookmarkName) &&
        validateForm(websiteUrl)
    ) {
        var website = {
            bookmarkName: bookmarkName.value,
            websitUrl: websiteUrl.value,

        }

        websiteContainer.push(website);
        localStorage.setItem('website', JSON.stringify(websiteContainer))
        linkCount++;
        display();

        clearForm();
        closeModal();

        console.log(websiteContainer);
    }
    else {
        showModal();
    }


}

function clearForm() {
    bookmarkName.value = null;  // set value
    websiteUrl.value = null;   // set value
    bookmarkName.classList.remove('valid', 'invalid', 'is-valid', 'is-invalid');
    websiteUrl.classList.remove('valid', 'invalid', 'is-valid', 'is-invalid');

}

function display() {
    var cartona = ``;
    for (var i = 0; i < websiteContainer.length; i++) {
        cartona += `<tr>
                                <td>${i + 1}</td>
                                <td>${websiteContainer[i].bookmarkName}</td>
                                <td>
                                    <a href="${websiteContainer[i].websitUrl}">
                                        <button type="button" class="btn text-white">
                                            <i class="fa-solid fa-eye"></i>
                                            Visit
                                        </button>
                                    </a>
                                </td>
                                <td>
                                        <button type="button" class="btn btn-2 bg-danger text-white" onclick="deleteWebsite(${i})">
                                            <i class="fa-solid fa-trash-can"></i>
                                            Delet
                                        </button>
                                </td>
                            </tr>`
    }

    document.getElementById('tabelData').innerHTML = cartona;
    linkCount = websiteContainer.length + 1;

}


function deleteWebsite(deletedindex) {
    websiteContainer.splice(deletedindex, 1);
    localStorage.setItem('website', JSON.stringify(websiteContainer));

    display();
}


function validateForm(element) {
    var regex = {
        bookmarkName: /^[a-z]{3,}/i,
        websiteUrl: /^[a-zA-Z0-9]+\.co[a-zA-Z0-9]*$/,
    }

    if (regex[element.id].test(element.value)) {
        element.classList.remove('invalid');
        element.classList.add('valid');
        element.classList.remove('is-invalid');
        element.classList.add('is-valid');
        return true;
    }
    else {
        element.classList.add('invalid');
        element.classList.remove('is-valid');
        element.classList.add('is-invalid');
        return false;
    }

}

function showalert() {
    document.getElementById("validationModal").classList.remove("d-none");
}

function closealert() {
    document.getElementById("validationModal").classList.add("d-none");
}
