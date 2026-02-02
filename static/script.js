document.addEventListener("DOMContentLoaded", () => {
    loadGallery();
});

function loadGallery() {
    const categories = [
        { title: "Cute Cats", type: "cat" },
        { title: "Beautiful Flowers", type: "flower" },
        { title: "Sweet Desserts", type: "sweets" },
        { title: "Romantic Hearts", type: "hearts" }
    ];

    const gallery = document.getElementById('gallery');
    gallery.innerHTML = "";

    categories.forEach(item => {
        const card = document.createElement('div');
        card.className =
            "bg-slate-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300";

        card.innerHTML = `
            <img id="img-${item.type}" src="https://i.imgur.com/llF5iyg.gif"
                class="w-full h-40 object-cover">

            <div class="p-3 text-center">
                <h2 class="text-sm font-semibold">${item.title}</h2>

                <button onclick="loadImage('${item.type}')"
                    class="mt-2 bg-pink-600 hover:bg-pink-700 px-3 py-1 rounded text-xs transition">
                    Load Anime
                </button>
            </div>
        `;

        gallery.appendChild(card);
    });
}

function loadImage(type) {
    const img = document.getElementById(`img-${type}`);
    img.classList.add("animate-pulse");

    fetch(`/api/anime?type=${type}`)
    .then(res => res.json())
    .then(data => {
        img.src = data.image;
        img.classList.remove("animate-pulse");
    })
    .catch(() => {
        img.classList.remove("animate-pulse");
        alert("Failed to load image");
    });
}
