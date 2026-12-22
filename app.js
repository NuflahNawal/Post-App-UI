// function changeMode(e) {
//     var myBody = document.body
//     if (!myBody.classList.contains("light-mode")) {
//         myBody.classList.add("light-mode")
//         console.log("light mode on");
//     } else {
//         myBody.classList.remove("light-mode")
//         console.log("Dark mode on");
//     }
// }

// SIGN UP PAGE
function getDetails() {
  var name = document.getElementById("signUp-name").value;
  var email = document.getElementById("signUp-email").value;
  var password = document.getElementById("signUp-password").value;

  console.log(name, email, password);

  var myCard = document.getElementById("myCard");
  var form = document.getElementById("form");

  form.style.display = "none";

  myCard.innerHTML = `
<div class="id-card">
    <div class="id-header">
        <div class="badge">PRO MEMBER</div>
        <div class="avatar-icon">✨</div>
    </div>
    
    <div class="id-body">
        <h2 class="user-title">${name}</h2>
        
        <div class="info-box">
            <div class="info-row">
                <span class="label">Email:</span>
                <span class="value">${email}</span>
            </div>
            <div class="info-row">
                <span class="label">Password:</span>
                <span class="value">${password}</span>
            </div>
        </div>
    </div>

    <div class="id-footer">
        <span>Status: Active</span>
        <span>Secure ID</span>
    </div>
</div>`;
}

// LOGIN PAGE
function logIn() {
  var logInEmail = document.getElementById("logIn-email").value;
  var logInPassword = document.getElementById("logIn-password").value;

  console.log(logInEmail, logInPassword);

  var myCard = document.getElementById("myCard");
  var form = document.getElementById("form");

  form.style.display = "none";
  myCard.style.display = "block";

  myCard.innerHTML = `
<div class="id-card">
    <div class="id-header">
        <div class="badge">PRO MEMBER</div>
        <div class="avatar-icon">✨</div>
    </div>
    
    <div class="id-body">        
        <div class="info-box">
            <div class="info-row">
                <span class="label">Email:</span>
                <span class="value">${logInEmail}</span>
            </div>
            <div class="info-row">
                <span class="label">Password:</span>
                <span class="value">${logInPassword}</span>
            </div>
        </div>
    </div>

    <div class="id-footer">
        <span>Status: Active</span>
        <span>Secure ID</span>
    </div>
</div>`;
}

// POST PAGE
var cardBg = "";
var textTheme = "light";

function getEditingIndex() {
  var raw = localStorage.getItem("editingPostIndex");
  if (raw === null || raw === "") return null;
  var idx = Number(raw);
  return Number.isInteger(idx) && idx >= 0 ? idx : null;
}

