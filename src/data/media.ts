import { asset } from '../lib/paths';

export const headerImage = {
  src: asset('media/header.jpg'),
  width: 460,
  height: 215,
} as const;

export const poster = {
  src: asset('media/trailer-poster.jpg'),
  width: 600,
  height: 337,
} as const;

export const ogImage = asset('media/og.jpg');

export const eyesImage = {
  src: asset('media/parlour-dark.webp'),
  width: 1600,
  height: 900,
} as const;

export const markSvg = asset('press/mark.svg');
export const pressZip = asset('press/moenie-kyk-nie-images.zip');

export const shots = [
  { id: '01', thumb: asset('media/screenshots/01-thumb.webp'), full: asset('media/screenshots/01.webp'), download: asset('media/screenshots/01.jpg') },
  { id: '02', thumb: asset('media/screenshots/02-thumb.webp'), full: asset('media/screenshots/02.webp'), download: asset('media/screenshots/02.jpg') },
  { id: '03', thumb: asset('media/screenshots/03-thumb.webp'), full: asset('media/screenshots/03.webp'), download: asset('media/screenshots/03.jpg') },
  { id: '04', thumb: asset('media/screenshots/04-thumb.webp'), full: asset('media/screenshots/04.webp'), download: asset('media/screenshots/04.jpg') },
  { id: '05', thumb: asset('media/screenshots/05-thumb.webp'), full: asset('media/screenshots/05.webp'), download: asset('media/screenshots/05.jpg') },
  { id: '06', thumb: asset('media/screenshots/06-thumb.webp'), full: asset('media/screenshots/06.webp'), download: asset('media/screenshots/06.jpg') },
  { id: '07', thumb: asset('media/screenshots/07-thumb.webp'), full: asset('media/screenshots/07.webp'), download: asset('media/screenshots/07.jpg') },
  { id: '08', thumb: asset('media/screenshots/08-thumb.webp'), full: asset('media/screenshots/08.webp'), download: asset('media/screenshots/08.jpg') },
  { id: '09', thumb: asset('media/screenshots/09-thumb.webp'), full: asset('media/screenshots/09.webp'), download: asset('media/screenshots/09.jpg') },
  { id: '10', thumb: asset('media/screenshots/10-thumb.webp'), full: asset('media/screenshots/10.webp'), download: asset('media/screenshots/10.jpg') },
  { id: '11', thumb: asset('media/screenshots/11-thumb.webp'), full: asset('media/screenshots/11.webp'), download: asset('media/screenshots/11.jpg') },
  { id: '12', thumb: asset('media/screenshots/12-thumb.webp'), full: asset('media/screenshots/12.webp'), download: asset('media/screenshots/12.jpg') },
] as const;

export const thumbWidth = 960;
export const thumbHeight = 540;
