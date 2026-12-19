import coldBrewImg from '../assets/images/cold-brew.png';
import cappuccinoImg from '../assets/images/cappuccino.png';
import muffinImg from '../assets/images/blueberry-muffin.png';
import croissantImg from '../assets/images/croissant.png';

export const MENU_TABS = ['Coffee', 'Bakery', 'Cold drinks'];

export const TODAYS_SPECIAL = {
  id: 'hazelnut-latte',
  eyebrow: 'Today’s special',
  name: 'Hazelnut Latte',
  price: 4.2,
  priceFormatted: '$4.20',
  description: 'Smooth espresso steamed with roasted hazelnut and silky microfoam.',
  image: cappuccinoImg,
};

export const MENU_ITEMS = [
  {
    id: 'iced-cold-brew',
    name: 'Iced Cold Brew',
    price: 4.5,
    priceFormatted: '$4.50',
    description: 'Steeped for 18 hours for a smooth, naturally sweet taste.',
    image: coldBrewImg,
    category: 'Cold drinks',
    featuredInCoffee: true,
  },
  {
    id: 'classic-cappuccino',
    name: 'Classic Cappuccino',
    price: 3.8,
    priceFormatted: '$3.80',
    description: 'Rich espresso topped with velvety foam and cocoa.',
    image: cappuccinoImg,
    category: 'Coffee',
    featuredInCoffee: true,
  },
  {
    id: 'blueberry-muffin',
    name: 'Blueberry Muffin',
    price: 3.2,
    priceFormatted: '$3.20',
    description: 'Baked every morning with fresh blueberries.',
    image: muffinImg,
    category: 'Bakery',
    featuredInCoffee: true,
  },
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    price: 2.9,
    priceFormatted: '$2.90',
    description: 'Flaky, golden layers baked fresh every morning.',
    image: croissantImg,
    category: 'Bakery',
    featuredInCoffee: true,
  },
];
