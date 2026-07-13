const API = "http://localhost:5000/api";

const token = localStorage.getItem("token");

async function loadUsers(){

    const res = await fetch(API + "/users",{

        headers:{
            Authorization:"Bearer "+token
        }

    });

    const users = await res.json();
    const currentUserId = JSON.parse(localStorage.getItem("user"))._id;

    const container = document.getElementById("usersContainer");

    container.innerHTML="";

    users.forEach(user=>{
        if (user._id === currentUserId) return;

        const card=document.createElement("div");

        card.className="user-card";

        card.innerHTML=`

        <div class="user-info">

            <img src="https://ui-avatars.com/api/?name=${user.name}&background=6C63FF&color=fff">

            <div>

                <h3>${user.name}</h3>

                <p>${user.email}</p>

            </div>

        </div>

        <button id="btn-${user._id}" onclick="followUser('${user._id}')">
            Follow
        </button>

        `;

        container.appendChild(card);

    });

}

async function followUser(id){

    const res = await fetch(API + "/users/follow/" + id, {
        method: "PUT",
        headers: {
            Authorization: "Bearer " + token
        }
    });

    const data = await res.json();

    const btn = document.getElementById("btn-" + id);

    if(data.message === "User followed"){
        btn.innerText = "Unfollow";
    }else{
        btn.innerText = "Follow";
    }

}


loadUsers();