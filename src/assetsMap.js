// Edit these paths to match files you drop into /public
// Keep names intuitive; public assets are resolved with src/utils/pub.js
import pub from './utils/pub';

// Allow overriding the featured download (Touchy) with a GitHub Release asset URL at build time
// Set VITE_TOUCHY_RELEASE_URL before `npm run build` to use an external link
// You can force-disable the featured download by setting VITE_DISABLE_FEATURED_DOWNLOAD=1
const touchyReleaseUrl = import.meta.env.VITE_TOUCHY_RELEASE_URL;
const disableFeaturedDownload = String(import.meta.env.VITE_DISABLE_FEATURED_DOWNLOAD || '').toLowerCase() === '1'
  || String(import.meta.env.VITE_DISABLE_FEATURED_DOWNLOAD || '').toLowerCase() === 'true';

export default {
  slices: {
    s1: {
      thumb: pub('unreal/ShooterBear.JPG'),
      video: pub('unreal/UnrealShooter1.mp4'),
      // Add a GDD PDF for slice 1 (drop the file into public/downloads/slice1-gdd.pdf)
      gdd: pub('downloads/slice1-gdd.pdf')
    },
    s2: {
      thumb: pub('unity/Bananaman.JPG'),
      video: pub('unity/BananaManSlice12.mp4'),
      // Updated to use a PDF preview just like hackathon doc
      gdd: pub('downloads/Game Design Document Banana Man.pdf'),
      tdd: pub('downloads/Technical Design Document BananaMan TDD.pdf')
    },
    s3: {
      thumb: pub('unreal/UnrealProj.JPG'),
      // Re-enabled after compression
      video: pub('unreal/ModernPlatformer.mp4'),
      // Modern Platformer GDD placed in public/downloads
      gdd: pub('downloads/ModernPlatformerGDD.pdf')
    },
    s4: {
      // Placeholder thumbnail not required; the card renders a styled div
      video: pub('unity/UnityCubeMiniGame.mp4')
    }
  },
  featured: {
    thumb: pub('unity/Touchy.JPG'),
    // Re-enabled after compression
    video: pub('unity/Untitled video - Made with Clipchamp.mp4'),
    // Prefer a GitHub Release asset URL when provided via env var; fallback to local 7z in public/downloads
    download: disableFeaturedDownload ? null : (touchyReleaseUrl || null)
  },
  boomerShooter: {
    thumb: pub('unreal/2026-12-13 16-54-00 - BoomerShooter - frame at 5m25s.jpg'),
    video: pub('unreal/2026-12-13 16-54-00 - BoomerShooter - Trim.mp4')
  },
  hackathon: {
    image: pub('toyz-cars.jpg'),
    placeholder: pub('certificates/udemy-placeholder.svg'),
    download: pub('downloads/ToyzCarsUEFNTechDocumentandProposal.pdf')
  }
};
