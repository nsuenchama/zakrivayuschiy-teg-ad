const dialog = document.querySelector('#save-dialog');
const saveButton = document.querySelector('#save-button');

saveButton.addEventListener('click', () => {
  dialog.showModal();
});
