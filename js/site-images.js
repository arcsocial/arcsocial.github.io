/*
 * Central image registry.
 * Each page element refers to an image by its key (e.g. data-image="homeHero").
 *   src       local file, relative to the website root
 *   fallback  online image used when the local file is missing
 * To change a picture, replace the file under media/ or edit its path here.
 */
window.ARC_SITE_IMAGES = {
  logo: {
    src: "media/logo.jpeg",
    fallback: "https://arcsocial.in/media/logo.jpeg",
  },

  // Home and catalogue heroes
  homeHero: {
    src: "media/photos/home-hero.jpg",
    fallback: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1500&q=85",
  },
  // Home hero slideshow (shown in this order after homeHero)
  homeHero2: {
    src: "media/photos/home-hero2.jpg",
    fallback: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1500&q=85",
  },
  homeHero3: {
    src: "media/photos/home-hero3.jpg",
    fallback: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1500&q=85",
  },
  homeHero4: {
    src: "media/photos/home-hero4.jpg",
    fallback: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1500&q=85",
  },
  catalogueHero: {
    src: "media/photos/catalogue-hero.jpg",
    fallback: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85",
  },
  // Pune Marathi book list page hero (single image)
  bookListHero: {
    src: "media/photos/book-list-hero.jpg",
    fallback: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1500&q=85",
  },

  // Activities page
  activityCommunity: {
    src: "media/photos/activities-community.jpg",
    fallback: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85",
  },
  activityArt: {
    src: "media/photos/activities-art.jpg",
    fallback: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85",
  },
  activityLearning: {
    src: "media/photos/activities-learning.jpg",
    fallback: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
  },

  // Gallery page
  galleryLibrary: {
    src: "media/photos/gallery-library.jpg",
    fallback: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=85",
  },
  galleryCreative: {
    src: "media/photos/gallery-creative.jpg",
    fallback: "https://images.unsplash.com/photo-1455390582262-044c65d9c8a9?auto=format&fit=crop&w=800&q=85",
  },
  galleryBooks: {
    src: "media/photos/gallery-books.jpg",
    fallback: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=85",
  },
  galleryReading: {
    src: "media/photos/gallery-reading.jpg",
    fallback: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1100&q=85",
  },

  // Reel thumbnails
  reelReading: {
    src: "media/reels/reel-reading.jpg",
    fallback: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=85",
  },
  reelCommunity: {
    src: "media/reels/reel-community.jpg",
    fallback: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=85",
  },
  reelCreative: {
    src: "media/reels/reel-creative.jpg",
    fallback: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=85",
  },
  reelAtArc: {
    src: "media/reels/reel-at-arc.jpg",
    fallback: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=85",
  },
};

/*
 * Image loader
 *
 *   <img data-image="key">       sets the image's src from the registry above
 *   <div data-image-bg="key">    sets the element's CSS background image
 *
 * If the local file under media/ is missing, the online fallback is used instead.
 */
(function () {
  const images = window.ARC_SITE_IMAGES || {};

  // <img data-image="..."> : load the local file, switch to the fallback once on error.
  // <img data-image="..." data-image-defer> : only store the path in data-src; the page's
  // own script sets src when the image is needed (the home slideshow in js/site.js).
  document.querySelectorAll("[data-image]").forEach((el) => {
    const item = images[el.dataset.image];
    if (!item) return;

    el.onerror = function () {
      if (this.dataset.fallbackApplied === "true") return; // never loop on a broken fallback
      this.dataset.fallbackApplied = "true";
      if (item.fallback) this.src = item.fallback;
    };
    if (el.hasAttribute("data-image-defer")) el.dataset.src = item.src;
    else el.src = item.src;
  });

  // <div data-image-bg="..."> : test-load the local file first, then set the background.
  document.querySelectorAll("[data-image-bg]").forEach((el) => {
    const item = images[el.dataset.imageBg];
    if (!item) return;

    const probe = new Image();
    probe.onload = () => (el.style.backgroundImage = `url("${item.src}")`);
    probe.onerror = () => (el.style.backgroundImage = `url("${item.fallback}")`);
    probe.src = item.src;
  });
})();
