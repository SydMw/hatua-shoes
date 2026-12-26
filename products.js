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
// photo: a file in the photos folder, about 900 x 720. Leave it out and a drawing is shown instead.
// colours: [name, main, second, sole]. The three colour codes are only used by the drawings and colour buttons.
// style: sneaker, velcro, runner, hightop, loafer, derby, boot, heel, sandal (picks the drawing)
// soldOut: sizes to cross out.
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const PRODUCTS = [
  { id: 'mbio', name: 'Mbio Slip-on', photo: 'photos/mbio.jpg', for: ['Men', 'Women'], type: 'Sneakers', style: 'runner', price: 4500, sizes: range(38, 45), soldOut: [45], featured: true,
    colours: [['Olive and pink', '#5d5138', '#f7c3b8', '#fbd9d0']],
    text: 'A stretchy knit trainer with no laces and a thick cushioned sole. For the gym or a long day on your feet.', made: 'Knit upper, foam sole' },
  { id: 'kasi', name: 'Kasi Low', photo: 'photos/kasi.jpg', for: ['Men', 'Women'], type: 'Sneakers', style: 'sneaker', price: 3800, sizes: range(37, 45), soldOut: [39], featured: true,
    colours: [['White and tan', '#f7f4ee', '#c98d55', '#fff8ee']],
    text: 'A low everyday sneaker with a flat rubber sole. Goes with jeans, chinos or a dress.', made: 'Synthetic leather upper, rubber sole' },
  { id: 'mtaa', name: 'Mtaa High', photo: 'photos/mtaa.jpg', for: ['Men', 'Women'], type: 'Sneakers', style: 'hightop', price: 2900, sizes: range(36, 44), soldOut: [], featured: true,
    colours: [['Red', '#8f1c2c', '#fbeee6', '#fffaf0']],
    text: 'Canvas high top with a rubber toe. It softens up after a week or so of wear.', made: 'Cotton canvas upper, rubber sole' },
  { id: 'afisi', name: 'Afisi Brogue', photo: 'photos/afisi.jpg', for: ['Men'], type: 'Office shoes', style: 'derby', price: 5200, sizes: range(39, 46), soldOut: [40, 46], featured: true,
    colours: [['Brown', '#80472a', '#5b2f1a', '#2f1b12']],
    text: 'A lace-up with punched detail, for the office, interviews and weddings. Wipe with a damp cloth and polish once a week.', made: 'Leather upper, low heel' },
  { id: 'wakili', name: 'Wakili Loafer', photo: 'photos/wakili.jpg', for: ['Men'], type: 'Office shoes', style: 'loafer', price: 4800, sizes: range(39, 45), soldOut: [],
    colours: [['Chestnut', '#a4532a', '#7a3817', '#3a2114']],
    text: 'Slip-on loafer with a metal bar across the front. Smart enough for work and easy to take off at the door.', made: 'Leather upper, low heel' },
  { id: 'nyota', name: 'Nyota Heel', photo: 'photos/nyota.jpg', for: ['Women'], type: 'Heels', style: 'heel', price: 3900, sizes: range(36, 41), soldOut: [36], featured: true,
    colours: [['Black and white', '#2a2a2e', '#f4f4f4', '#0f0f11']],
    text: 'Closed toe, crossed straps and a patterned block heel that is steady to walk in.', made: 'Synthetic leather upper, woven-pattern heel' },
  { id: 'pwani', name: 'Pwani Sandal', photo: 'photos/pwani.jpg', for: ['Women'], type: 'Sandals', style: 'sandal', price: 2400, sizes: range(36, 42), soldOut: [], featured: true,
    colours: [['Dark red', '#7a1a2c', '#e0b98c', '#d9b083']],
    text: 'Crossed front straps, a buckle at the ankle and a raised sole. Good for hot days.', made: 'Leather straps, wood-look platform sole' },
  { id: 'safari', name: 'Safari Boot', photo: 'photos/safari.jpg', for: ['Men'], type: 'Boots', style: 'boot', price: 6500, sizes: range(38, 45), soldOut: [38], featured: true,
    colours: [['Tan', '#b8692f', '#3a2a22', '#e0c08c']],
    text: 'Pull-on ankle boot with stretch sides. Brush the suede when it is dry to keep it clean.', made: 'Suede upper, rubber sole' },
  { id: 'tembea', name: 'Tembea Flat', photo: 'photos/tembea.jpg', for: ['Women'], type: 'Office shoes', style: 'loafer', price: 3200, sizes: range(36, 41), soldOut: [37],
    colours: [['Black', '#222226', '#44444b', '#0f0f11']],
    text: 'Light, open-weave flat with a small bow, for people who walk to work. Fits in a handbag.', made: 'Woven upper, low heel' },
  { id: 'shule', name: 'Shule Lace-up', photo: 'photos/shule.jpg', for: ['Kids'], type: 'School shoes', style: 'derby', price: 2200, sizes: range(28, 38), soldOut: [30],
    colours: [['Black', '#2a2a2e', '#17171a', '#0f0f11']],
    text: 'Plain black school shoe with a firm toe and a padded collar.', made: 'Leather upper, rubber sole' },
  { id: 'ruka', name: 'Ruka Trainer', photo: 'photos/ruka.jpg', for: ['Kids'], type: 'Sneakers', style: 'sneaker', price: 1900, sizes: range(24, 34), soldOut: [],
    colours: [['Pink', '#e39aa6', '#9b917a', '#f5e6e2']],
    text: 'Ankle-high trainer with a padded collar, for the playground and for visits.', made: 'Suede upper, rubber sole' },
  { id: 'cheza', name: 'Cheza Sandal', photo: 'photos/cheza.jpg', for: ['Kids'], type: 'Sandals', style: 'sandal', price: 1300, sizes: range(24, 33), soldOut: [25],
    colours: [['Pink and mint', '#dd9aa2', '#a5dcd3', '#f3eee6']],
    text: 'Weekend sandal with straps you can adjust, so it stays on during play.', made: 'Fabric straps, rubber sole' }
];
