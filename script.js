let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

function renderContacts(data = contacts) {
  let list = document.getElementById("contactList");
  list.innerHTML = "";

  data.forEach((contact, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      ${contact.name} - ${contact.phone}
      <button onclick="deleteContact(${index})">❌</button>
    `;

    list.appendChild(li);
  });
}

function addContact() {
  let name = document.getElementById("name").value.trim();
  let phone = document.getElementById("phone").value.trim();

  if (name === "" || phone === "") {
    alert("Enter name and phone");
    return;
  }

  contacts.push({ name, phone });
  localStorage.setItem("contacts", JSON.stringify(contacts));

  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";

  renderContacts();
}

function deleteContact(index) {
  contacts.splice(index, 1);
  localStorage.setItem("contacts", JSON.stringify(contacts));
  renderContacts();
}

function searchContact() {
  let search = document.getElementById("search").value.toLowerCase();

  let filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search) ||
    c.phone.includes(search)
  );

  renderContacts(filtered);
}

// Load contacts on start
renderContacts();