// circle.js

function Circles(num) {
  this.num = num;

  // Generates a random hex color
  this.randomColor = function() {
    return '#' + Math.floor(Math.random()*16777215).toString(16);
  };

  this.draw_circles = function(containerId) {
    var container = document.getElementById(containerId);
    container.style.position = 'relative'; 
    container.style.overflow = 'hidden';
    container.innerHTML = ''; // clear previous circles

    for (var i = 0; i < this.num; i++) {
      var circle = document.createElement('div');
      var size = Math.random() * 30 + 10; // initial size 10-40px
      circle.style.width = size + 'px';
      circle.style.height = size + 'px';
      circle.style.borderRadius = '50%';
      circle.style.backgroundColor = this.randomColor();
      circle.style.position = 'absolute';

      // Random position inside container
      var maxX = container.clientWidth - size;
      var maxY = container.clientHeight - size;
      var x = Math.random() * maxX;
      var y = Math.random() * maxY;

      circle.style.left = x + 'px';
      circle.style.top = y + 'px';

      container.appendChild(circle);

      (function(circ, initialSize) {
        var maxSize = 100;
        var currentSize = initialSize;
        var interval = setInterval(function() {
          currentSize += 1;
          circ.style.width = currentSize + 'px';
          circ.style.height = currentSize + 'px';

          // Re-center circle as it grows
          circ.style.left = (parseFloat(circ.style.left) - 0.5) + 'px';
          circ.style.top = (parseFloat(circ.style.top) - 0.5) + 'px';

          if (currentSize >= maxSize) {
            clearInterval(interval);
            circ.parentNode.removeChild(circ);
          }
        }, 50);
      })(circle, size);
    }
  };
}
