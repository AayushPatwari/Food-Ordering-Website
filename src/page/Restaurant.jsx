import React, { useState, useEffect } from "react";
import Upp from "../components/RestaurantCard/Navbar.jsx";
import res from "../Photos/rest_logo.png";
import Scart from "../Photos/shopping_bag.png";
import veg from "../Photos/veg.jpg";
import nonVeg from "../Photos/Nonveg.jpg";
import { useCart } from "../context/CartContext";
import p1 from "../Photos/Pizza1.avif";
import p2 from "../Photos/pizza2.jpg";
import p3 from "../Photos/minia3.jpg";
import p4 from "../Photos/pizza_paratha.webp";
import p5 from "../Photos/cheese_Valcano.jpg";
import p6 from "../Photos/p7.jpg";
import p7 from "../Photos/pii8.jpg";
import p8 from "../Photos/piiI9.jpg";
import p9 from "../Photos/burger1.png";
import p10 from "../Photos/burger2.png";
import p11 from "../Photos/nburger3.png";
import p12 from "../Photos/nburger4.png";
import p13 from "../Photos/coffee1.png";
import p14 from "../Photos/cold1.png";
import p15 from "../Photos/kfc1.webp";
import p16 from "../Photos/kfc2.jpg";
import p17 from "../Photos/kfc3.webp";
import p18 from "../Photos/kkffcc.webp";
import p19 from "../Photos/ff.jpg";
import p20 from "../Photos/fff.webp";
import p21 from "../Photos/dip.webp";
import p22 from "../Photos/rice.webp";
import p23 from "../Photos/rice1.webp";
import p24 from "../Photos/coldd.jpg";
import p25 from "../Photos/lavacake.webp";
import p26 from "../Photos/roll.webp";
import p27 from "../Photos/patty.webp";
import p28 from "../Photos/burgerking.jpeg";
import p29 from "../Photos/burgerking1.jpeg";
import p30 from "../Photos/fries.jpeg";
import p31 from "../Photos/puff.jpeg";
import p32 from "../Photos/nuggets.jpeg";
import p33 from "../Photos/coldddd.jpeg";
import p34 from "../Photos/icecream.jpeg";
import p35 from "../Photos/sundae.jpeg";
import p36 from "../Photos/burger11.jpeg";
import p37 from "../Photos/haldi1.png";
import p38 from "../Photos/haldi2.png";
import p39 from "../Photos/haldi3.png";
import p40 from "../Photos/haldi4.png";
import p41 from "../Photos/haldi5.png";
import p42 from "../Photos/haldi6.webp";
import p43 from "../Photos/haldi7.webp";
import p44 from "../Photos/haldi8.webp";
import p45 from "../Photos/haldi9.webp";
import p46 from "../Photos/hari1.jpg";
import p47 from "../Photos/hari2.jpg";
import p48 from "../Photos/hari3.jpg";
import p49 from "../Photos/hari4.avif";
import p50 from "../Photos/hari5.jpg";
import p51 from "../Photos/hari6.jpg";
import p52 from "../Photos/hari7.jpeg";
import p53 from "../Photos/hari8.jpeg";
import p54 from "../Photos/hari9.jpg";
import p55 from "../Photos/baskin1.jpg";
import p56 from "../Photos/baskin2.jpg";
import p57 from "../Photos/baskin3.jpg";
import p58 from "../Photos/baskin4.jpg";
import p59 from "../Photos/baskin5.jpg";
import p60 from "../Photos/baskin6.jpg";
import p61 from "../Photos/baskin7.jpg";
import p62 from "../Photos/baskin8.jpg";
import p63 from "../Photos/baskin9.jpg";
import p64 from "../Photos/baskin10.jpg";
import p65 from "../Photos/baskin11.jpg";
import p66 from "../Photos/baskin12.jpg";
import p67 from "../Photos/biryani1.jpeg";
import p68 from "../Photos/biryani2.jpg";
import p69 from "../Photos/biryani3.jpeg";
import p70 from "../Photos/biryani4.jpeg";
import p71 from "../Photos/biryani5.jpg";
import p72 from "../Photos/biryani6.jpeg";
import p73 from "../Photos/biryani7.jpeg";
import p74 from "../Photos/biryani8.jpg";
import p75 from "../Photos/biryani9.jpg";
import p76 from "../Photos/biryani10.jpg";
import p77 from "../Photos/h1.jpg";
import p78 from "../Photos/h2.jpg";
import p79 from "../Photos/h3.jpeg";
import p80 from "../Photos/h4.jpg";
import p81 from "../Photos/h5.jpg";
import p82 from "../Photos/h6.jpg";
import p83 from "../Photos/h7.jpg";
import p84 from "../Photos/h8.jpeg";
import p85 from "../Photos/h9.avif";
import p86 from "../Photos/h10.avif";
import p87 from "../Photos/h11.jpeg";
import p88 from "../Photos/h12.avif";
import { useParams } from "react-router-dom";

const rest = {
  name: "Evening Bites, Delightful Nights",
  rating: 4,
  logo: res,
  Resname: "Foodie Finds",
  cart: Scart,
  search: "Search",
  veg: veg,
  nonVeg: nonVeg,
  v: "Veg Only",
  n: "Non Veg Only",
};

