
(function () {
  var form = document.getElementById("mbiz-pay-form");
  if (!form) return;

  var status = document.getElementById("mbiz-pay-status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("mbiz-name").value.trim();
    var email = document.getElementById("mbiz-email").value.trim();
    var phone = document.getElementById("mbiz-phone").value.trim();
    var purpose = document.getElementById("mbiz-purpose").value;
    var amount = Number(document.getElementById("mbiz-amount").value);
    var description = document.getElementById("mbiz-description").value.trim();

    if (!name || !email || !phone || !purpose || amount < 100) {
      status.textContent = "Please complete all required fields and enter at least NGN 100.";
      return;
    }

    var reference = "MBIZ-DEMO-" + Date.now();

    status.textContent =
      "DEMO ONLY: No money was collected. " +
      "Your demonstration reference is " + reference +
      ". Amount: NGN " + amount.toLocaleString() +
      ". Category: " + purpose + ". Please keep this reference.";

    console.log("MBIZ demonstration transaction", {
      name: name,
      email: email,
      phone: phone,
      purpose: purpose,
      amount: amount,
      description: description,
      reference: reference
    });

    form.reset();
  });
})();
