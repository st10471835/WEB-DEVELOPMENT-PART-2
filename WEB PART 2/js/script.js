<script>
  const counters = document.querySelectorAll('.stat-card h2');
  const speed = 200; 

  const animateCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / speed;

        if(count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      }
      updateCount();
    });
  };

  const statsSection = document.querySelector('.market-stats');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        animateCounters();
        observer.unobserve(statsSection); // run once
      }
    });
  }, { threshold: 0.5 });

  observer.observe(statsSection);
</script>
