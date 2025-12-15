// Mobiles
import iphone15 from "../assets/images/iphone-15-pro.avif";
import s23 from "../assets/images/samsungs23ultra.jpg";
import oneplus12 from "../assets/images/oneplus-12-square.avif";
import pixel8 from "../assets/images/googlepixel8.jpg";
import redmi13 from "../assets/images/redminote13.jpg";

// Laptops
import macbook from "../assets/images/macbook-air-m2.jpg";
import hp from "../assets/images/hppavilion.jpg";
import dell from "../assets/images/dellinspiron.jpg";
import lenovo from "../assets/images/lenovoideapad.webp";
import asus from "../assets/images/asusvivobook.jpg";

// Audio
import sonyXm5 from "../assets/images/sonywh.jpg";
import jbl from "../assets/images/jblwireless.webp";
import boat from "../assets/images/boatheadphones.jpg";
import speaker from "../assets/images/speaker.jpg";
import soundbar from "../assets/images/soundbar.png";

// Wearables
import appleWatch from "../assets/images/appleWatchSE.avif";
import samsungWatch from "../assets/images/samsunggalaxywatch.jpg";
import noiseWatch from "../assets/images/noisewatch.jpg";
import fitnessBand from "../assets/images/fitnessband.avif";
import garmin from "../assets/images/garminwatch.jpg";

// Accessories
import mouse from "../assets/images/gamingmouse.jpg";
import keyboard from "../assets/images/mechkeyboard.webp";
import hub from "../assets/images/UGUSB.jpg";
import charger from "../assets/images/wirelesscharger.jpg";
import powerbank from "../assets/images/powerbank.jpeg";

// Camera & Tablet
import canon from "../assets/images/canon.jpg";
import sonyCam from "../assets/images/sonymirror.jpg";
import ipad from "../assets/images/AppleiPad10.webp";
import galaxyTab from "../assets/images/samsung-galaxy-tab-s6-2.jpg";
import fireTab from "../assets/images/amazontab.jpg";

// Smart Home
import camera from "../assets/images/homesmartcamera.jpeg";
import bulb from "../assets/images/SmartLEDBulb.jpg";
import alexa from "../assets/images/alexadot.avif";
import nest from "../assets/images/GoogleNestHub.jpg";
import plug from "../assets/images/SmartPlug.jpg";

// Extra
import monitor from "../assets/images/27InchMonitor.png";
import chair from "../assets/images/GamingChair.avif";
import ssd from "../assets/images/ExternalSSD1TB.jpg";
import webcam from "../assets/images/WebcamHD.avif";
import bag from "../assets/images/LaptopBackpack.jpg";

const products = [
  { id: 1, name: "iPhone 15", price: 79999, category: "Mobile", image: iphone15 },
  { id: 2, name: "Samsung Galaxy S23", price: 69999, category: "Mobile", image: s23 },
  { id: 3, name: "OnePlus 12", price: 64999, category: "Mobile", image: oneplus12 },
  { id: 4, name: "Google Pixel 8", price: 72999, category: "Mobile", image: pixel8 },
  { id: 5, name: "Redmi Note 13 Pro", price: 24999, category: "Mobile", image: redmi13 },

  { id: 6, name: "MacBook Air M2", price: 114999, category: "Laptop", image: macbook },
  { id: 7, name: "HP Pavilion", price: 65999, category: "Laptop", image: hp },
  { id: 8, name: "Dell Inspiron", price: 58999, category: "Laptop", image: dell },
  { id: 9, name: "Lenovo IdeaPad", price: 54999, category: "Laptop", image: lenovo },
  { id: 10, name: "Asus VivoBook", price: 61999, category: "Laptop", image: asus },

  { id: 11, name: "Sony WH-1000XM5", price: 29999, category: "Audio", image: sonyXm5 },
  { id: 12, name: "JBL Wireless Headphones", price: 7999, category: "Audio", image: jbl },
  { id: 13, name: "Boat Rockerz 550", price: 1999, category: "Audio", image: boat },
  { id: 14, name: "Bluetooth Speaker", price: 3999, category: "Audio", image: speaker },
  { id: 15, name: "Soundbar System", price: 14999, category: "Audio", image: soundbar },

  { id: 16, name: "Apple Watch SE", price: 29999, category: "Wearable", image: appleWatch },
  { id: 17, name: "Samsung Galaxy Watch", price: 21999, category: "Wearable", image: samsungWatch },
  { id: 18, name: "Noise Smartwatch", price: 3499, category: "Wearable", image: noiseWatch },
  { id: 19, name: "Fitness Band", price: 2999, category: "Wearable", image: fitnessBand },
  { id: 20, name: "Garmin Watch", price: 45999, category: "Wearable", image: garmin },

  { id: 21, name: "Gaming Mouse", price: 2499, category: "Accessories", image: mouse },
  { id: 22, name: "Mechanical Keyboard", price: 4999, category: "Accessories", image: keyboard },
  { id: 23, name: "USB-C Hub", price: 3499, category: "Accessories", image: hub },
  { id: 24, name: "Wireless Charger", price: 1999, category: "Accessories", image: charger },
  { id: 25, name: "Power Bank 20000mAh", price: 2499, category: "Accessories", image: powerbank },

  { id: 26, name: "Canon DSLR Camera", price: 55999, category: "Camera", image: canon },
  { id: 27, name: "Sony Mirrorless Camera", price: 89999, category: "Camera", image: sonyCam },

  { id: 28, name: "iPad 10th Gen", price: 44999, category: "Tablet", image: ipad },
  { id: 29, name: "Samsung Galaxy Tab", price: 32999, category: "Tablet", image: galaxyTab },
  { id: 30, name: "Amazon Fire Tablet", price: 9999, category: "Tablet", image: fireTab },

  { id: 31, name: "Smart Home Camera", price: 2999, category: "Smart Home", image: camera },
  { id: 32, name: "Smart LED Bulb", price: 999, category: "Smart Home", image: bulb },
  { id: 33, name: "Alexa Echo Dot", price: 4499, category: "Smart Home", image: alexa },
  { id: 34, name: "Google Nest Hub", price: 7999, category: "Smart Home", image: nest },
  { id: 35, name: "Smart Plug", price: 1499, category: "Smart Home", image: plug },

  { id: 36, name: "27 Inch Monitor", price: 18999, category: "Accessories", image: monitor },
  { id: 37, name: "Gaming Chair", price: 14999, category: "Accessories", image: chair },
  { id: 38, name: "External SSD 1TB", price: 8999, category: "Accessories", image: ssd },
  { id: 39, name: "Webcam HD", price: 2999, category: "Accessories", image: webcam },
  { id: 40, name: "Laptop Backpack", price: 1999, category: "Accessories", image: bag }
];

export default products;
