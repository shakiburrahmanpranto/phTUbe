//console.log("hfjk");
//time section
function getTimeString(time) {
  //let hour and rest seconds
  const hour = parseInt(time / 3600);
  let remainingSeconds = time % 3600;
  const mins = parseInt(remainingSeconds / 60);
  remainingSeconds = remainingSeconds % 60;
  return `${hour} hour ${mins} minute ${remainingSeconds} seconds ago`;
}
console.log(getTimeString(7484));
//time section

const removeActiveClass = () => {
  const buttons = document.getElementsByClassName("category-btn");
  console.log(buttons);
  for (let btn of buttons) {
    btn.classList.remove("active");
  }
};

// 1 fetch , load and show categories on html
// create loadCategories

const loadCategories = () => {
  console.log("load categories created");
  //fetching data
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((res) => res.json())
    .then((data) => displayCategories(data.categories))
    .catch((error) => console.log(error));
};
const loadVideos = (searchText = "") => {
  console.log("load categories created");
  //fetching data
  fetch(
    `https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`
  )
    .then((res) => res.json())
    .then((data) => displayVideos(data.videos))
    //.then((data) => displayVideos(data.data))
    .catch((error) => console.log(error));
};

const loadCategoryVideos = (id) => {
  // alert(id);
  //fetching data
  fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
    .then((res) => res.json())
    .then((data) => {
      //sobaike active class remove korao
      removeActiveClass();

      // id er class active korao
      const activeBtn = document.getElementById(id);
      // console.log(activeBtn);
      activeBtn.classList.add("active");
      displayVideos(data.category);
    })
    //.then((data) => displayVideos(data.data))
    .catch((error) => console.log(error));
};

const videoDetails = async (video_id) => {
  const url = `https://openapi.programming-hero.com/api/phero-tube/video/${video_id}`;
  console.log(video_id);
  const res = await fetch(url);
  const data = await res.json();
  //console.log(data);
  displayDetails(data.video);
};

const displayDetails = (video) => {
  console.log(video);
  const detailContainer = document.getElementById("modal_content");
  detailContainer.innerHTML = `
  <img src =${video.thumbnail} />
  <p>${video.description}</p>
  `;

  //way one
  // document.getElementById("showModalData").click();

  // way two
  document.getElementById("customModal").showModal();
};

//const cardDemo = {
//  category_id: "1003",
//  video_id: "aaai",
//  thumbnail: "https://i.ibb.co/kc8CCFs/30-rock.png",
//  title: "30 Rock",
//  authors: [
//    {
//      profile_picture: "https://i.ibb.co/YZN9rQZ/tina.jpg",
//      profile_name: "Tina Fey",
//      verified: false,
//    },
//  ],
//  others: {
//    views: "4.5K",
//    posted_date: "14800",
//  },
//  description:
//    "'30 Rock,' led by Tina Fey, is a comedy series that has garnered 4.5K views. The show is a witty and humorous take on the behind-the-scenes antics of a fictional live comedy show. With its sharp writing and unforgettable characters, '30 Rock' is perfect for fans of smart, satirical humor and engaging storylines.",
//};
//create video cat

const displayVideos = (videos) => {
  //console.log(videos);
  const videoContainer = document.getElementById("videos");
  videoContainer.innerHTML = "";

  if (videos.length === 0) {
    videoContainer.classList.remove("grid");
    videoContainer.innerHTML = `
    <div class="min-h-[300px] flex flex-col gap-5 justify-center items-center ">
      <img src ="design/Icon.png" />
      <h2 class="flex text-3xl text-center font-bold">
      No content are here in this category
      </h2>
    </div>
     
    `;
    return;
  } else {
    videoContainer.classList.add("grid");
  }

  videos.forEach((video) => {
    console.log(video);
    // card section
    const card = document.createElement("div");
    card.classList = "card card-compact bg-base-100 shadow-xl";
    card.innerHTML = `<figure class="h-[200px]">
    <img
      src=${video.thumbnail}
      class="h-full w-full object-cover relative"
      alt="Shoes" />
 ${
   video.others.posted_date?.length == 0
     ? ""
     : ` <span class="absolute right-2 top-42 text-white
      bg-black rounded p-1"> ${getTimeString(video.others.posted_date)}</span>`
 }

 
  </figure>
  <div class="px-0 py-2">  
  <div>
  <img class="w-10 h-10 rounded-full object-cover" src=${
    video.authors[0].profile_picture
  }/>
  </div>
  <div>
  <h2 class="font-bold">${video.title}</h2>
  <div class="flex items-center gap-2">
    <p class="text-black">${video.authors[0].profile_name}</p>
${
  video.authors[0].verified === true
    ? `    <img class="w-5" src ="https://img.icons8.com/?size=48&id=98A4yZTt9abw&format=png" />`
    : ""
}
  </div>
  
  <p>
  <button onclick="videoDetails('${
    video.video_id
  }')" class="btn btn-sm btn-error">Details</button>
  </p>
  </div>
  </div>

`;
    videoContainer.append(card);
  });
};

// create displayCategories

const displayCategories = (categories) => {
  const container = document.getElementById("categories");
  categories.forEach((item) => {
    console.log(item);
    // create button
    const buttonContainer = document.createElement("div");
    //button.classList = "btn";
    // button.innerText = item.category;
    // button.onclick = alert("hello");
    buttonContainer.innerHTML = `
     <button id="${item.category_id}" onclick ="loadCategoryVideos(${item.category_id})" 
     class="btn category-btn">
     ${item.category}
     </button>
   `;
    container.append(buttonContainer);
  });
  // console.log(data);
};

document.getElementById("search_input").addEventListener("keyup", (e) => {
  loadVideos(e.target.value);
});

loadCategories();
loadVideos();
