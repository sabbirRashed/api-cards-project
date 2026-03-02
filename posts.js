
const loadPosts = () => {
    const url = "https://jsonplaceholder.typicode.com/posts";
    fetch(url)
        .then(res => res.json())
        .then(data => displayPosts(data))
};

//----------------array of object--------------
const displayPosts = (posts) => {

    // step 1: get the container
    const postContainer = document.getElementById("post-container");
    postContainer.innerHTML = " ";
    
    posts.forEach(post => {
        // step 2: create Html element
        const li = document.createElement("li");
        li.innerText = post.title;
        console.log(li);

        // step 3: add created element
        postContainer.appendChild(li);

    })
}
