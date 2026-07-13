const API = "http://localhost:5000/api";

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));

// If not logged in
if (!token || !user) {
    window.location.href = "login.html";
}

// ===============================
// Display User Information
// ===============================

document.getElementById("name").textContent = user.name;

document.getElementById("aboutText").textContent =
    "Welcome to my ConnectSphere profile! 🚀";


// ===============================
// Load My Posts
// ===============================

async function loadMyPosts() {

    try {

        const response = await fetch(`${API}/posts`, {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        const posts = await response.json();

        // Filter only my posts
        const myPosts = posts.filter(post => post.user._id === user._id);

        document.getElementById("postsCount").textContent = myPosts.length;

        const postContainer = document.getElementById("posts");

        postContainer.innerHTML = "";

        if (myPosts.length === 0) {

            postContainer.innerHTML = `
                <div class="post">
                    <h3>No Posts Yet</h3>
                    <p>Create your first post from the Home page.</p>
                </div>
            `;

            return;
        }

        myPosts.forEach(post => {

            postContainer.innerHTML += `

            <div class="post">

                <h3>${post.caption}</h3>

                <p>

                    📅 ${new Date(post.createdAt).toLocaleDateString()}

                </p>

                <div class="post-footer">

                    <span>❤️ ${post.likes.length}</span>

                    <span>💬 ${post.comments.length}</span>

                </div>

            </div>

            `;

        });

    }

    catch (error) {

        console.log(error);

    }

}

loadMyPosts();


// ===============================
// Logout
// ===============================

document.getElementById("logout").addEventListener("click", () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    window.location.href = "login.html";

});