const data = {
  1: [
    {
      photo: p1,
      name: "INDI TANDOORI PANEER",
      primaryDesc: "It is hot. It is spicy",
      secondaryDesc: "Tandoori paneer with capsicum | red paprika | mint mayo.",
      rating: 4,
      type: "veg",
      price: 319,
    },
    {
      photo: p2,
      name: "VEGGIE PARADISE",
      primaryDesc:
        "The awesome foursome! Golden corn, black olives, capsicum, red paprika.",
      secondaryDesc: "",
      rating: 3.5,
      type: "veg",
      price: 269,
    },
    {
      photo: p3,
      name: "CLASSIC",
      primaryDesc:
        "A classic pizza topped with sprinkle of basil and parsley herbs.",
      secondaryDesc: "",
      rating: 4,
      type: "veg",
      price: 49,
    },
    {
      photo: p4,
      name: "CORN N CHEESE PARATHA PIZZA",
      primaryDesc:
        "A crazy fusion like never before. A delicious fusion of corn stuffed paratha and cheesy pizza.. ",
      secondaryDesc: "",
      rating: 4,
      type: "veg",
      price: 199,
    },
    {
      photo: p5,
      name: "CHEESE VOLCANO BBQ CHICKEN",
      primaryDesc:
        "Centre loaded with Molten Cheese & topped with Pepper BBQ Chicken *Contains non-edible container under the Pizza",
      secondaryDesc: "",
      rating: 5,
      type: "nonVeg",
      price: 359,
    },
    {
      photo: p6,
      name: "NON VEG SUPREME",
      primaryDesc: "Bite into supreme delight of Black Olives, Onion, ",
      secondaryDesc:
        "Grilled Mushrooms, Pepper BBQ Chicken, Peri-Peri Chicken, Grilled Chicken Rashers.",
      rating: 4,
      type: "nonVeg",
      price: 399,
    },
    {
      photo: p7,
      name: "PEPPER BARBECUE CHICKEN",
      primaryDesc: "Pepper Barbecue Chicken | Cheese",
      secondaryDesc: "",
      rating: 3,
      type: "nonVeg",
      price: 249,
    },
    {
      photo: p8,
      name: "CHICKEN FIESTA",
      primaryDesc:
        "Grilled Chicken Rashers | Peri-Peri Chicken | Oninon | Capsicum",
      secondaryDesc: "",
      rating: 4,
      type: "nonVeg",
      price: 339,
    },
  ],

  2: [
    {
      photo: p9,
      name: "MEXICAN McALOO TIKKI BURGER",
      primaryDesc:
        "Your favourite McAloo Tikki with a fusion spin with a Chipotle sauce & onions",
      type: "veg",
      price: 75,
      rating: 4,
    },
    {
      photo: p10,
      name: "MEXICAN MCALOO TIKKI DOUBLE PATTY BURGER COMBO",
      primaryDesc:
        "Enjoy the Mexican McAloo Tikki burger with double patty + Fries (M) + Coke (M)",
      type: "veg",
      price: 243,
      rating: 4,
    },
    {
      photo: p11,
      name: "MCSPICY CHICKEN BURGER COMBO",
      primaryDesc:
        "Your favorite McSpicy Chicken Burger + Fries (M) + Drink of your choice",
      type: "nonVeg",
      price: 355,
      rating: 4,
    },
    {
      photo: p12,
      name: "CHICKEN SURPRISE BURGER + Mc CHICKEN BURGER",
      primaryDesc:
        "Enjoy the newly launched Chicken Surprise Burger with the iconic McChicken Burger",
      type: "nonVeg",
      price: 205,
      rating: 4,
    },
    {
      photo: p13,
      name: "CAPPUCCINO COFFEE (S)",
      primaryDesc:
        "A refreshing espresso shot of 100% Arabica beans, topped with steamed milk froth. 236ml",
      type: "veg",
      price: 175,
      rating: 4,
    },
    {
      photo: p14,
      name: "CLASSIC COFFEE REGULAR WITH HAZELNUT",
      primaryDesc:
        "refreshing and delicious beverage that combines the rich, nutty taste of hazelnut with the cool, invigorating essence of cold coffee",
      type: "veg",
      price: 237,
      rating: 4,
    },
  ],

  3: [
    {
      photo: p15,
      name: "INDIAN PANEER ZINGER BURGER",
      primaryDesc: "Relish the Indian paneer zinger",
      type: "nonVeg",
      price: 208.57,
      rating: 4,
    },
    {
      photo: p16,
      name: "GOLD EDITION - CHICKEN ZINGER & FRIES",
      primaryDesc:
        "Relish Our signature zinger dunked in cheese sauce with Reg fries",
      type: "nonVeg",
      price: 299,
      rating: 3,
    },
    {
      photo: p17,
      name: "ALL CHICKEN BOX",
      primaryDesc:
        "A Box with your favorites! Get 1 pc Hot & Crispy, 2 Hot Wings & 1 Chicken Strip at a deal price",
      type: "nonVeg",
      price: 189.52,
      rating: 4,
    },
    {
      photo: p18,
      name: "TANDOORI ZINGER BOX",
      primaryDesc:
        "A deal for Tandoori lovers : Get 1 Tandoori Zinger, 2 Hot Wings, 1 Veg Patty & 1 Pepsi 475ml",
      type: "nonVeg",
      price: 339.04,
      rating: 4,
    },
    {
      photo: p20,
      name: "4PC HOT WINGS",
      primaryDesc:
        "Snack on the 4 pc Chicken Hot Wings Snack with your KFC Meal",
      type: "nonVeg",
      price: 179.04,
      rating: 4,
    },
    {
      photo: p19,
      name: "GOLD EDITION REG FRIES",
      primaryDesc: "Enjoy our Reg fries dipped in cheesy sauce",
      type: "veg",
      price: 129,
      rating: 4,
    },
    {
      photo: p21,
      name: "NASHVILLE HOT PEPPER DIP-20GM",
      primaryDesc: "Try KFC Signature Dip",
      type: "veg",
      price: 28.57,
    },
    {
      photo: p22,
      name: "PLAIN RICE BOWLZ",
      primaryDesc:
        "Aromatic Plain Rice- perfect go along to make a wholesome meal!",
      type: "veg",
      price: 139.04,
    },
    {
      photo: p23,
      name: "VEG RICE BOWLZ",
      primaryDesc:
        "Rice Bowlz Attack!- Grab this aromatic Rice Bowlz with gravy now!",
      type: "veg",
      price: 199.04,
    },
    {
      photo: p24,
      name: "RIZZ FIZZ",
      primaryDesc:
        "Sip the Epic! Refreshing and Tangy Cooler with an exciting Boba Twist!",
      type: "veg",
      price: 129,
    },
    {
      photo: p25,
      name: "CHOCO LAVA CAKE",
      primaryDesc:
        "Chocolate Goodness! Soft chocolate cake with lava oozing center",
      type: "veg",
      price: 108.57,
    },
    {
      photo: p26,
      name: "VEG ROLL MEAL",
      primaryDesc:
        "Deal meal of 2 Veg Rolls, Large Fries and a Pepsi PET 475ml",
      type: "veg",
      price: 399.04,
    },
    {
      photo: p27,
      name: "2 PC VEG PATTY",
      primaryDesc: "Delicious, crispy, veg add-on",
      type: "veg",
      price: 153.23,
    },
  ],

  8: [
    {
      photo: p28,
      name: "CRUNCHY CHICKEN TACO MEAL (REG)",
      primaryDesc:
        "Crunchy Taco Shell With Chicken Patty, Veggies And Spicy Sauce Served With Crispy Fries & Coke.",
      secondaryDesc:
        "Qty: 249 Gms, 450 ML| Kcal: 784.6 | Carbs 522.2 Gms| Sugar: 54.9 Gms| Fat: 30.4 Gms| Saturated fat: 12.3 Gms| Protein: 11 Gms| Sodium: 1092.7 Mg Contains: Gluten, Soybean, Milk",
      type: "nonVeg",
      price: 251,
      rating: 4,
    },
    {
      photo: p29,
      name: "KOREAN SPICY CHICKEN BURGER",
      primaryDesc:
        "Crunchy Juicy whole muscle chicken patty dunked in hot and sweet Korean glaze with Korean sesame mayo in premium Brioche buns for authentic Korean flavours.",
      secondaryDesc:
        "Qty: 227 Gms| Kcal: 607.27 | Carbs 55.14 Gms| Sugar: 31.59 Gms| Fat: 31.59 Gms| Saturated fat: 11.58 Gms| Protein: 25.58 Gms| Sodium: 1793.87 Mg Contains: Gluten, Soybean , Milk",
      type: "nonVeg",
      price: 219,
      rating: 3,
    },
    {
      photo: p30,
      name: "KOREAN SPICY FRIES",
      primaryDesc: "Cheesy Fries with hot and sweet Korean glaze.",
      secondaryDesc:
        "Qty: 174 Gms| Kcal: 496.70 | Carbs 53.57 Gms| Sugar: 10.88 Gms| Fat: 28.29 Gms| Saturated fat: 10.14 Gms| Protein: 6.94 Gms| Sodium: 1469.93 Mg Contains: Gluten, Soybean , Milk , Sesame seeds",
      type: "veg",
      price: 149,
      rating: 4,
    },
    {
      photo: p31,
      name: "BK VEG PIZZA PUFF",
      primaryDesc:
        "Crispy savoury pastry with a filling of tomato sauce with corn, carrots, bell peppers, peas and mozzarella. Caution: Served Hot.",
      type: "veg",
      price: 39,
      rating: 4,
    },
    {
      photo: p32,
      name: "(4PCS) CRUNCHY CHICKEN NUGGETS",
      primaryDesc:
        "Tender Juicy Crunchy Chicken Nuggets fried to golden brown perfection",
      type: "nonVeg",
      price: 79,
      rating: 4,
    },
    {
      photo: p33,
      name: "CHOCOLATE THICK SHAKE",
      primaryDesc: "Our signature chocolate thick shake.",
      type: "veg",
      price: 189,
      rating: 4,
    },
    {
      photo: p34,
      name: "CHOCO DIP SOFTIE",
      primaryDesc: "Ice cream dipped in chocolate.",
      secondaryDesc: "214.5 Kcal",
      type: "veg",
      price: 50,
      rating: 4,
    },
    {
      photo: p35,
      name: "MANGO SUNDAE",
      primaryDesc: "Ice cream served with mango puree.",
      secondaryDesc: "116.3 Kcal",
      type: "veg",
      price: 45,
      rating: 4,
    },
    {
      photo: p36,
      name: "KOREAN SPICY  CHICKEN MEAL FOR 1",
      type: "nonVeg",
      price: 477,
      rating: 4,
    },
  ],

  5: [
    {
      photo: p37,
      name: "KAJU KATLI",
      primaryDesc:
        "If you love the taste of cashew nuts, then you simply cannot miss Haldiram's Kaju Katli - the ultimate blend of cashews, sugar, cardamom powder, and thick milk. . Made with the highest quality of ingredients and prepared with precision, Haldiram's kaju katli is a delicacy that is sure to satisfy your taste buds . Elegantly presented in our signature packaging, Haldiram's kaju katli is a thoughtful gift for your loved ones.",
      type: "veg",
      price: 625,
      rating: 4,
    },
    {
      photo: p38,
      name: "KESAR GUJIA",
      primaryDesc:
        "Sugar, Refined Wheat Flour (Maida) (22.36%) Milk Solids, Ghee, Almonds (2.34%), Pistachio (0.42%), Cardamom, Colour & Saffaron (0.006%).",
      secondaryDesc:
        "Experience the delicious flavors of classic Indian desserts through Haldiram's genuine Kesar Gujiya. Made from the finest ingredients like desi ghee, milk solids, and nuts, this delectable dessert promises to satisfy your cravings. Delight your taste buds with the perfect blend of sweetness and richness with Haldiram's Kesar Gujiya.",
      type: "veg",
      price: 545,
      rating: 4,
    },
    {
      photo: p39,
      name: "CHANA DRY FRUIT BURFI",
      primaryDesc:
        "Bengal Gram Flour, Sugar, Almond & Clearified Butter (Ghee).",
      secondaryDesc:
        "Haldirams Chana Dry Fruit Burfi is a delicious Indian sweet with the goodness of chana flour and richness of dry fruits. To add the delightful crunch, chopped almonds, cashews, pistachios, and raisins are used in the making of this burfi. It is a perfect combination of flavors and textures. Haldiram's Chana Dry Fruit Burfi is a popular choice during festive occasions, celebrations, or as a sweet treat to satisfy your cravings.",
      type: "veg",
      price: 820,
      rating: 4,
    },
    {
      photo: p40,
      name: "DRY FRUIT ATTA LADOO",
      primaryDesc:
        "Whole wheat flour(atta), sugar(25%), clarified butter (ghee), acacia gum (INS 414),almond & greeen cardamom powder.",
      secondaryDesc:
        "Bringing warmth and nostalgia in every bite, our atta ladoo allows you to experience wholesome goodness. Prepared with nutritious whole wheat flour (atta) roasted in clarified butter (ghee) and sweetened with 25% sugar, our atta ladoos offer a melt-in-mouth experience. Enriched with the crunch of almonds and the subtle aroma of green cardamom, each bite is a delightful blend of flavor and texture. Acacia gum (INS 414) makes our ladoos delicious and nourishing. Our atta ladoos are available in 200g and 400g packs and are perfect for celebrations and everyday indulgence.",
      type: "veg",
      price: 479,
      rating: 4,
    },
    {
      photo: p41,
      name: "WHITE RASBHARI",
      primaryDesc:
        "Green Gram Flour, Black Gram Flour, Edible Vegetable Fat, Iodized Salt, Cumin Seeds, Dehydrated Green Chilli, Asafoetida, Raising agent [INS 500 (ii)], and Acidity regulator (INS 296).",
      secondaryDesc:
        "Haldiram White Rasbhari is a delicious and popular Indian sweet made with cottage cheese dumplings in a rose and cardamom flavored sugar syrup. It is a popular sweet in North India, and is often served during festivals and special occasions. The cottage cheese in White Rasbhari gives it a soft and spongy texture, while the rose and cardamom flavor adds a delicate and aromatic flavor. The sugar syrup is sweet but not too sweet, and helps to balance out the flavors. Haldiram White Rasbhari is a delicious and refreshing sweet that is sure to please your taste buds.",
      type: "veg",
      price: 225,
      rating: 4,
    },
    {
      photo: p42,
      name: "KHARI METHI PUFF",
      primaryDesc:
        "Ghee Lilly Margrin, Maida, Methi Patta, Milk Tetra Pack Fcm, Oil Refined Cotton Seed Loose, PowderGluten, Salt.",
      secondaryDesc:
        "Haldiram's Methi Puff is a savory and flaky snack that highlights the distinct flavor of fenugreek leaves (methi). These puffs are crafted with precision, combining a crispy pastry shell with a flavorful and aromatic filling, resulting in a delightful snacking experience. The puff pastry shell is expertly baked to perfection, achieving a light and airy texture that complements the savory filling. Inside, the filling is made with fenugreek leaves, spices, and other ingredients that create a harmonious blend of flavors. Haldiram's Methi Puff offers a unique taste profile with the earthy and slightly bitter notes of fenugreek leaves. The combination of the crispy pastry and the flavorful filling creates a satisfying contrast of textures.Enjoy Haldiram's Methi Puff as a savory snack or as an accompaniment to tea or coffee. These puffs are perfect for satisfying your cravings in between meals or for sharing with friends and family during gatherings.",
      type: "veg",
      price: 80,
      rating: 4,
    },
    {
      photo: p43,
      name: "COOKIES HEAVEN KAJU PISTA",
      primaryDesc:
        "Sugar,Meetha Soda,Powder Baking,Dextrose Monohydrate,Kaju ,KPISTA MOTA (Irani),Ghee Biscuit Margin,Maida,Invert Sugar Pg 80,Powder Vanilla,Butter Unsalted.",
      secondaryDesc:
        "Haldiram's Kaju Pista Cookies are delectable treats that showcase the luxurious combination of cashews (kaju) and pistachios (pista). These cookies are crafted with a perfect blend of buttery goodness and the richness of these premium nuts, creating a truly indulgent snacking experience. With a delicate and crumbly texture, Haldiram's Kaju Pista Cookies offer a delightful melt-in-your-mouth sensation. The generous inclusion of cashews and pistachios adds a delightful crunch and a distinct nutty flavor that elevates the cookie's taste. These cookies are a perfect choice for nut lovers seeking a decadent treat. The combination of buttery goodness and the natural flavors of cashews and pistachios creates a harmonious blend that is both comforting and irresistible.",
      type: "veg",
      price: 110,
      rating: 4,
    },
    {
      photo: p44,
      name: "ROLL POLE CHOCO DROOL",
      primaryDesc:
        "Sugar, Wheat Flour (Maida), Refined Palm Oil, Cocoa Solids, Dextrose, Milk Solids, Starch, Emulsifier (322) and Edible common Salt.",
      secondaryDesc:
        "Haldiram Role Pole Choco Drool is a delicious and refreshing Indian snack made with chocolate flavored wafer Roles. It is a popular snack in India, and is often enjoyed as a dessert or a light snack. The wafer Roles in Role Pole Choco are crispy and light, while the chocolate flavor is rich and creamy. The snack is also coated in a thin layer of sugar, which adds a bit of sweetness and crunch. Haldiram Role Pole Choco Drool is a delicious and easy-to-eat snack that is sure to please your taste buds. It is a great treat to enjoy on its own, or it can be served with a cup of tea or coffee.",
      type: "veg",
      price: 100,
      rating: 4,
    },
    {
      photo: p45,
      name: "SALTED & ROASTED CASHEWS",
      primaryDesc:
        "Indulge in the irresistible crunch of premium salted and roasted cashews- a treat that balances the rich, buttery flavor with the perfect touch of salt. Each cashew is roasted perfectly to a golden hue, bringing out its natural sweetness and enhancing its delightful crunch.",
      type: "veg",
      price: 738,
      rating: 4,
    },
  ],

  4: [
    {
      photo: p46,
      name: "MOTICHOOR LADDOO",
      primaryDesc:
        "Sweet, melt-in-mouth orange-hued balls made of tiny gram flour pearls.",
      type: "veg",
      price: 206,
      rating: 4,
    },
    {
      photo: p47,
      name: "HARILAL JAMUN",
      primaryDesc:
        "Soft and juicy Gulab Jamuns soaked in fragrant sugar syrup, served fresh on a white plate. A classic Indian dessert perfect for any sweet craving.",
      type: "veg",
      price: 255,
      rating: 4,
    },
    {
      photo: p48,
      name: "PATISA",
      primaryDesc:
        "Patisa, also known as besan barfi, is a traditional Indian sweet made from gram flour, sugar, and ghee, often garnished with nuts like almonds and pistachios.",
      type: "veg",
      price: 207,
      rating: 4,
    },
    {
      photo: p49,
      name: "Chena Toast",
      primaryDesc:
        "A delicious Bengali sweet made from fresh chena (paneer) toasted and soaked in sugar syrup. Soft, juicy, and lightly caramelized for a rich and satisfying bite.",
      type: "veg",
      price: 195,
      rating: 4,
    },
    {
      photo: p50,
      name: "DESHI GHEE KAJU DALMOT (250 gm)",
      primaryDesc:
        "A crunchy, flavorful blend of fried noodles, nuts, and spices topped with cashews. Harilal Deshi Ghee Kaju Dalmot is a savory snack with a rich Indian twist.",
      type: "veg",
      price: 200,
      rating: 4,
    },
    {
      photo: p51,
      name: "MINI BHAKAD WADI (400g) /Pkt",
      primaryDesc:
        "Mini Bhakad Wadi are crispy, spiral-shaped snacks made from a blend of flour and spices, often enjoyed as a savory treat.",
      type: "veg",
      price: 171,
      rating: 4,
    },
    {
      photo: p52,
      name: "MIX CHAAT",
      primaryDesc:
        "Mix Chaat is a vibrant Indian street food dish combining crispy papdi, cooked legumes, diced vegetables, and tangy chutneys, topped with yogurt and a sprinkle of spices.",
      secondaryDesc:
        "This delicious dish offers a delightful combination of textures and flavors, making it a favorite among snack enthusiasts.",
      type: "veg",
      price: 160,
      rating: 4,
    },
    {
      photo: p53,
      name: "RAJ KACHODI",
      primaryDesc:
        "Raj Kachodi is a popular Indian street snack, featuring a crispy, fried dough shell filled with a tangy mixture of potatoes and spices, topped with yogurt, chutneys, and a garnish of pomegranate and sev.",
      secondaryDesc:
        "This delicious dish offers a delightful combination of textures and flavors, making it a favorite among snack enthusiasts.",
      type: "veg",
      price: 160,
      rating: 4,
    },
    {
      photo: p54,
      name: "ACHARI MATTHI (400g) /Pkt",
      primaryDesc:
        "Achari Mathri is a savory Indian snack, typically made from wheat flour and flavored with spices reminiscent of pickles, adding a unique tanginess.",
      type: "veg",
      price: 170,
      rating: 4,
    },
  ],

  9: [
    {
      photo: p55,
      name: "MISSISSIPPI MUD ICE CREAM",
      primaryDesc:
        "Delectable chocolate fudge and ice cream, married by a fudge ribbon and sprinkled with brownie pieces. We've tripled up on chocolate with this Mississippi Mud flavour! Chocolate overload anyone?",
      type: "veg",
      price: 105,
      rating: 4,
    },
    {
      photo: p56,
      name: "GOLD MEDAL RIBBON ICE CREAM",
      primaryDesc:
        "A heavenly medley of vanilla and chocolate, embraced by a caramel ribbon. This vanilla and chocolate combo is our dream team! A thick, deep caramel ribbon intertwines the two flavours together in perfection.",
      type: "veg",
      price: 105,
      rating: 4,
    },
    {
      photo: p57,
      name: "UNICORN SUNDAE",
      primaryDesc:
        "Chocolate unicorn toppers with multicolored sprinkles on your choice of ice cream. There's magic in every bite",
      type: "veg",
      price: 190,
      rating: 4,
    },
    {
      photo: p58,
      name: "PRINCESS SUNDAE",
      primaryDesc:
        "Your favourite scoop turned into a charming and noble princess.",
      secondaryDesc: "Your fairytale begins here!",
      type: "veg",
      price: 190,
      rating: 4,
    },
    {
      photo: p59,
      name: "SALTED CARAMEL CRUNCH GELATO",
      primaryDesc:
        "Silky Salted Caramel Gelato loaded with golden, crunchy honeycomb pieces. Crafted the Italian Way",
      type: "veg",
      price: 115,
      rating: 4,
    },
    {
      photo: p60,
      name: "MANGO & CREAM GELATO SUNDAE",
      primaryDesc:
        "Italian Mango & Cream Gelato with mango compote, angel cake cubes, decadent sauces, perfected with a chocolate coated waffle crisp",
      secondaryDesc: "Your fairytale begins here!",
      type: "veg",
      price: 195,
      rating: 4,
    },
    {
      photo: p61,
      name: "BLACK FOREST ICE CREAM CAKE",
      primaryDesc:
        "A classic yet everyone's favourite. Layers of black forest ice cream with chocolate sponge cake, topped with dark chocolate shavings and sweet cherries.",
      secondaryDesc: " Do invite it to your next party!",
      type: "veg",
      price: 643.22,
      rating: 4,
    },
    {
      photo: p62,
      name: "SPLISH SPLASH ICE CREAM",
      primaryDesc:
        "Celestial ice cream with a dark blue raspberry and light blueberry embrace. This delectable blue raspberry and blueberry ice cream scoop with leave you feeling blue.",
      secondaryDesc: "The right kind of blue! (Contains Milk).",
      type: "veg",
      price: 85,
      rating: 4,
    },
    {
      photo: p63,
      name: "COOKIES 'N CREAM ICE CREAM",
      primaryDesc:
        "Classic Vanilla ice cream loaded with sweet Oreo cookie crumble.",
      secondaryDesc: "Classic never goes out of style!",
      type: "veg",
      price: 105,
      rating: 4,
    },
    {
      photo: p64,
      name: "BROWNIE A LA MODE",
      primaryDesc:
        "When brownies are the answer, anyone seldom cares what the question is! Meet our chocolicious combination of Three Cheers Chocolate and Chocolate ice cream on a delicious brownie cake, topped off with hot fudge sauce and whipped cream. Decadence, indeed!",
      type: "veg",
      price: 350,
      rating: 4,
    },
    {
      photo: p65,
      name: "HAZELNUT ROCHER ICE CREAM ROCKS",
      primaryDesc:
        "16 creamy Bite-Sized Vanilla Ice Cream Coated with hazelnut flavored chocolate, roasted hazelnut pieces and wheat crispies Pop the Rock!",
      type: "veg",
      price: 283.9,
      rating: 4,
    },
    {
      photo: p66,
      name: "VARIETY PACK",
      primaryDesc:
        "The Variety Pack is a delightful assortment of 6 small ice cream scoops of your choice, perfect for sharing with friends and family.",
      secondaryDesc: "Share the scoops. Share the happyness!",
      type: "veg",
      price: 529,
      rating: 3,
    },
  ],
  7: [
    {
      photo: p67,
      name: "VEG HYDERABADI BIRYANI [1/2 Kg]",
      primaryDesc:
        "[Serves 1-2] Fresh vegetables are marinated in a mixture of freshly ground BBK spices & layered with long grain basmati rice in the handi and slow cooked in the sealed handi. [Available in 1/2 Kg & 1 Kg]",
      type: "veg",
      price: 389,
      rating: 4,
    },
    {
      photo: p68,
      name: "[1 Kg] PANEER HYDERABADI DUM BIRYANI",
      primaryDesc:
        "[Serves 2-3] Fresh Paneer pieces marinated in freshly ground BBK spices and layered with premium long grain rice & Dum cooked in a sealed handi. This paneer dum biryani that everyone in the family can agree on.",
      type: "veg",
      price: 759,
      rating: 4,
    },
    {
      photo: p69,
      name: "PESHAWARI CHOLE BIRYANI [1/2 Kg]",
      primaryDesc:
        "[Serves 1-2] Traditional Peshwari chole, paneer cubes & cashew nut with freshly ground BBK spices & layered with long grain basmati rice in the handi and slow-cooked in the sealed handi. A must-try for vegetarians. Served with Burani Raita. [1/2kg serves 1-2]",
      type: "veg",
      price: 439,
      rating: 4,
    },
    {
      photo: p70,
      name: "KATHAL HYDERABADI DUM BIRYANI [1/2 Kg]",
      primaryDesc:
        "[Serves 1-2] Fresh kathal [Jackfruit] pieces are marinated in a mixture of freshly ground BBK spices and layered with long grain basmati rice in the handi and slow-cooked in the sealed handi. [Available in 1/2 Kg & 1 Kg]",
      type: "veg",
      price: 449,
      rating: 4,
    },
    {
      photo: p71,
      name: "CHICKEN HYDERABADI DUM BIRYANI [1/2 Kg] [2 Pcs]",
      primaryDesc:
        "[2 pcs] Fresh Chicken is marinated in a mixture of freshly ground BBK spices & layered with long grain basmati rice in the handi and slow-cooked in the sealed handi.",
      type: "nonVeg",
      price: 399,
      rating: 4,
    },
    {
      photo: p72,
      name: "CHICKEN 65 BIRYANI [1 Kg]",
      primaryDesc:
        "[Serves 2-3] Spicy and tangy flavors of Chicken 65 marinated in a mixture of freshly ground BBK spices & layered with long grain basmati rice in the handi and slow cooked in the sealed handi.",
      type: "nonVeg",
      price: 799,
      rating: 4,
    },
    {
      photo: p73,
      name: "EGG HYDERABADI DUM BIRYANI [1/2 Kg]",
      primaryDesc:
        "[Serves 1-2] 1/2 Kg contains boiled eggs which are marinated in a mixture of freshly ground BBK spices & layered with long grain basmati rice in the handi and slow-cooked in the sealed handi. [Available in 1/2 Kg & 1 Kg]",
      type: "nonVeg",
      price: 389,
      rating: 4,
    },
    {
      photo: p74,
      name: "MUTTON HYDERABADI DUM BIRYANI [1/2 Kg] [4 Pcs]",
      primaryDesc:
        "[Serves 1-2] [4pcs] Fresh mutton marinated in a mixture of freshly ground BBK spices.",
      type: "nonVeg",
      price: 749,
      rating: 4,
    },
    {
      photo: p75,
      name: "PANEER BIRYANI COMBO",
      primaryDesc:
        "Paneer Hyderabadi Biryani [1/2 Kg]+ Choice of Veg Galouti Kebab/ Crispy Corn Sticks + 2 Thums Up [250 ml]",
      type: "veg",
      price: 738,
      rating: 4,
    },
    {
      photo: p76,
      name: "MUTTON BIRYANI COMBO",
      primaryDesc:
        "Mutton Hyderabadi Biryani [1/2 Kg] [4 Pcs] + Choice of chicken 65/ Tandoori chicken half + 2 Thums Up [250 ml]",
      type: "nonVeg",
      price: 1038,
      rating: 4,
    },
  ],
  6: [
    {
      photo: p77,
      name: "CHOCOLATE FLEX EXOTIC CAKES",
      primaryDesc:
        "A cake flavored with melted chocolate, coca powder and vanilla cream and fudge sauce.",
      type: "veg",
      price: 480,
      rating: 4,
    },
    {
      photo: p78,
      name: "OREOKITKAT",
      primaryDesc:
        "combination of the kit kat and Rocher with layer chocolate and multi layer chocolate.",
      type: "veg",
      price: 599,
      rating: 4,
    },
    {
      photo: p79,
      name: "CHOCOLATE VANILLA CAKE",
      primaryDesc:
        "made with rich velvety chocolate and sweet, creamy vanilla.",
      type: "veg",
      price: 449,
      rating: 4,
    },
    {
      photo: p80,
      name: "BLUEBERRY CAKE",
      primaryDesc:
        "[Contain Dairy] [Contains Cereals Containing Gluten] [Contains Soya] [Contains Sunflower Oil] [Contains Synthetic and Color Agent].",
      type: "veg",
      price: 445,
      rating: 4,
    },
    {
      photo: p81,
      name: "RED VELVET CAKE",
      primaryDesc:
        "Calories: 303 kcal] [Contain Dairy] [Contains Cereals Containing Gluten] [Contains Soya] [Contains Sunflower Oil] [Contains Synthetic and Color Agent].",
      type: "veg",
      price: 650,
      rating: 4,
    },
    {
      photo: p82,
      name: "RASMALAI",
      primaryDesc:
        "[Contain Dairy] [Contains Cereals Containing Gluten] [Contains Soya] [Contains Sunflower Oil] [Contains Synthetic and Color Agent].",
      type: "veg",
      price: 899,
      rating: 4,
    },
    {
      photo: p83,
      name: "BELGIAN CHOCOLATE CAKE",
      primaryDesc:
        "[Contain Dairy] [Contains Cereals Containing Gluten] [Contains Soya] [Contains Sunflower Oil] [Contains Synthetic and Color Agent].",
      type: "veg",
      price: 499,
      rating: 4,
    },
    {
      photo: p84,
      name: "GOLDEN DRIP",
      primaryDesc:
        "Adorned with a shimmering gold drip and topped with delightful accents.",
      type: "veg",
      price: 744,
      rating: 3,
    },
    {
      photo: p85,
      name: "BUTTERSCOTCH PASTRY",
      primaryDesc:
        "Delight in the sweet and buttery indulgence of our Butterscotch Pastry, a delectable treat featuring layers of fluffy pastry filled with smooth butterscotch cream, topped with a drizzle of luscious caramel sauce, creating a heavenly dessert that will satisfy your cravings for rich and creamy flavors.",
      type: "veg",
      price: 105,
      rating: 4,
    },
    {
      photo: p86,
      name: "CHOCO CHIPS PASTRY",
      primaryDesc:
        "Savor the delightful combination of soft and buttery pastry adorned with an abundance of chocolate chips in our Choco Chips Pastry.",
      type: "veg",
      price: 129,
      rating: 4,
    },
    {
      photo: p87,
      name: "CHOCOLATE FANTASY PASTRY",
      primaryDesc:
        "Experience pure cocoa enchantment with our chocolate fantasy pastry. Delicate layers of pastry embrace a rich, velvety chocolate filling, creating a symphony of indulgence. Each bite is a journey into a world where flaky perfection meets the decadence of chocolate, offering a truly divine pastry experience. Savor the fantasy.",
      type: "veg",
      price: 119,
      rating: 3,
    },
    {
      photo: p88,
      name: "PINEAPPLE PASTRY",
      primaryDesc:
        "Delight in a taste of tropical paradise with our Pineapple Pastry, a light and fluffy pastry filled with layers of creamy pineapple filling, offering a burst of sweet and tangy flavors that will transport you to sunny shores with every delightful bite.",
      type: "veg",
      price: 105,
      rating: 4,
    },
  ],
};

