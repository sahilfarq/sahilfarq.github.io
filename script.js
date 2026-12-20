(function(){
  // Find the big name heading (the <h1 id="name"> in index.html)
  var h = document.getElementById('name');

  // Stop if the heading is missing, or if the visitor prefers reduced motion
  if (!h || matchMedia('(prefers-reduced-motion:reduce)').matches) return;

  // Sets how wide the letters are. 75 = narrow, 100 = wide.
  function set(w){
    h.style.fontVariationSettings = "'wdth' " + w;
    h.style.fontStretch = w + '%';
  }

  // When the mouse moves, work out how far across the screen it is (0 to 1)
  // and map that to a width between 75 and 100.
  window.addEventListener('pointermove', function(e){
    set(Math.round(75 + 25 * (e.clientX / window.innerWidth)));
  });
})();