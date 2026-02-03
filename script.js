const form = document.querySelector(".booking form");

form.addEventListener("submit", function(e){
  e.preventDefault();

  const name = form.children[0].value.trim();
  const pickup = form.children[1].value.trim();   // ama number hadduu yahay
  const drop = form.children[2].value.trim();
  const date = form.children[3].value;

  // 1️⃣ Hubi in dhammaan meelaha la buuxiyay
  if(name === "" || pickup === "" || drop === "" || date === ""){
    alert("❌ Fadlan dhammaan xogta buuxi");
    return;
  }

  // 2️⃣ Magac: xuruuf kaliya
  const nameRegex = /^[A-Za-z\s]+$/;
  if(!nameRegex.test(name)){
    alert("❌ Magaca waa inuu noqdaa xarfo kaliya");
    return;
  }

  if(name.length < 3){
    alert("❌ Magaca waa inuu ka bato 3 xaraf");
    return;
  }

  // 3️⃣ Lambarka (haddii pickup ama meel kale number tahay)
  const numberRegex = /^[0-9]+$/;
  if(!numberRegex.test(pickup)){
    alert("❌ Lambarka waa inuu noqdaa tiro kaliya");
    return;
  }

  // 4️⃣ Taariikh: maanta ama ka dambeysa
  const today = new Date();
  today.setHours(0,0,0,0);

  const selectedDate = new Date(date);

  if(selectedDate < today){
    alert("❌ Taariikhda waa inay noqotaa maanta ama ka dambeysa");
    return;
  }

  // ✅ Haddii ay sax tahay
  const bookingData = {
    name,
    pickup,
    drop,
    date
  };

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(bookingData);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  alert("✅ Booking si guul leh ayuu u dhacay");
  form.reset();
});