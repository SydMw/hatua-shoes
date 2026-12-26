// ---------- Shop details: change these first ----------
const SHOP = {
  name: 'Hatua Shoes',      // also written in the page titles
  whatsapp: '254726607428',             // e.g. '2547XXXXXXXX' (no plus sign). Empty = the customer picks the chat.
  phone: '0726 607 428',                // e.g. '07XX XXX XXX'
  place: '',                // e.g. 'Moi Avenue, Nairobi'
  hours: '',                // e.g. 'Monday to Saturday, 8:30 am to 6:30 pm'
  draft: true               // set to false to hide the sample notice
};

// ---------- Shoes ----------
// style: sneaker, velcro, runner, hightop, loafer, derby, boot, heel, sandal (picks the drawing)
// colours: [name, main colour, second colour, sole colour]
// soldOut: sizes to cross out.   photo: 'photos/name.jpg' replaces the drawing.
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const PRODUCTS = [
  { id: 'kasi', name: 'Kasi Low', for: ['Men', 'Women'], type: 'Sneakers', style: 'sneaker', price: 3800, sizes: range(37, 45), soldOut: [39], featured: true,
    colours: [['Red and cream', '#e23d20', '#fff1e0', '#fff8ee'], ['Navy and white', '#24365f', '#f4f5f7', '#ffffff'], ['White and tan', '#f7f4ee', '#c98d55', '#e8d3b4']],
    text: 'A low everyday sneaker with a padded collar and a flat rubber sole. Goes with jeans, chinos or a dress.', made: 'Synthetic leather upper, rubber sole' },
  { id: 'mbio', name: 'Mbio Runner', for: ['Men', 'Women'], type: 'Sneakers', style: 'runner', price: 4500, sizes: range(38, 45), soldOut: [45], featured: true,
    colours: [['Sky and coral', '#7db8e0', '#ff6b52', '#ffffff'], ['Black and yellow', '#26262b', '#f5c62c', '#f1f1ee']],
    text: 'Light and breathable, with a thick cushioned sole. For morning runs, the gym or a long day on your feet.', made: 'Mesh upper, foam sole' },
  { id: 'mtaa', name: 'Mtaa High', for: ['Men', 'Women'], type: 'Sneakers', style: 'hightop', price: 2900, sizes: range(36, 44), soldOut: [], featured: true,
    colours: [['Mustard', '#e3a41f', '#fff6e4', '#fffaf0'], ['Black', '#27272b', '#f6f3ec', '#fffaf0'], ['Oxblood', '#7a1a2c', '#fbeee6', '#fffaf0']],
    text: 'Canvas high top with a rubber toe cap. It softens up after a week or so of wear.', made: 'Cotton canvas upper, rubber sole' },
  { id: 'afisi', name: 'Afisi Derby', for: ['Men'], type: 'Office shoes', style: 'derby', price: 5200, sizes: range(39, 46), soldOut: [40, 46], featured: true,
    colours: [['Brown', '#80472a', '#5b2f1a', '#2f1b12'], ['Black', '#2a2a2e', '#17171a', '#0f0f11']],
    text: 'A lace-up for the office, interviews and weddings. Wipe with a damp cloth and polish once a week.', made: 'Leather upper, stitched rubber sole' },
  { id: 'wakili', name: 'Wakili Loafer', for: ['Men'], type: 'Office shoes', style: 'loafer', price: 4800, sizes: range(39, 45), soldOut: [],
    colours: [['Tan', '#b9713c', '#8d4f25', '#3a2114'], ['Black', '#2a2a2e', '#44444b', '#0f0f11']],
    text: 'Slip-on loafer with a saddle strap. Smart enough for work and easy to take off at the door.', made: 'Leather upper, low rubber heel' },
  { id: 'nyota', name: 'Nyota Heel', for: ['Women'], type: 'Heels', style: 'heel', price: 3900, sizes: range(36, 41), soldOut: [36], featured: true,
    colours: [['Plum', '#74204a', '#4d1030', '#2c0a1c'], ['Black', '#2a2a2e', '#17171a', '#0f0f11'], ['Nude', '#d9a283', '#b97f60', '#7c4f39']],
    text: 'A closed court heel with a pointed toe, for the office and for events.', made: 'Synthetic suede upper, high slim heel' },
  { id: 'pwani', name: 'Pwani Sandal', for: ['Women'], type: 'Sandals', style: 'sandal', price: 1800, sizes: range(36, 42), soldOut: [],  featured: true,
    colours: [['Tan', '#b56a35', '#e0b98c', '#5a3420'], ['Turquoise', '#1f9aa0', '#e8c9a0', '#5a3420']],
    text: 'Flat sandal with a wide front band and a strap that holds the heel. Good for hot days.', made: 'Leather straps, cushioned footbed' },
  { id: 'safari', name: 'Safari Boot', for: ['Men', 'Women'], type: 'Boots', style: 'boot', price: 6500, sizes: range(38, 45), soldOut: [38], featured: true,
    colours: [['Sand', '#c39a67', '#7b5a38', '#3d2a1c'], ['Dark brown', '#5a3422', '#2f1c13', '#1d120d']],
    text: 'Pull-on ankle boot with stretch sides and a grip sole. Handles mud and rough roads.', made: 'Leather upper, deep-tread rubber sole' },
  { id: 'tembea', name: 'Tembea Slip-on', for: ['Women'], type: 'Office shoes', style: 'loafer', price: 3200, sizes: range(36, 41), soldOut: [37],
    colours: [['Dusty pink', '#d98a96', '#a94f60', '#5c2a33'], ['Navy', '#24365f', '#17233f', '#10182b']],
    text: 'Soft flat slip-on for people who walk to work. Fits in a handbag.', made: 'Synthetic leather upper, rubber sole' },
  { id: 'shule', name: 'Shule Lace-up', for: ['Kids'], type: 'School shoes', style: 'derby', price: 2200, sizes: range(28, 38), soldOut: [30],
    colours: [['Black', '#2a2a2e', '#17171a', '#0f0f11']],
    text: 'Plain black school shoe with a firm toe for football at break time.', made: 'Leather upper, stitched rubber sole' },
  { id: 'ruka', name: 'Ruka Strap', for: ['Kids'], type: 'Sneakers', style: 'velcro', price: 1900, sizes: range(24, 34), soldOut: [],
    colours: [['Blue and red', '#2c63b8', '#e8402a', '#ffffff'], ['Pink and purple', '#f08bab', '#6d3b8e', '#ffffff']],
    text: 'Two easy straps, so children can put them on by themselves.', made: 'Synthetic upper, light rubber sole' },
  { id: 'cheza', name: 'Cheza Sandal', for: ['Kids'], type: 'Sandals', style: 'sandal', price: 1300, sizes: range(24, 33), soldOut: [25],
    colours: [['Orange', '#ee6a25', '#f8d49a', '#30405f'], ['Green', '#3a8a58', '#f3d9a6', '#30405f']],
    text: 'Weekend sandal that stays on during play. Rinse it under a tap to clean.', made: 'Synthetic straps, rubber sole' }
];
