import books from '../assets/design/categories/books.jpg';
import homeGarden from '../assets/design/categories/home-garden.jpg';
import kids from '../assets/design/categories/kids.jpg';
import mens from '../assets/design/categories/mens.jpg';
import womens from '../assets/design/categories/womens.jpg';
import musical from '../assets/design/categories/musical.jpg';
import office from '../assets/design/categories/office.jpg';
import outdoor from '../assets/design/categories/outdoor.jpg';
import pets from '../assets/design/categories/pets.jpg';
import phones from '../assets/design/categories/phones.jpg';
import sports from '../assets/design/categories/sports.jpg';

// Category photos, by the name the API uses. Anything new falls back to the photo
// stored with the category.
const images = {
    'Books': books,
    'Home & Garden': homeGarden,
    'Kids Collection': kids,
    "Men's Collection": mens,
    "Women's Collection": womens,
    'Musical Instruments': musical,
    'Office Products': office,
    'Outdoor Accessories': outdoor,
    'Pet Supplies': pets,
    'Cell Phones & Accessories': phones,
    'Sports': sports,
};

export const categoryImage = (category) => images[category.name] || category.img;
