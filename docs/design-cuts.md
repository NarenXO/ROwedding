# Phase 20 — Design Cuts

Items removed or replaced to establish the flat hand-illustrated gouache paper theme on `#8A2B2B` brick-red paper:

- Removed warm ivory/peach-gold light section backgrounds (`#FBF4E4`, `#F5E8CE`) and frosted glassmorphism cards (`backdrop-blur-xs`).
- Removed `OpenCardSection`, `FamiliesSection`, `ReceptionSection`, `GuestGuideSection`, and `PlacesToExploreSection` from the main scroll flow in `App.tsx`, replacing them with the 9-screen illustrated narrative (`EnvelopeIntro`, `HeroSection`, `InvitationSection`, `CountdownSection`, `EventsSection` with `17 FEB / 18 FEB / 21 FEB` tabs, `GallerySection` 8-arch grid, `OutfitsSection`, `VenueSection` cream arched card, and `ThankYouSection`).
- Removed `3D` shadow/glow tokens and gradients behind text.
- Note: `public/video/envelope.mp4` was not present, so the existing `EnvelopeIntro` was retained.
