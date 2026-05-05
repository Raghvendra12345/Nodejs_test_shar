window.addEventListener("DOMContentLoaded",allposts)

async function allposts(){

    try{
              const res=await fetch("http://localhost:3500/post/retrieve")

               const posts=await res.json();

               document.getElementById("imageGeneration").innerHTML=""

               posts.forEach(post=>display(post))
    }
    catch(err){
        console.log(err.message)
    }
}

function display(post){
        const postimage=document.createElement("div")
          postimage.className="postimage"

           postimage.dataset.id = post.id;

          let commentsHTML = "";

    if(post.Comments){
        post.Comments.forEach(c => {
            commentsHTML += `<p>${c.text}</p>`;
        });
    }

    postimage.innerHTML=`
        <img src="${post.imageUrl}">
        <p>${post.description}</p>
        <div class="comment-box">
         <input type="text" class="commentInput"/>
         <button onclick="addcomment(event)">Comment</button>
        </div>
        <div class="comments">
         ${commentsHTML}
        </div>
        `;
        document.getElementById("imageGeneration").appendChild(postimage)
}

async function addPost(){

    const imageurl=document.getElementById("imageurl").value
    const postdes=document.getElementById("postDescription").value
    if(!imageurl || !postdes){
        alert("Please fill all fields")
        return;
    }

    const postData=
    {
        imageUrl:imageurl,
        description:postdes
        }

    try{
         
        const imagepost=await fetch("http://localhost:3500/post/add",{
               method:"POST",
               headers:{
                "Content-Type":"application/json"
               },
               body:JSON.stringify(postData)
        })
        const data=await imagepost.json()

        display(data)


        document.getElementById("imageurl").value="";
    document.getElementById("postDescription").value=""

    }
    catch(err){
           console.log(err.message)
    }

}

async function addcomment(event){
     const parent = event.target.parentElement;
    const input = parent.querySelector(".commentInput");
    const commentText = input.value;

    if(!commentText) return;

    // get postId (important)
    const postDiv = parent.closest(".postimage");
    const postId = postDiv.dataset.id;

    try{
        const res = await fetch("http://localhost:3500/comment/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: commentText,
                postId: postId
            })
        });

        const data = await res.json();

        const commentDiv = parent.nextElementSibling;

        const p = document.createElement("p");
        p.textContent = data.text;

        commentDiv.appendChild(p);

        input.value = "";

    }catch(err){
        console.log(err);
    }
}

window.addPost = addPost;
window.addcomment = addcomment;