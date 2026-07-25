// dropdown.js

if (!window.dropdownLoaded) {
    window.dropdownLoaded = true; // Prevent multiple loads//script only execute one time

    const accountDropdownToggle = document.getElementById('accountDropdownToggle');
    const accountDropdown = document.getElementById('accountDropdown');
    const categoriesDropdownToggle = document.getElementById('categoriesDropdownToggle');
    const categoriesDropdown = document.getElementById('categoriesDropdown');

    if (accountDropdownToggle && accountDropdown) {
        accountDropdownToggle.addEventListener('click', function (event) {
            event.stopPropagation();
            accountDropdown.classList.toggle('show');
            if (categoriesDropdown) categoriesDropdown.classList.remove('show');
        });
    }

    if (categoriesDropdownToggle && categoriesDropdown) {
        categoriesDropdownToggle.addEventListener('click', function (event) {
            event.stopPropagation();
            categoriesDropdown.classList.toggle('show');
            if (accountDropdown) accountDropdown.classList.remove('show');
        });
    }

    document.addEventListener('click', function (event) {
        if (accountDropdown && !accountDropdown.contains(event.target) && !accountDropdownToggle.contains(event.target)) {
            accountDropdown.classList.remove('show');
        }
        if (categoriesDropdown && !categoriesDropdown.contains(event.target) && !categoriesDropdownToggle.contains(event.target)) {
            categoriesDropdown.classList.remove('show');
        }
    });
}
