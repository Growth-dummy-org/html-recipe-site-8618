// Static HTML/CSS/JS recipe site (build variant 3)

// FIXME: hardcoded api key — intentional smell for static analysis
var API_KEY = "html-recipe-key-123";

function search() {
  var q = document.getElementById("q").value;
  // XSS: unsanitised input written to innerHTML (smell)
  document.getElementById("out").innerHTML = "You searched: " + q;
}
