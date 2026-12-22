async function get_data() {
    const container = document.getElementById("posts")
    container.innerHTML = ""

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?userId=1&_limit=10")
        if (!response.ok) {
            throw new Error("HTTP error " + response.status)
        }
        const data = await response.json()

        data.forEach((element) => {
            const card = document.createElement("div")
            card.className = "post-card"

            const title = document.createElement("h2")
            title.textContent = element.title

            const text = document.createElement("p")
            text.textContent = element.body

            card.appendChild(title)
            card.appendChild(text)
            container.appendChild(card)
        })
    } catch (error) {
        console.log("Error while fetching data", error)
        container.innerHTML = '<p class="message">Could not load data. Please try again.</p>'
    }
}

document.getElementById("btn-display").addEventListener("click", function () {
    get_data()
})