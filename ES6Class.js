class Circles {
  constructor(num) {
    this.num = num;
  }

  randomColor() {
    return '#' + Math.floor(Math.random()*16777215).toString(16);
  }

  draw_circles(containerId) {
    const container = document.getElementById(containerId);
    container.style.position = 'relative';
    container.style.overflow = 'hidden';
    container.innerHTML = ''; // clear previous circles

    for (let i = 0; i < this.num; i++) {
      const circle = document.createElement('div');
      const size = Math.random() * 30 + 10;
      circle.style.width = `${size}px`;
      circle.style.height = `${size}px`;
      circle.style.borderRadius = '50%';
      circle.style.backgroundColor = this.randomColor();
      circle.style.position = 'absolute';

      const maxX = container.clientWidth - size;
      const maxY = container.clientHeight - size;
      const x = Math.random() * maxX;
      const y = Math.random() * maxY;

      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;

      container.appendChild(circle);

      let currentSize = size;
      const maxSize = 100;

      const interval = setInterval(() => {
        currentSize += 1;
        circle.style.width = `${currentSize}px`;
        circle.style.height = `${currentSize}px`;

        circle.style.left = `${parseFloat(circle.style.left) - 0.5}px`;
        circle.style.top = `${parseFloat(circle.style.top) - 0.5}px`;

        if (currentSize >= maxSize) {
          clearInterval(interval);
          circle.remove();
        }
      }, 50);
    }
  }
}
