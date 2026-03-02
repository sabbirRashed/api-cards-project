
const loadData = () => {

    fetch('https://jsonplaceholder.typicode.com/todos/1')
    // promiss of response
        .then((response) => response.json()
        // promiss of json data
            .then((data) => console.log(data))

        )
}

// --------------------------------------------
const loadPosts = () => {
    const url = "https://jsonplaceholder.typicode.com/posts";
    fetch(url)
        .then((res) => res.json()
            .then((json) => {
                displayPost(json)
            })
        )
}


const displayPost = (posts)=> {
    posts.forEach(post => console.log(post))
}

