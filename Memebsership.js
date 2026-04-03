const country = document.getElementById("country");
const planType = document.getElementById("planType");

country.addEventListener("change", updatePrice);
planType.addEventListener("change", updatePrice);

function updatePrice() {
  let c = country.value;
  let t = planType.value;

  let prices = {
    free: "₹0",
    basic: "₹199",
    pro: "₹399",
    premium: "₹699",
  };

  if (c == "india" && t == "yearly") {
    prices = { free: "₹0", basic: "₹1999", pro: "₹3999", premium: "₹6999" };
  } else if (c == "foreign" && t == "monthly") {
    prices = { free: "$0", basic: "$5", pro: "$10", premium: "$18" };
  } else if (c == "foreign" && t == "yearly") {
    prices = { free: "$0", basic: "$50", pro: "$100", premium: "$180" };
  }

  document.getElementById("freePrice").innerText = prices.free;
  document.getElementById("basicPrice").innerText = prices.basic;
  document.getElementById("proPrice").innerText = prices.pro;
  document.getElementById("premiumPrice").innerText = prices.premium;
}

function selectPlan(card) {
  document.querySelectorAll(".card").forEach((c) => {
    c.classList.remove("active");
  });
  card.classList.add("active");
}
