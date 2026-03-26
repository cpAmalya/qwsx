
import React from 'react';
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  'HO Trains',
  'Die-cast Cars',
  'Action Figures',
  'Dioramas',
  'RC Cars',
  'Terrariums'
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Union Pacific Big Boy Locomotive',
    description: 'Highly detailed HO scale steam locomotive with digital sound and smoke effects.',
    price: 649.99,
    category: 'HO Trains',
    image: 'https://picsum.photos/seed/train-up/800/600',
    rating: 4.9,
    reviews: 124,
    stock: 5,
    featured: true
  },
  {
    id: '2',
    name: '1967 Shelby GT500 - Nightfire Edition',
    description: 'Precision 1:18 die-cast replica with opening parts and detailed engine bay.',
    price: 129.99,
    category: 'Die-cast Cars',
    image: 'https://picsum.photos/seed/car-shelby/800/600',
    rating: 4.8,
    reviews: 89,
    stock: 12,
    featured: true
  },
  {
    id: '3',
    name: 'Cybernetic Ronin Collectible Figure',
    description: 'Premium 12-inch action figure with articulated joints and LED accessories.',
    price: 189.50,
    category: 'Action Figures',
    image: 'https://picsum.photos/seed/action-ronin/800/600',
    rating: 5.0,
    reviews: 42,
    stock: 8
  },
  {
    id: '4',
    name: 'Forgotten Forest Diorama Base',
    description: 'Handcrafted hyper-realistic diorama base for 1:35 scale models.',
    price: 75.00,
    category: 'Dioramas',
    image: 'https://picsum.photos/seed/diorama-forest/800/600',
    rating: 4.7,
    reviews: 31,
    stock: 15
  },
  {
    id: '5',
    name: 'Traxxas X-Maxx 8S 4WD Monster Truck',
    description: 'Professional grade RC monster truck capable of 50+ MPH.',
    price: 949.00,
    category: 'RC Cars',
    image: 'https://picsum.photos/seed/rc-traxxas/800/600',
    rating: 4.9,
    reviews: 210,
    stock: 3,
    featured: true
  },
  {
    id: '6',
    name: 'Bonsai Temple Glass Terrarium',
    description: 'Complete DIY terrarium kit with moss, stones, and miniature pagoda.',
    price: 55.00,
    category: 'Terrariums',
    image: 'https://picsum.photos/seed/terra-bonsai/800/600',
    rating: 4.6,
    reviews: 56,
    stock: 20
  },
  {
    id: '7',
    name: 'Amtrak Acela II High Speed Train Set',
    description: 'Modern HO scale train set with directional lighting and interior detail.',
    price: 399.99,
    category: 'HO Trains',
    image: 'https://picsum.photos/seed/train-acela/800/600',
    rating: 4.8,
    reviews: 67,
    stock: 7
  },
  {
    id: '8',
    name: 'Ferrari F40 Rosso Corsa',
    description: 'Collector-grade 1:24 scale die-cast with authentic paint finish.',
    price: 89.99,
    category: 'Die-cast Cars',
    image: 'https://picsum.photos/seed/car-ferrari/800/600',
    rating: 4.9,
    reviews: 145,
    stock: 10
  }
];

export const HERO_SLIDES = [
  {
    id: 1,
    title: "The Ultimate Scale Experience",
    subtitle: "Precision engineering meets timeless craftsmanship.",
    image: "https://picsum.photos/seed/hero1/1920/800",
    link: "/shop"
  },
  {
    id: 2,
    title: "Master Your Hobby",
    subtitle: "From HO trains to high-speed RC cars, we carry it all.",
    image: "https://picsum.photos/seed/hero2/1920/800",
    link: "/shop"
  },
  {
    id: 3,
    title: "Create Your World",
    subtitle: "Exquisite dioramas and terrariums for the discerning creator.",
    image: "https://picsum.photos/seed/hero3/1920/800",
    link: "/shop"
  }
];