function randerPost() {
  var postsContainer = document.getElementById("postContainer");
  if (!postsContainer) return;

  var savedPosts = JSON.parse(localStorage.getItem("allPosts")) || [];
  postsContainer.innerHTML = "";

  for (var i = savedPosts.length - 1; i >= 0; i--) {
    var item = savedPosts[i];
    if (!item || !item.title || !item.desc) continue;

    var bgStyle = item.img
      ? `style="background-image: url('${item.img}');"`
      : "";

    var themeClass =
      item.textTheme === "dark" ? "post-text-dark" : "post-text-light";
    var toggleLabel = item.textTheme === "dark" ? "Light Text" : "Dark Text";

    postsContainer.innerHTML += `
      <div class="mb-3">
        <div class="card">
          <div class="card-header headingColor">@blog</div>
          <div class="card-body color ${themeClass}" ${bgStyle}>
            <div class="post-overlay">
              <div class="title">
                <b>${item.title}</b>
              </div>
              <figure>
                <blockquote class="blockquote">
                  <p>${item.desc}</p>
                </blockquote>
                <figcaption class="blockquote-footer">
                  ${item.date}
                </figcaption>
              </figure>

              <div class="d-flex flex-wrap gap-2 justify-content-end mt-2">
                <button class="btn btn-sm btn-outline-secondary bgColor" onclick="toggleTextTheme(${i})">${toggleLabel}</button>
                <button class="btn bgColor text-light px-4" onclick="editPost(${i})">Edit</button>
                <button class="btn bg-danger text-white" onclick="deletePost(${i})">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }
}

function toggleTextTheme(index) {
  var savedPosts = JSON.parse(localStorage.getItem("allPosts")) || [];
  if (!savedPosts[index]) return;

  savedPosts[index].textTheme =
    savedPosts[index].textTheme === "dark" ? "light" : "dark";
  localStorage.setItem("allPosts", JSON.stringify(savedPosts));
  randerPost();
}

function deletePost(index) {
  var savedPosts = JSON.parse(localStorage.getItem("allPosts")) || [];
  savedPosts.splice(index, 1);
  localStorage.setItem("allPosts", JSON.stringify(savedPosts));

  var editingIdx = getEditingIndex();
  if (editingIdx === index) {
    localStorage.removeItem("editingPostIndex");
  } else if (editingIdx !== null && editingIdx > index) {
    localStorage.setItem("editingPostIndex", String(editingIdx - 1));
  }

  randerPost();
}

function editPost(index) {
  var savedPosts = JSON.parse(localStorage.getItem("allPosts")) || [];
  if (!savedPosts[index]) return;

  localStorage.setItem("editingPostIndex", String(index));
  window.location.href = "post.html";
}

function loadEditFormIfNeeded() {
  var titleEl = document.getElementById("title");
  var descEl = document.getElementById("desc");
  if (!titleEl || !descEl) return;

  var editIndex = getEditingIndex();
  if (editIndex === null) return;

  var savedPosts = JSON.parse(localStorage.getItem("allPosts")) || [];
  var postToEdit = savedPosts[editIndex];
  if (!postToEdit) {
    localStorage.removeItem("editingPostIndex");
    return;
  }

  titleEl.value = postToEdit.title;
  descEl.value = postToEdit.desc;
  cardBg = postToEdit.img || "";
  textTheme = postToEdit.textTheme || "light";

  var btn = document.querySelector(".postBtn");
  if (btn) btn.textContent = "Update Post";

  if (cardBg) {
    var imgs = document.getElementsByClassName("postImg");
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].classList.remove("selected");
      if (imgs[i].getAttribute("src") === cardBg) {
        imgs[i].classList.add("selected");
      }
    }
  }
}

function post() {
  var date = new Date();
  var titleEl = document.getElementById("title");
  var descEl = document.getElementById("desc");
  if (!titleEl || !descEl) return;

  var titleVal = titleEl.value.trim();
  var descVal = descEl.value.trim();

  if (!titleVal || !descVal) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Title and Description can't be empty!",
    });
    return;
  }

  var posts = JSON.parse(localStorage.getItem("allPosts")) || [];
  var editIndex = getEditingIndex();

  var postData = {
    title: titleVal,
    desc: descVal,
    img: cardBg,
    textTheme: textTheme,
    date:
      editIndex !== null && posts[editIndex]
        ? posts[editIndex].date
        : date.toLocaleDateString(),
  };

  if (editIndex !== null && posts[editIndex]) {
    posts[editIndex] = postData;
    localStorage.removeItem("editingPostIndex");
  } else {
    posts.push(postData);
  }

  localStorage.setItem("allPosts", JSON.stringify(posts));
  window.location.href = "index.html";
}

window.onload = function () {
  loadEditFormIfNeeded();
  randerPost();
};

function selectImg(e, src) {
  cardBg = src;
  var postImgs = document.getElementsByClassName("postImg");
  for (var i = 0; i < postImgs.length; i++) {
    postImgs[i].classList.remove("selected");
  }
  var target = (e && e.target) || (window.event && window.event.target);
  if (target) {
    target.classList.add("selected");
  }
}

//   if (title.value.trim() && desc.value.trim()) {
//     var posts = JSON.parse(localStorage.getItem("allPosts")) || [];

//     var newPost = {
//       title: title.value.trim(),
//       desc: desc.value.trim(),
//       img: cardBg,
//       date: date.toLocaleDateString(),
//     };

//     posts.push(newPost);
//     localStorage.setItem("allPosts", JSON.stringify(posts));

//     window.location.href = "index.html";
//   } else {
//     Swal.fire({
//       icon: "error",
//       title: "Oops...",
//       text: "Title and Discription can't be empty!",
//     });
//   }
// }

// window.onload = function () {
//   randerPost();
// };

// function selectImg(e, src) {
//   cardBg = src;
//   var postImg = document.getElementsByClassName("postImg");
//   for (var i = 0; i < postImg.length; i++) {
//     postImg[i].classList.remove("selected");
//   }
//   if (e && e.target) {
//     e.target.classList.add("selected");
//   }

