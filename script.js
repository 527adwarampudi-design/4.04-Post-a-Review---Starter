
// 4.04 Post a Review
// Juniper & Grain

// Supabase Project URL and Publishable Key
const SUPABASE_URL = "https://toieevlnnwwcbwxpsiow.supabase.co";
const SUPABASE_KEY = "sb_publishable_6YRtCoUspgXMBNs0A0x97A_VGNGri4R";


// ----- Show the reviews -----

async function loadReviews() {
  const list = document.getElementById("review-list");

  const response = await fetch(
    SUPABASE_URL + "/rest/v1/reviews?select=*",
    {
      headers: {
        apikey: SUPABASE_KEY
      }
    }
  );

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
    title.textContent =
      review.menu_item + ": " + review.rating + " out of 5";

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
      reply.textContent =
        "Juniper & Grain: " + review.owner_reply;

      body.appendChild(reply);
    }

    card.appendChild(body);
    list.appendChild(card);
  }
}

loadReviews();


// ----- Post a review -----

const form = document.getElementById("review-form");
const button = document.getElementById("review-button");
const message = document.getElementById("review-message");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Step 5: Lock the button so the review only posts once.
  button.disabled = true;
  message.textContent = "Sending...";

  try {

    // Step 2: Put the form values in an object.
    const newReview = {
      name: document.getElementById("review-name").value,
      menu_item: document.getElementById("review-item").value,
      rating: Number(document.getElementById("review-rating").value),
      comment: document.getElementById("review-comment").value
    };

    console.log(newReview);

    // Send the review to Supabase.
    const response = await fetch(
      SUPABASE_URL + "/rest/v1/reviews",
      {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newReview)
      }
    );

    console.log("Status " + response.status);

    if (response.ok) {
      message.textContent =
        "Thanks! Your review will show after the owner approves it.";

      form.reset();

    } else {
      const error = await response.json();
      console.log(error);

      message.textContent =
        "Sorry, your review did not post. Try again.";
    }

  } catch (error) {
    console.log(error);

    message.textContent =
      "Something went wrong. Please try again.";

  } finally {

    // Step 5: Unlock the button.
    button.disabled = false;

  }

});