export default function Restaurant() {
  const { id } = useParams();
  const [filteredData, setFilteredData] = useState(data[id]);
  const { addToCart, setRestaurant } = useCart();

  // Set restaurant name when component mounts
  useEffect(() => {
    setRestaurant(rest.Resname);
  }, [setRestaurant]);

  const handleFilter = (e, type) => {
    e.preventDefault();
    const filtered = data[id].filter((item) => item.type === type);
    setFilteredData(filtered);
  };

  const handleShowAll = (e) => {
    if(e) e.preventDefault();
    setFilteredData(data[id]);
  }

  const handleFilterRating = (e) => {
    e.preventDefault();
    const filterRating = filteredData.filter(
      (restaurant) => restaurant.rating > 3
    );
    setFilteredData(filterRating);
  };

  const [searchItem, setSearchItem] = useState("");

  const handleSearch = (event) => {
    event.preventDefault();
    const term = event.target.value.toLowerCase();
    setSearchItem(term);

    const searchResults = data[id].filter((item) =>
      item.name.toLowerCase().includes(term)
    );
    setFilteredData(searchResults);
  };

    const [itemCounts, setItemCounts] = useState({});

  const increase = (itemId) => {
    setItemCounts(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const decrease = (itemId) => {
    setItemCounts(prev => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0)
    }));
  };

  const handleAddToCart = (item, index) => {
    const quantity = itemCounts[index] || 1;
    addToCart({
      ...item,
      id: `${id}-${index}`,
      quantity: quantity,
    });
    // Reset count after adding to cart
    setItemCounts(prev => ({
      ...prev,
      [index]: 0
    }));
  };

  return (
    <>
      <Upp
        name={rest.name}
        rating={rest.rating}
        logo={rest.logo}
        cart={rest.cart}
        Resname={rest.Resname}
        search={rest.search}
        veg={rest.veg}
        nonveg={rest.nonVeg}
        v={rest.v}
        n={rest.n}
        handleFilterVeg={(e) => handleFilter(e, "veg")}
        handleFilternonVeg={(e) => handleFilter(e, "nonVeg")}
        handleShowAll={handleShowAll}
        handleFilterRating={handleFilterRating}
        handleSearch={handleSearch}
        searchItem={searchItem}
      />

      <div className="card-wrapper">
        {filteredData.map((props, index) => (
          <div className="flexbox" key={props.id || index}>
            <img src={props.photo} alt="pizza" className="img1" />
            <div className="text-content">
              <div className="title-row">
                {props.type && (
                  <img
                    src={props.type === "veg" ? rest.veg : rest.nonVeg}
                    alt={props.type}
                    className={
                      props.type === "veg" ? "veg-icon" : "nonveg-icon"
                    }
                  />
                )}
                <span className="title-text">
                  <strong>{props.name}</strong>
                </span>
              </div>
              <div className="desc">
                {props.primaryDesc}
                <br />
                {props.secondaryDesc}
                <form style={{ marginTop: "10px", fontSize: "20px" }}>
                  ₹<strong>{props.price}</strong>
                </form>
              </div>
              <p className="star">
                {typeof props.rating === "number"
                  ? "★".repeat(props.rating)
                  : props.rating}
              </p>
            </div>
            <div className="gap">
              <button onClick={() => decrease(index)}>-</button>
              <span className="counter">{itemCounts[index] || 0}</span>
              <button onClick={() => increase(index)}>+</button>
              <button 
                className="add-to-cart" 
                onClick={() => handleAddToCart(props, index)}
                disabled={!itemCounts[index] || itemCounts[index] <= 0}
                style={{
                  opacity: (!itemCounts[index] || itemCounts[index] <= 0) ? 0.5 : 1,
                  cursor: (!itemCounts[index] || itemCounts[index] <= 0) ? 'not-allowed' : 'pointer'
                }}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

