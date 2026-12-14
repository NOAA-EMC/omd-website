(function (Drupal, once) {
  Drupal.behaviors.heroVideoToggle = {
    attach(context) {
      once('hero-video-toggle', '[data-hero-video-toggle]', context).forEach((button) => {
        const hero = button.closest('.usa-hero');
        const video = hero?.querySelector('[data-hero-video]');

        if (!video) {
          return;
        }

        const updateButton = () => {
          const isPlaying = !video.paused;
          button.textContent = isPlaying ? 'Pause video' : 'Play video';
          button.setAttribute('aria-pressed', String(isPlaying));
        };

        button.addEventListener('click', () => {
          if (video.paused) {
            video.play().catch(updateButton);
          } else {
            video.pause();
          }
        });

        video.addEventListener('play', updateButton);
        video.addEventListener('pause', updateButton);
        updateButton();
      });
    },
  };
})(Drupal, once);
