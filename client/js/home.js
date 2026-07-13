const API = "http://localhost:5000/api";

const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

// =======================
// Load Posts
// =======================

async function loadPosts() {

    try {

        const response = await fetch(`${API}/posts`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const posts = await response.json();

        const postContainer = document.getElementById("posts");

        postContainer.innerHTML = "";

        posts.forEach(post => {

            postContainer.innerHTML += `

            <div class="post">

                <div class="post-header">

                    <img src="images/dark.png">

                    <div>

                        <h3>${post.user.name}</h3>

                        <small>${new Date(post.createdAt).toLocaleString()}</small>

                    </div>

                </div>

                <p>${post.caption}</p>

                <div class="post-actions">

                    <button onclick="likePost('${post._id}')">
                        ❤️ ${post.likes.length}
                    </button>

                    <button onclick="commentPost('${post._id}')">
                        💬 ${post.comments.length}
                    </button>

                    <button onclick="deletePost('${post._id}')">
                        🗑 Delete
                    </button>

                </div>

            </div>

            `;

        });

    }

    catch(err){

        console.log(err);

    }

}

loadPosts();


// =======================
// Create Post
// =======================

document.getElementById("postBtn").addEventListener("click", createPost);

async function createPost(){

    const caption = document.getElementById("caption").value;

    if(caption.trim()===""){

        alert("Write something first!");

        return;

    }

    try{

        const response = await fetch(`${API}/posts`,{

            method:"POST",

            headers:{

                "Content-Type":"application/json",

                Authorization:`Bearer ${token}`

            },

            body:JSON.stringify({

                caption

            })

        });

        const data = await response.json();

        if(response.ok){

            document.getElementById("caption").value="";

            loadPosts();

        }

        else{

            alert(data.message);

        }

    }

    catch(error){

        console.log(error);

    }

}


// =======================
// Like Post
// =======================

async function likePost(id){

    await fetch(`${API}/posts/like/${id}`,{

        method:"PUT",

        headers:{

            Authorization:`Bearer ${token}`

        }

    });

    loadPosts();

}


// =======================
// Comment
// =======================

async function commentPost(id){

    const text = prompt("Enter Comment");

    if(!text) return;

    await fetch(`${API}/posts/comment/${id}`,{

        method:"POST",

        headers:{

            "Content-Type":"application/json",

            Authorization:`Bearer ${token}`

        },

        body:JSON.stringify({

            text

        })

    });

    loadPosts();

}


// =======================
// Delete
// =======================
async function deletePost(id) {

    const ok = confirm("Delete this post?");
    if (!ok) return;

    const res = await fetch(`${API}/posts/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await res.json();

    console.log("Status:", res.status);
    console.log(data);

    if (!res.ok) {
        alert(data.message);
        return;
    }

    alert(data.message);
    loadPosts();
}


// =======================
// Logout
// =======================

document.getElementById("logout").addEventListener("click",()=>{

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    window.location.href="login.html";

});