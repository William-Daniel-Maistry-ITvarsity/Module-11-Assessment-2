// Back to top 
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 300)
});

backToTop.addEventListener("click", (e) => {
  e.preventDefault();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  })
})


// Reviews and Countries
const rootPath = "data/reviews.json";


async function fetchData() {
  try {
    const response = await fetch(rootPath);

    if (!response.ok) {
      throw new Error(`Status: ${response.status}`)
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Failed to fetch data:", err);

    throw err;
  }
}


async function displayReviews() {
  try {
    const data =  await fetchData();
    let output = "";

    for (let i = 0; i < data.length; i++) {
      const review = data[i];
      output += `
        <div class="col-12 col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <div class="card-img-container">
              <img class="card-img-top img-fluid" src="images/food/${review.food_img.url}" alt="${review.food_img.description}">
            </div>
            <div class="card-body">
              <h2 class="card-title text-center mb-5">${review.restaurant_name}</h2>
              <h3 class="card-title">${review.food_name}</h3>
              <div class="d-flex justify-content-between align-items-center">
                <p class="rating">${review.rating + " " + "★".repeat(Math.floor(review.rating)) + "☆".repeat(Math.ceil(5 - review.rating))}</p>
                <p class="location">${review.city + ", " + review.country}</p>
              </div>
              <p class="card-text">${review.review_text}</p>
              <div class="d-flex justify-content-between align-items-center">
                <div class="btn-group">
                  <button type="button" class="btn btn-lg btn-link" title="Like"><i class="far fa-heart"></i></button>
                  <button type="button" class="btn btn-lg btn-link" title="Comment"><i class="far fa-comment"></i></button>
                  <button type="button" class="btn btn-lg btn-link" title="Re-Post"><i class="fas fa-retweet"></i></button>
                </div>
                <small class="text-muted">${review.review_date}</small>
              </div>
            </div>
          </div>
        </div>
        `;
    }
    
    document.getElementById("reviews").innerHTML = output;
  } catch (err) {
    console.error(err);
  }
}


async function displayCountries() {
  try {
    const data = await fetchData();
    let output = "";

    for (let i = 0; i < data.length; i++) {
      const review = data[i];

      output += `
        <div class="col-12 col-md-4 col-lg-3">
          <div class="position-relative ratio ratio-1x1 overflow-hidden">
            <img src="images/countries/${review.country_img.url}" alt="${review.country_img.description}"
                class="img-fluid object-fit-cover w-100 h-100 country-img">
            <div class="position-absolute bottom-0 start-0 w-100 bg-dark bg-opacity-75
            d-flex align-items-center justify-content-center
            text-white text-center py-2 country-transparent-bg mt-auto w-100">
              ${review.country}
            </div>
          </div>
        </div>
      `;
    }

    document.getElementById("countries").innerHTML = output;
  } catch (err) {
    console.error(err);
  }
}




window.addEventListener("load", () => {
  displayReviews();
  displayCountries()
});




// Contact form handler
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  alert("Thanks for getting in touch!")

  contactForm.reset();
});
