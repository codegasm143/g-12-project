$(document).ready(function () {
  const classmates = [
    { name: "TralaLeo Jhon G Aquino", age: 6, sex: "GENDER FLUID", img: "92023857_108901170773097_1153286297654132736_n.jpg" },
    { name: "kING lEONARD N REDONDO", age: 7, sex: "Female", img: "f3642a54-6b19-4130-a040-e9df37754a93.jpg" },
    { name: "David Rioken Chiong Arbutante", age: 67, sex: "Male", img: "This_Man_original_drawing.jpg" },
    // ... add all 30 classmates here
  ];

  classmates.forEach((c) => {
    $("#classmate-list").append(`
      <div class="col-md-3 mb-4">
        <div class="card p-2">
          <div class="name-section text-center mb-2">
            <strong>${c.name}</strong>
          </div>
          <img src="${c.img}" alt="${c.name}">
          <div class="card-body">
            <p class="card-text">Age: ${c.age}</p>
            <p class="card-text">Sex: ${c.sex}</p>
          </div>
        </div>
      </div>
    `);
  });
});
