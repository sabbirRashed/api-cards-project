
const loadPosts = () => {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    fetch(url)
        .then(res => res.json()
            .then(data => displayPosts(data)))
}


const displayPosts = (posts) => {

    // step 1: get the container
    const cardsContainer = document.getElementById("cards-container");
    cardsContainer.innerHTML = "";

    posts.forEach(post => {
        
        // step 2: create element
        const div = document.createElement("div");
        div.innerHTML = `
            <div class="card">
                <h2 class="card-title">${post.title}</h2>
                <p class="card-body">${post.body}</p>
            </div>
        
        `
        // step 3: append div in the container
        cardsContainer.appendChild(div);
        console.log(post)
    })
}

loadPosts();