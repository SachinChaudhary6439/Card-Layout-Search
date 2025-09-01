const users = [
  {
    name: "sachin chaudhary",
    pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=60",
    bio: "Frontend developer from Bijnor, passionate about coding."
  },
  {
    name: "kiran negi",
    pic: "https://images.unsplash.com/photo-1602233158242-3ba0ac4d2167?w=600&auto=format&fit=crop&q=60",
    bio: "Wildlife photographer from Kotdwar, loves capturing nature and animal life."
  },
  {
    name: "raghav singh",
    pic: "https://plus.unsplash.com/premium_photo-1669879825881-6d4e4bde67d5?w=600&auto=format&fit&q=60",
    bio: "Entrepreneur interested in real estate and farming, always looking for smart investments."
  },
  {
    name: "anjali verma",
    pic: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&auto=format&fit=crop&q=60",
    bio: "Digital marketer and content strategist, passionate about social media growth."
  },
  {
    name: "vikram patel",
    pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=60",
    bio: "Full-stack developer and open-source contributor, loves building web apps."
  },
  {
    name: "meera joshi",
    pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=60",
    bio: "Photographer and travel blogger, exploring the world one city at a time."
  },
  {
    name: "aditya kumar",
    pic: "https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?w=600&auto=format&fit=crop&q=60",
    bio: "UI/UX designer focused on creating intuitive and beautiful interfaces."
  }
];

function showUsers(arr) {
  const container = document.querySelector(".cards");
  container.innerHTML = "";

  arr.forEach(user => {
    // card
    const card = document.createElement("div");
    card.classList.add("card");

    // image
    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");
    card.appendChild(img);

    // blurred layer
    const blurredLayer = document.createElement("div");
    blurredLayer.classList.add("blurred-layer");
    blurredLayer.style.backgroundImage = `url(${user.pic})`;
    card.appendChild(blurredLayer);

    // content
    const content = document.createElement("div");
    content.classList.add("content");

    const h3 = document.createElement("h3");
    h3.textContent = user.name;
    content.appendChild(h3);

    const p = document.createElement("p");
    p.textContent = user.bio;
    content.appendChild(p);

    card.appendChild(content);

    container.appendChild(card);
  });
}

// initial render
showUsers(users);

// search filter
const inp = document.querySelector(".inp");
inp.addEventListener("input", function () {
  const newUsers = users.filter(user =>
    user.name.toLowerCase().startsWith(inp.value.toLowerCase())
  );
  showUsers(newUsers);
});
