import React from 'react';
import type { Achievement, NewsArticle, GalleryImage, CoachingService } from './types';
import { Dumbbell, UtensilsCrossed, Trophy } from 'lucide-react';


export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Coaching', href: '#coaching' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Live Feed', href: '#live-feed' },
  { name: 'Media', href: '#media' },
  { name: 'Contact', href: '#contact' },
];

export const ACHIEVEMENTS: Achievement[] = [
  { year: 2018, event: "Started bodybuilding journey", result: "—" },
  { year: 2022, event: "Sikkim Pro Debut", result: "4th place" },
  { year: 2023, event: "13th Nat’l Senior Women’s Bodybuilding (Ratlam)", result: "Gold" },
  { year: 2023, event: "Asian Bodybuilding Championship (Kathmandu)", result: "Bronze" },
  { year: 2023, event: "World Bodybuilding & Physique Sports (Seoul)", result: "Bronze (first Indian woman)" },
];

export const NEWS_ARTICLES: NewsArticle[] = [
    { publication: "Times of India", headline: "43yo becomes 1st Indian female bodybuilder to win WC medal", url: "https://timesofindia.indiatimes.com/city/dehradun/43yo-becomes-1st-indian-female-bodybuilder-win-wc-medal/articleshow/105276912.cms" },
    { publication: "Times of India", headline: "Mom who hit gym due to thyroid disorder now a national body-building champion", url: "https://timesofindia.indiatimes.com/sports/more-sports/others/mom-who-hit-gym-due-to-thyroid-now-a-national-body-building-champion/articleshow/98556616.cms" },
    { publication: "Drishti IAS", headline: "Selected for Asia & World Bodybuilding Championship", url: "https://www.drishtiias.com/state-pcs-current-affairs/uttarakhand-pratibha-thapliyal-selected-for-asia-world-bodybuilding-championship" },
    { publication: "IndiaTimes", headline: "Triumph Over Thyroid to National Champion", url: "https://www.indiatimes.com/news/india/woman-with-high-thyroid-levels-becomes-a-national-body-building-champion-595575.html" },
    { publication: "EasyGymSoftware", headline: "IFBB India winners list", url: "https://easygymsoftware.com/blog/ifbb-india-winners-list-the-journey-of-natural-bodybuilding" },
    { publication: "The Bharat India", headline: "Uttarakhand’s woman wins gold in body-building national championship", url: "https://thebharatindia.com/uttarakhands-woman-wins-gold-in-body-building-national-championship/" }
];

export const GALLERY_IMAGES: GalleryImage[] = [
    { id: 1, src: "/images/gallery_1.jpg", alt: "Pratibha Thapliyal on stage", category: "Competitions" },
    { id: 2, src: "/images/gallery_2.jpg", alt: "Pratibha Thapliyal training", category: "Training" },
    { id: 3, src: "/images/gallery_3.jpg", alt: "Pratibha Thapliyal lifestyle shot", category: "Lifestyle" },
    { id: 4, src: "/images/gallery_4.jpg", alt: "Pratibha Thapliyal with a medal", category: "Competitions" },
    { id: 5, src: "/images/gallery_5.webp", alt: "Pratibha Thapliyal lifting weights", category: "Training" },
    { id: 6, src: "/images/gallery_6.jpg", alt: "Pratibha Thapliyal posing", category: "Competitions" },
    { id: 7, src: "/images/galery_7.jpg", alt: "Pratibha Thapliyal with family", category: "Lifestyle" },
];

export const INSTAGRAM_FEED_DATA = [
    { id: '1', src: "/images/gallery_1.jpg", alt: "Focused training session", type: 'image', caption: "Discipline is the bridge between goals and accomplishment. #bodybuilding #fitnessmotivation", likes: 1254, comments: 45, url: "https://www.instagram.com/pratibha_ibbfpro_official/" },
    { id: '2', src: "/images/gallery_2.jpg", alt: "Stage presence reel", type: 'reel', caption: "The moment you've worked for. All the grit, all the glory. #competition #championmindset", likes: 3480, comments: 112, url: "https://www.instagram.com/pratibha_ibbfpro_official/" },
    { id: '3', src: "/images/gallery_3.jpg", alt: "Celebrating a win", type: 'image', caption: "Honored to bring home the bronze from the World Championship. A proud moment for India!", likes: 5021, comments: 231, url: "https://www.instagram.com/pratibha_ibbfpro_official/" },
    { id: '4', src: "/images/gallery_4.jpg", alt: "Healthy meal prep", type: 'image', caption: "Fueling the machine. Nutrition is just as important as the training. #healthylifestyle #diet", likes: 890, comments: 23, url: "https://www.instagram.com/pratibha_ibbfpro_official/" },
    { id: '5', src: "/images/gallery_5.webp", alt: "Posing practice reel", type: 'reel', caption: "Perfecting the art. Every pose tells a story. #posingpractice #bodybuilder", likes: 2100, comments: 78, url: "https://www.instagram.com/pratibha_ibbfpro_official/" },
    { id: '6', src: "/images/gallery_6.jpg", alt: "Family time", type: 'image', caption: "My biggest strength and my loudest cheerleaders. ❤️ #family #supportsystem", likes: 4567, comments: 150, url: "https://www.instagram.com/pratibha_ibbfpro_official/" },
];

export const COACHING_SERVICES: CoachingService[] = [
  { title: "Personal Training", description: "One-on-one coaching to unlock your true potential. Tailored programs for strength, hypertrophy, and conditioning.", icon: <Dumbbell className="w-10 h-10 text-[var(--gold)] mx-auto" /> },
  { title: "Nutrition Planning", description: "Customized diet plans that complement your training. Fuel your body for peak performance and optimal health.", icon: <UtensilsCrossed className="w-10 h-10 text-[var(--gold)] mx-auto" /> },
  { title: "Stage Preparation", description: "Comprehensive guidance for competitive bodybuilders, covering posing, peak week strategy, and mindset.", icon: <Trophy className="w-10 h-10 text-[var(--gold)] mx-auto" /> },
];

export const CONTACT_INFO = {
  email: "pratibhathapliyal08@gmail.com",
  phone: "+91 7017178483",
  location: "Uttarakhand, India"
};

export const SOCIAL_LINKS = {
    instagram: "https://www.instagram.com/pratibha_ibbfpro_official/?hl=en",
    youtube: "https://www.youtube.com", // Placeholder
    linkedin: "https://www.linkedin.com" // Placeholder
};