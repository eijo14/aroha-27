// Gallery images. Empty on purpose: no 2026 media could be verified for reuse
// (Q6), and the site must not hotlink third-party files. The gallery page and
// lightbox render from this array as soon as approved photos are added.
//
// Shape:
// {
//   id: string,
//   src: '/images/gallery/<file>.webp',
//   alt: string,            // required, describes the photo
//   caption?: string,
//   credit?: string,
//   edition: '2026' | '2027',
//   width: number,          // intrinsic pixels, prevents layout shift
//   height: number,
//   confirmed: boolean,
// }

export const GALLERY = [];
