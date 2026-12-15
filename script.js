// 4.04 Post a Review
// Juniper & Grain reviews: show them (4.03) and post new ones (today).

// Step 1: paste your Project URL and publishable key from Supabase (Connect button).
const SUPABASE_URL = "PASTE-YOUR-PROJECT-URL-HERE";
const SUPABASE_KEY = "PASTE-YOUR-PUBLISHABLE-KEY-HERE";


// ----- Show the reviews (finished in 4.03) -----

async function loadReviews() {
  const list = document.getElementById("review-list");

  const response = await fetch(SUPABASE_URL + "/rest/v1/reviews?select=*", {
    headers: {
      apikey: SUPABASE_KEY
    }
  });

  if (!response.ok) {
    list.textContent = "Could not load reviews. Check your URL and key.";
    console.log("Error " + response.status);
    return;
  }

  const reviews = await response.json();
  console.log(reviews);

  list.textContent = "";

  if (reviews.length === 0) {
    list.textContent = "No reviews yet.";
    return;
  }

  for (let i = 0; i < reviews.length; i++) {
    const review = reviews[i];

    const card = document.createElement("div");
    card.className = "card mb-3";

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h3");
    title.className = "h5";
    title.textContent = review.menu_item + ": " + review.rating + " out of 5";

    const comment = document.createElement("p");
    comment.textContent = review.comment;

    const name = document.createElement("p");
    name.className = "text-muted mb-0";
    name.textContent = "- " + review.name;

    body.appendChild(title);
    body.appendChild(comment);
    body.appendChild(name);

    // Only show the owner's reply if there is one.
    if (review.owner_reply) {
      const reply = document.createElement("p");
      reply.className = "owner-reply";
      reply.textContent = "Juniper & Grain: " +
        review.owner_reply;
      body.appendChild(reply);
    }

    card.appendChild(body);
    list.appendChild(card);
  }
}

loadReviews();


// ----- Post a review (today) -----

const form = document.getElementById("review-form");
const button = document.getElementById("review-button");
const message = document.getElementById("review-message");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Step 5: lock the button so the review only posts once.


  // Step 2: put the form values in an object and send it to Supabase.


  // Step 5: unlock the button.


});
