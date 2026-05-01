const scriptURL = "YOUR_GOOGLE_SCRIPT_URL";

document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();
    
    // UI Feedback while submitting
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = "Booking...";
    submitBtn.disabled = true;

    const formData = new FormData(this);
    const data = Object.fromEntries(formData.entries());

    // Check if script URL is set
    if (scriptURL === "YOUR_GOOGLE_SCRIPT_URL") {
        console.log("Mock submission success (Google Script URL not set)");
        setTimeout(() => {
            document.getElementById("booking-status").style.display="block";
            document.querySelector(".success").style.display="block";
            document.querySelector(".error").style.display="none";
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1000);
        return;
    }

    fetch(scriptURL, {
        method:"POST",
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(res => {
        document.getElementById("booking-status").style.display="block";
        document.querySelector(".success").style.display="block";
        document.querySelector(".error").style.display="none";
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Optional: clear the form
        this.reset();
    })
    .catch(error => {
        document.getElementById("booking-status").style.display="block";
        document.querySelector(".error").style.display="block";
        document.querySelector(".success").style.display="none";
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
});
