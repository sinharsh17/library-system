async function loadUsers() {
  const res = await fetch("http://localhost:5000/api/users");
  const users = await res.json();
  const list = document.getElementById("userList");
  list.innerHTML = users.map(u => `<li>${u.firstname} ${u.lastname} (${u.username})</li>`).join("");
}

async function loadBooks() {
  const res = await fetch("http://localhost:5000/api/books");
  const books = await res.json();
  const list = document.getElementById("bookList");
  list.innerHTML = books.map(b => `<li>${b.bookname} by ${b.author}</li>`).join("");
}
