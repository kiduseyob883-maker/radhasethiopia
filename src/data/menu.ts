// Auto-generated from https://public.takeaseat.io official menu API.
export type MenuPrice = { size: string; price: string };
export type MenuItem = { name: string; description: string; image: string; prices: MenuPrice[]; featured?: boolean };
export type MenuCategory = { name: string; items: MenuItem[] };

export const DRINK_CATEGORIES = new Set<string>([
  "Beer","Cocktails","Shots","Wine","Whisky","Rum","Gin","Vodka","Champagne"
]);

export const menu: MenuCategory[] = [
  {
    "name": "Soups — Vegetarian",
    "items": [
      {
        "name": "Tomato Soup",
        "description": "A smooth and creamy blend of ripe tomatoes, herbs and a touch of cream-reach, comforting, and elegantly simple.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/Tomato%20bisque.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449"
          }
        ]
      },
      {
        "name": "Sweet Corn Soup",
        "description": "A Velvety Soup made with tender corn Kernels ,delicate spices, and a hint of cream-light, slightly sweet, and heartwarming.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/sweet%20corn%20soup.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449"
          }
        ]
      },
      {
        "name": "Hot and Sour Soup",
        "description": "A bold, tangy broth brimming with vegetables, spices and a touch of heat-perfectly balanced to awaken the senses'",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/hot%20and%20sour%20soup.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449"
          }
        ]
      },
      {
        "name": "Veg Manchow Soup",
        "description": "A spicy Indo-chinese soup packed with crunchy vegetables, bold flavors, and crispy noodles-fiery, savory and irresistibly satisfying.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20manchow%20soup.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449"
          }
        ]
      }
    ]
  },
  {
    "name": "Soups — Non-Vegetarian",
    "items": [
      {
        "name": "Chicken Hot & Sour Soup",
        "description": "A zesty fusion of shredded chicken, bold spices, and tangy notes— fiery, savory, and packed with invigorating warmth.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/cheaken%20hot%20and%20sour.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Chicken Manchow Soup",
        "description": "A spicy, savory Indo-Chinese broth loaded with shredded chicken,  crunchy veggies, and crispy noodles—bold, aromatic, and irresistibly hearty.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chikean%20machow%20soup.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Salads",
    "items": [
      {
        "name": "Assorted Green Salad",
        "description": "A crisp mix of garden-fresh greens, accented with herbs and  a light dressing—wholesome, vibrant, and revitalizing.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/assorted%20green%20salad.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Chaat & Pakoda",
    "items": [
      {
        "name": "Samosa (2 Pieces)",
        "description": "Crispy golden pastry filled with spiced potatoes and  peas—savory, flaky, and bursting with flavor in every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/samosa.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 249.00"
          }
        ]
      },
      {
        "name": "Alu Bonda (6 Pieces)",
        "description": "Golden-fried potato dumplings spiced with aromatic herbs and  encased in a crispy gram flour shell—warm, hearty, and irresistibly crunchy.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/alu%20bonda.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449.00"
          }
        ]
      },
      {
        "name": "Onion Pakoda / Bhajia",
        "description": "Thin onion slices dipped in spiced gram flour batter and  deep-fried to crispy perfection—crunchy, and aromatic",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/onion%20pakoda.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Paneer Pakoda",
        "description": "Paneer cubes wrapped in a spiced gram flour batter,  deep-fried to golden perfection—crispy on the outside,  tender and richly seasoned within.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/paner%20pakoda.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Mix Veg Pakoda",
        "description": "Fresh vegetables dipped in spiced gram flour batter and  deep-fried—crispy, colorful, and bursting with bold flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mix%20veg%20pakoda.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 549.00"
          }
        ]
      },
      {
        "name": "Samosa Chat",
        "description": "Crushed samosas layered with tangy chutneys, creamy yogurt,  and aromatic spices—crispy, juicy, and bursting.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/samosa%20chat.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Pani Puri",
        "description": "Crispy hollow puris filled with spicy mashed potatoes and  chilled tangy mint water—bursting with bold flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/pani%20puri.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Dahi Puri",
        "description": "Crispy puris filled with spiced potatoes and topped with cool yogurt,  sweet-and-tangy chutneys, and aromatic spices—crunchy, creamy",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/dahi%20puri.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Vado Pav",
        "description": "Spicy mashed potato fritter tucked in a soft bun, layered with  garlic chutney and fried green chili—fiery, hearty, and  Mumbai’s iconic street bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/vado%20pav.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Chat Platter",
        "description": "Alu Tikki 1, Corn Tikki 1, Mini Bread Pakoda 1, Corn Chat, Samosa 1, Alu Bonda 1",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1199"
          }
        ]
      },
      {
        "name": "Corn Chat",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 649"
          }
        ]
      },
      {
        "name": "Alu Tikki",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 549"
          }
        ]
      },
      {
        "name": "Corn Tikki",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 649"
          }
        ]
      },
      {
        "name": "paneer popcorn",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 699"
          }
        ]
      },
      {
        "name": "Mini Bread Pakoda",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 549"
          }
        ]
      }
    ]
  },
  {
    "name": "Veg Tandoori Starters",
    "items": [
      {
        "name": "Roasted Papad",
        "description": "Delicately roasted lentil wafers, crisped over open flame  light, smoky, and seasoned with a hint of spice.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/rosted%20papad.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 249.00"
          }
        ]
      },
      {
        "name": "Masala Papad",
        "description": "Crispy roasted lentil wafers topped with a zesty mix of onions,  tomatoes, chilies, and spices—crunchy, tangy, and bursting with savory heat.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/masala%20papad%20%282%29.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 299.00"
          }
        ]
      },
      {
        "name": "Peanut Masala",
        "description": "Crunchy peanuts tossed with onions, tomatoes, green chilies,  lemon juice, and spices—zesty, nutty, and full of street-style bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/peanut%20masala.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Dahi Kebab",
        "description": "Delicate patties made from thick hung yogurt, mashed potatoes,  and mild spices—soft inside, gently crisped outside, and infused with a subtle tang.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/dahi%20kebeb.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Hara Bhara Kebab",
        "description": "Wholesome patties made from spinach, green peas, potatoes, and  aromatic spices—vibrant green, mildly spiced, and pan-seared.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/hara%20bhara%20kabab.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Paneer Malai Tikka",
        "description": "Succulent paneer cubes marinated in rich cream, yogurt, cashew paste, and  gentle spices—grilled until lightly charred for a melt-in-the-mouth texture and  a touch of indulgent sweetness.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/paneer%20mali%20tika.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Paneer Tikka",
        "description": "Boldly spiced paneer infused with yogurt and grilled over flames—smoky,  savory, and packed with north-Indian warmth.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/panner%20tikka.jpeg",
        "featured": true,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Hariyali Paneer Tikka",
        "description": "Paneer coated in a mint-coriander marinade with green chilies and  yogurt—herb-rich, zesty, and grilled for a vibrant depth of flavor",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/hariyali%20paneer%20tika.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Veg Seekh Kebab",
        "description": "Skewers of mashed vegetables and paneer mixed with herbs and  spices—grilled until smoky and aromatic with a touch of tandoori charm.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20seekh%20kabab.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 699.00"
          }
        ]
      },
      {
        "name": "Jodhpuri Kebab",
        "description": "Vegetable kebabs blended with paneer, spices, and dry fruits— crispy on the outside, soft within, and layered with Rajasthani richness.",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Veg Platter",
        "description": "An indulgent sampler featuring grilled paneer tikkas, crispy pakodas,  savory chaats, and spiced kebabs—a colorful feast of vegetarian favorites.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20platter.jpeg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1199.00"
          }
        ]
      },
      {
        "name": "Veg Lollypop",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 699"
          }
        ]
      },
      {
        "name": "Paneer Papdi",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849"
          }
        ]
      },
      {
        "name": "Paneer Seekn Kebab",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849"
          }
        ]
      }
    ]
  },
  {
    "name": "Veg Chinese Starters",
    "items": [
      {
        "name": "Crispy Corn/crispy Veg Salt & Pepper",
        "description": "Assorted vegetables battered and flash-fried to a golden crisp—tossed with  cracked pepper, sea salt, and green chilies for a bold, sizzling crunch with  smoky flair.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20salt%20and%20paper.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 549.00"
          }
        ]
      },
      {
        "name": "Paneer 65",
        "description": "Crispy paneer cubes tossed in a fiery South Indian-style blend of red chilies,  curry leaves, garlic, and spices—bold, tangy, and perfectly snackable .",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/panner%2065.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Paneer Manchurian (Dry/Gravy)",
        "description": "Crispy paneer cubes tossed in Indo-Chinese style sauce—bold garlic, ginger,  and chili notes with spring onions and soy.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/panner%20manchurian.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Chilli Paneer (Dry/Gravy)",
        "description": "Paneer cubes stir-fried with bell peppers, garlic, green chilies, and soy-based  sauce—fiery, tangy, and packed with Indo-Chinese flair. Choose dry for a  crisp, bold bite or gravy for a rich, saucy indulgence.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chilli%20paneer.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Veg Manchurian (Dry/Gravy)",
        "description": "Crispy vegetable balls infused with garlic, ginger, and spices—tossed in a  bold soy-based sauce with chilies and spring onions. Served dry for a  crunchy kick or with gravy for a rich, savory finish.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20manchuriann.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Chilli Mushroom",
        "description": "Button mushrooms stir-fried with garlic, green chilies, and bell peppers in a spicy soy-based sauce—fiery, tangy, and brimming with bold Indo-Chinese  flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chilli%20mushroom.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Chilli Gobhi",
        "description": "Crispy cauliflower florets tossed in a fiery garlic-chili sauce with bell pepper and spring onions—bold, tangy, and packed with Indo-Chinese punch.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chilli%20gobhi.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Non-Veg Tandoori Starters",
    "items": [
      {
        "name": "Special Lemon Chicken",
        "description": "Tender chicken cooked with garlic, herbs, and a tangy lemon glaze—zesty,  aromatic, and golden crisp.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/special%20lemon%20chicken.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1199.00"
          }
        ]
      },
      {
        "name": "Tandoori Chicken Half",
        "description": "Half chicken marinated in yogurt, mustard oil, bold Indian spices grilled in  the tandoor for smoky char and juicy tenderness,finished with lemon,butter and chaat masala.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/tandoori%20chicken.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1599.00"
          }
        ]
      },
      {
        "name": "Tandoori Chicken Full",
        "description": "Whole chicken marinated in yogurt, mustard oil, and bold Indian spices— grilled in the tandoor for smoky char and juicy tenderness,    finished with  lemon, butter, and chaat masala.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/tandoori%20chiken%20full.jpg",
        "featured": true,
        "prices": [
          {
            "size": "",
            "price": "ETB 2999.00"
          }
        ]
      },
      {
        "name": "Afghani Chicken",
        "description": "Chicken marinated in creamy yogurt, cashew paste, and mild spices grilled  to a smoky finish with hints of garlic, pepper, and fenugreek.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/afghani%20chicken.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1199.00"
          }
        ]
      },
      {
        "name": "Chicken Barra",
        "description": "Chicken marinated in yogurt, cream, and spices,grilled to smoky perfection,  then finished in a rich,mildly spiced cashew-onion gravy with hints of  fenugreek and butter.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chiken%20bara.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 949.00"
          }
        ]
      },
      {
        "name": "Reshmi Kebab",
        "description": "Boneless chicken marinated in cream, yogurt, and ground nuts—grilled to  silky tenderness with subtle spices and a smoky finish.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/reshmi%20kebab.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1099.00"
          }
        ]
      },
      {
        "name": "Hariyali Chicken Tikka",
        "description": "Boneless chicken marinated in a vibrant mix of cilantro, mint,  and spiced  yogurt, grilled until it’s herbaceous, smoky, and juicy at the core.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/hariyali%20chicken%20tikka.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1049.00"
          }
        ]
      },
      {
        "name": "Chicken Tikka",
        "description": "Tender boneless chicken marinated in a blend of spiced yogurt, garlic, and  ginger, then grilled over open flame for layers of smoky, charred flavor with  a soft, succulent interior.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chikcken%20tikka.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1049.00"
          }
        ]
      },
      {
        "name": "Chicken Tangri Kebab (4 Pieces)",
        "description": "Juicy chicken drumsticks marinated in spiced yogurt, ginger, and garlic,  then grilled until the skin is lightly charred and the meat tender, rich, and  deeply flavorful.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20tangri%20kebab.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1549.00"
          }
        ]
      },
      {
        "name": "Platter(Chicken, Fish & Mutton)",
        "description": "A serving of grilled marinated chicken, paired with spiced basmati rice and  seasonal sautéed vegetables — a balanced dish that brings together warm  spices and savory depth.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20platter.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1699.00"
          }
        ]
      },
      {
        "name": "Chicken Seekh Kebab (6 Pieces)",
        "description": "Minced chicken seasoned with aromatic herbs and spices, hand-rolled onto  skewers and flame-grilled for a juicy bite and gentle heat",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20seekh%20kebab.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1199.00"
          }
        ]
      },
      {
        "name": "Mutton Seekh Kebab (6 Pieces)",
        "description": "Minced mutton blended with bold spices and herbs, molded onto skewers and  flame-grilled for a deeply savory flavor and tender bite throughout.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mutton%20seekh%20kebab.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1299.00"
          }
        ]
      },
      {
        "name": "Mutton Barra",
        "description": "Mutton cuts marinated in creamy yogury, crushed spices and fresh herbs, then grilled for a smoky char and simmered in a rich, nutty gravy.",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1149.00"
          }
        ]
      },
      {
        "name": "Shami Kebab",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1199"
          }
        ]
      },
      {
        "name": "Gunjli Kebab",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1199"
          }
        ]
      },
      {
        "name": "Garlic Chicken",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1199"
          }
        ]
      },
      {
        "name": "Pepper Mutton",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1299"
          }
        ]
      },
      {
        "name": "Junglee Special Chicken",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1199"
          }
        ]
      },
      {
        "name": "Junglee Special Mutton",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1299"
          }
        ]
      }
    ]
  },
  {
    "name": "Non-Veg Chinese Starters",
    "items": [
      {
        "name": "Chicken Manchurian (Dry/Gravy)",
        "description": "Crispy fried chicken tossed in a tangy Indo-Chinese sauce with garlic, soy, and  chili — bold, savory, and full of umami whether served dry or in a rich gravy.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chiken%20machurian.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Chilli Chicken (Dry/Gravy)",
        "description": "Crispy chicken tossed with garlic, green chilies, and bell peppers in a spicy soy- based sauce — bold, tangy, and deeply satisfying, whether served sizzling dry or  immersed in rich gravy.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chilli%20chicken.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Chicken 65",
        "description": "Crisp-fried chicken bites marinated in fiery South Indian spices, tossed with  garlic, curry leaves, and chilies — bold, zesty, and irresistibly vibrant.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%2065.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Chicken Lollypop (6 Pieces)",
        "description": "Frenched chicken wings marinated in bold spices, deep-fried to a crisp golden  finish, and served with a spicy-tangy sauce — crunchy on the outside,  juicy at the core.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20lollipop.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Chicken Crispy / Red Pepper Chicken",
        "description": "Crispy fried chicken tossed in a vibrant red pepper sauce with garlic, spring  onions, and chilies — crunchy, bold, and packed with a punch of heat and flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/crispy%20chicken.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "",
        "description": "",
        "image": "",
        "featured": false,
        "prices": []
      }
    ]
  },
  {
    "name": "Main Course — Vegetarian",
    "items": [
      {
        "name": "Shahi Paneer",
        "description": "Soft paneer cubes simmered in a rich, creamy gravy of cashews, cream,  and aromatic spices — a royal North Indian classic with delicate  sweetness and luxurious depth.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/shahi%20paneer.jpg",
        "featured": true,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Kadhai Paneer",
        "description": "Soft paneer cubes stir-fried with bell peppers, onions, and tomatoes in a  robust blend of ground spices — smoky, bold, and full of rustic,  North Indian character.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/kadhai%20paneer.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Palak Paneer",
        "description": "Cubes of soft paneer simmered in a vibrant spinach purée flavored with  garlic, ginger, and mild spices — creamy, comforting, and rich with  earthy depth.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/palak%20paneer.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Paneerr Do Pyaza",
        "description": "Soft paneer cubes simmered with a generous mix of caramelized onions,  tomatoes, and warm spices — a rich, semi-dry dish where the sweetness  of double onions meets the depth of traditional North Indian flavors.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/paneer%20do%20pyaza.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Paneer Butter Masala",
        "description": "Velvety cubes of paneer simmered in a luscious tomato-butter gravy  enriched with cream, cashews, and warm spices — rich,  mildly sweet,     and indulgently smooth with a hint of aromatic fenugreek.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/paneer%20butter%20masala.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Paneer Lababdar",
        "description": "Soft paneer cubes simmered in a creamy tomato and onion-based gravy,  enriched with butter, aromatic spices, and a hint of dried fenugreek —  bold, buttery, and deeply satisfying with a luxurious North Indian flair.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/paneer%20lababdar.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Paneer Bhurji",
        "description": "Crumbled paneer stir-fried with onions, tomatoes, chilies, and spices —  hearty, spiced, and full of comforting homestyle flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/paneer%20bhurji.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Mix Vegetables",
        "description": "A medley of seasonal veggies sautéed with onions, tomatoes, and warm  spices — colorful, hearty, and full of homestyle flavor in every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mix%20vegetable.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Jeera Alu",
        "description": "Tender potato cubes tempered with cumin seeds, sautéed with mild  spices — simple, aromatic, and full of comforting, earthy flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/jeera%20aloo.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Alu Methi",
        "description": "Tender potatoes sautéed with fresh fenugreek leaves, gently spiced with cumin, turmeric, and green chilies. This North Indian classic balances earthy bitterness with warm, savory notes, offering a comforting bite steeped in tradition.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/aloo%20methi%202.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Alu Gobhi Masala",
        "description": "Cauliflower and potatoes sautéed with onions, tomatoes, and traditional  spices — warm, rustic, and packed with North Indian comfort.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/aloo%20gobhi%20masala.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Chana Masala",
        "description": "Tender chickpeas simmered in a tangy tomato-onion gravy with ginger,  garlic, and warming spices — hearty, bold, and brimming with  North Indian soul.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chana%20masala.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Rajma Masala",
        "description": "Red kidney beans slow-cooked in a spiced tomato-onion gravy with  ginger, garlic, and garam masala — hearty, comforting, and  full of Punjabi soul.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/rajma%20masala.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Kadhai Mushroom",
        "description": "Button mushrooms stir-fried with bell peppers, onions, and a bold blend  of Kadhai spices — smoky, robust, and bursting with North Indian test  in every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/kadai%20mushroom.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Malai Kofta",
        "description": "Soft vegetable dumplings simmered in a rich, creamy cashew-tomato  gravy — indulgent, mildly spiced, and meltingly luxurious  with every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/malai%20kofta.jpg",
        "featured": true,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Veg Kolhapuri",
        "description": "A fiery medley of mixed vegetables simmered in a bold, spicy Kolhapuri  masala — rich in roasted spices, vibrant in color, and brimming with  Maharashtrian heat and flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20kolhapuri.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Dahi Pakoda Kadhi",
        "description": "Soft lentil fritters soaked in tangy yogurt-based curry, tempered with  mustard seeds, curry leaves, and dried red chilies — soothing, spiced,  and soulfully comforting with every spoonful.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/dahi%20pakoda%20kadhi.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Methi Malai Mutter",
        "description": "Green peas and fresh fenugreek leaves simmered in a creamy, mildly  spiced cashew-onion gravy — subtly bitter, delicately sweet, and  velvety smooth with every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/methi%20mutter.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Veg Jalfrezi",
        "description": "A vibrant stir-fry of mixed vegetables, bell peppers, and onions tossed  in a tangy tomato-based masala — bold, colorful, and full of lively spice  with a touch of Indo-Chinese flair.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20jalfrezi.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Alu Palak",
        "description": "Tender potatoes and fresh spinach simmered in a lightly spiced, garlicky  gravy — earthy, wholesome, and wrapped in comforting green goodness.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/aloo%20palak.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Main Course — Non-Vegetarian",
    "items": [
      {
        "name": "Handi Chicken",
        "description": "Succulent chicken pieces slow-cooked in a traditional handi with yogurt,  tomatoes, and aromatic spices — rich, smoky, and deeply infused with  North Indian warmth in every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20handi.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Chicken Patiala",
        "description": "Succulent chicken marinated in yogurt and spices, simmered in a rich  cashew-cream gravy with tomatoes, onions, and dried fenugreek —  bold, indulgent, and layered with royal Punjabi flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20patiala.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Butter Chicken",
        "description": "Button mushrooms stir-fried with bell peppers, onions, and a bold blend  of Kadhai spices — smoky, robust, and bursting with North Indian test  in every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/butter%20chicken.jpg",
        "featured": true,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Tawa Chicken",
        "description": "Juicy chicken pieces marinated in spices and seared on a hot griddle  with onions, tomatoes, and green chilies — smoky, bold, and bursting  with street-style flavor in every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/tawa%20chicken.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Chicken Curry",
        "description": "Bone-in chicken simmered in a spiced onion-tomato gravy with ginger,  garlic, and whole spices — bold, aromatic, and deeply comforting .",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20curry.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Kadhai Chicken",
        "description": "Succulent chicken stir-fried with bell peppers, onions, and a bold blend  of freshly ground Kadhai spices — smoky, spicy, and bursting with  North Indian flair in every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/kadhi%20chicken.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Chicken Do Pyaza",
        "description": "Tender chicken cooked with a double dose of onions — first caramelized  for sweetness, then added in chunks for crunch — all simmered in a  spiced yogurt-based gravy with whole garam masala.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20do%20pyaza.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Chicken Lababdar",
        "description": "Tender chicken simmered in a rich tomato-onion gravy with cashews,  cream, and aromatic spices — mildly spiced, creamy, and indulgently  Mughlai with every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20lababdar.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Chicken Tikka Masala",
        "description": "Tender chicken simmered in a creamy yogurt-based gravy infused with  freshly crushed black pepper, garlic, and whole spices — bold, peppery,  and luxuriously aromatic with every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20tikka%20masala.jpg",
        "featured": true,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Chicken Kolhapuri",
        "description": "A fiery Maharashtrian delicacy of chicken simmered in a bold, aromatic  gravy made with roasted spices, coconut, sesame, and poppy seeds —  intensely spiced, smoky, and bursting with rustic Kolhapuri heat .",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20kolhapuri%20special.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Special Keema Mutton",
        "description": "Minced mutton slow-cooked with onions, tomatoes, and a bold blend of  spices — rich, hearty, and bursting with rustic flavor in every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mutton%20keema.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1049.00"
          }
        ]
      },
      {
        "name": "Handi Mutton",
        "description": "Bone-in mutton slow-cooked in a traditional handi with yogurt, onions,  and whole spices — rich, rustic, and deeply infused with smoky, earthy  flavor in every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/handi%20mutton.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1049.00"
          }
        ]
      },
      {
        "name": "Mutton Curry",
        "description": "Bone-in mutton slow-cooked in a spiced onion-tomato gravy with ginger,  garlic, and whole spices — bold, hearty, and  deeply comforting with every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mutton%20curry.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1049.00"
          }
        ]
      },
      {
        "name": "Mutton Rogan Josh",
        "description": "A Kashmiri classic of bone-in mutton slow-cooked in a fiery red gravy  infused with Kashmiri chili, fennel, and dry ginger — aromatic,  mildly spicy, and deeply flavorful with every tender bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mutton%20rogan%20josh.jpg",
        "featured": true,
        "prices": [
          {
            "size": "",
            "price": "ETB 1049.00"
          }
        ]
      },
      {
        "name": "Kadhai Mutton",
        "description": "Bone-in mutton stir-fried with bell peppers, onions, and a bold blend of  freshly ground Kadhai spices — smoky, spicy, and deeply rustic .",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/kadhai%20mutton.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1049.00"
          }
        ]
      },
      {
        "name": "Mutton Masala",
        "description": "Bone-in mutton slow-cooked in a spiced onion-tomato gravy with yogurt,  garlic, and garam masala — rich, bold, and deeply aromatic.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mutton%20massala.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1049.00"
          }
        ]
      },
      {
        "name": "Mutton Kassa (Dry/Gravy)",
        "description": "Bone-in mutton slow-cooked in a thick, spiced onion-tomato masala  with yogurt, garlic, and whole spices — deeply caramelized, bold,  and rustic in both dry and gravy styles.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mutton%20kassa.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1049.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Egg-Ceptional Dishes",
    "items": [
      {
        "name": "Egg Curry",
        "description": "Boiled eggs simmered in a spiced onion-tomato gravy with ginger, garlic,  and whole spices — hearty, comforting, and richly flavorful .",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/eeg%20curry.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Egg Masala",
        "description": "Boiled eggs simmered in a rich onion-tomato gravy with ginger, garlic,  and warming spices — bold, comforting, and packed with homestyle.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/egg%20massala.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Egg Bhurji",
        "description": "Indian-style scrambled eggs cooked with onions, tomatoes, green chilies,  and warming spices — bold, savory, and packed with street-style flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/egg%20bhurji.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499.00"
          }
        ]
      },
      {
        "name": "Egg Omelete",
        "description": "Fluffy, golden omelette made with seasoned eggs and a touch of butter  — simple, satisfying, and protein-packed.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/egg%20omelete.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Chef's Fish Creations",
    "items": [
      {
        "name": "Fish Curry",
        "description": "Fresh fish simmered in a spiced onion-tomato gravy with ginger, garlic,  and coastal Indian spices — bold, aromatic, and deeply comforting .",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/fish%20curry.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Fish Masala",
        "description": "Fresh fish simmered in a bold onion-tomato masala infused with garlic,  ginger, and warming spices — richly spiced.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/fish%20masala.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Fish Tikka",
        "description": "Boneless fish marinated in spiced yogurt with garlic, ginger, and  Kashmiri chili, then grilled or pan-seared until smoky and  tender — bold, aromatic, and packed with charred flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/fish%20tikka.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 1049.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Biryani",
    "items": [
      {
        "name": "Veg Biryani",
        "description": "Aromatic basmati rice layered with spiced mixed vegetables, mint, and  coriander — slow-cooked with saffron, fried onions, and whole spices  for a rich, celebratory dish that’s bold, comforting, and deeply flavorful.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20biryani.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Egg Biryani",
        "description": "Fragrant basmati rice layered with spiced boiled eggs, caramelized  onions, mint, and yogurt — slow-cooked with warming whole spices  and saffron for a rich, celebratory dish that’s bold and comforting.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/egg%20biryani.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Chicken Biryani",
        "description": "Fragrant basmati rice layered with marinated bone-in chicken,  caramelized onions, mint, and yogurt — slow-cooked with  saffron and warming whole spices for a rich, celebratory dish that’s bold, aromatic, and deeply satisfying in every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20biryani.jpg",
        "featured": true,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Mutton Biryani",
        "description": "Tender bone-in mutton layered with fragrant basmati rice, caramelized  onions, mint, and saffron — slow-cooked with warming spices for a rich,  bold, and deeply satisfying dish.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mutton%20biryani.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Hyderabadi Chicken Dum Biryani",
        "description": "Bone-in chicken marinated with yogurt, fried onions, mint, and  warming spices — layered with fragrant basmati rice and saffron,  then slow-cooked under dum for bold and  smoky.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/hyderbadi%20chiken%20dum%20biryani.jpg",
        "featured": true,
        "prices": [
          {
            "size": "",
            "price": "ETB 949.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Rice",
    "items": [
      {
        "name": "Plain Rice",
        "description": "Steamed basmati rice — soft, fluffy, and lightly seasoned, perfect as  a neutral base for curries and gravies.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/plain%20rice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Vegetable Fried Rice",
        "description": "Fragrant basmati rice stir-fried with carrots, beans, bell peppers, and  spring onions — tossed in soy sauce and spices.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20fried%20rice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Jeera Rice",
        "description": "Fragrant basmati rice tempered with cumin seeds and ghee — earthy,  aromatic, and the perfect pairing for rich curries.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/jerra%20rice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 549.00"
          }
        ]
      },
      {
        "name": "Veg Pulao",
        "description": "Fragrant basmati rice cooked with saffron, dry fruits, and mild spices —  subtly sweet, aromatic, and garnished with nuts and fresh fruits for  a rich, festive touch.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/kashmiri%20pulao.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Veg Schezwan Fried Rice",
        "description": "Fragrant basmati rice stir-fried with mixed vegetables, garlic, and spicy  Schezwan sauce — bold, smoky, and fiery with every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20schezwan%20fried%20rice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      },
      {
        "name": "Chicken Schezwan Fried Rice",
        "description": "Fragrant basmati rice stir-fried with boneless chicken, garlic, vegetables,  and spicy Schezwan sauce — bold, smoky, and fiery with every bite.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20schezwan%20fried%20rice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Dal Khichdi",
        "description": "Fragrant basmati rice stir-fried with mixed vegetables, garlic, and  green chilies — tossed in soy sauce and vinegar.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/dal%20khichdi.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Dal",
    "items": [
      {
        "name": "Dal Fry",
        "description": "Toor dal simmered with sautéed onions, tomatoes, garlic, and warming  spices — rich, aromatic, and comforting with every spoonful.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/dal%20fry.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Dal Tadka",
        "description": "Toor dal simmered until creamy, then tempered with ghee, cumin, garlic,  and red chilies — smoky, spiced, and deeply comforting.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/dal%20tadka.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449.00"
          }
        ]
      },
      {
        "name": "Dal Makhani",
        "description": "Whole black lentils and kidney beans slow-cooked with butter, cream,  and mild spices — rich, smoky, and luxuriously creamy .",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/dal%20makhani.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 549.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Breads",
    "items": [
      {
        "name": "Tandoori Roti",
        "description": "Whole wheat flatbread cooked in a clay oven or on open flame — crisp  edges, soft center, and a smoky, earthy flavor that pairs perfectly with  rich curries.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/tandoori%20roti.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 129.00"
          }
        ]
      },
      {
        "name": "Tandoori Butter Roti",
        "description": "Whole wheat flatbread cooked on open flame or tawa for a smoky char —  brushed with butter for a soft, rich finish.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/tandoori%20butter%20roti.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 139.00"
          }
        ]
      },
      {
        "name": "Plain Naan",
        "description": "Soft, fluffy flatbread made with refined flour, yogurt, and yeast — baked  or tawa-cooked for a lightly charred, chewy finish .",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/plain%20naan.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 139.00"
          }
        ]
      },
      {
        "name": "Butter Naan",
        "description": "Soft, fluffy flatbread made with refined flour and yogurt — cooked on  tawa or in a tandoor, then brushed with butter for a rich, smoky finish.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/butter%20naan.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 149.00"
          }
        ]
      },
      {
        "name": "Garlic Naan",
        "description": "Soft, fluffy flatbread made with refined flour and yogurt — cooked on  tawa or in a tandoor, then brushed with garlic.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/garlic%20naan.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 159.00"
          }
        ]
      },
      {
        "name": "Butter Garlic Naan",
        "description": "Soft, fluffy flatbread made with refined flour and yogurt — cooked on  tawa or in a tandoor, then brushed with garlic butter.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/butter%20garlic%20naan.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 179.00"
          }
        ]
      },
      {
        "name": "Laccha Paratha",
        "description": "Flaky, layered whole wheat flatbread made by pleating and coiling the  dough with ghee — crisp outside, soft inside, and perfect  for scooping up rich curries.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/laccha%20paratha.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 199.00"
          }
        ]
      },
      {
        "name": "Stuffed Naan / Kulcha",
        "description": "Soft, leavened flatbreads filled with spiced potato, paneer, or mixed  vegetables — crisp outside, fluffy inside, and bursting with flavor.  Perfect with chole, dal makhani, or tangy chutneys.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/stuffed%20naan.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 299.00"
          }
        ]
      },
      {
        "name": "Paneer Paratha / Kulcha",
        "description": "Flatbread stuffed with spiced paneer — crisp outside, soft inside,  richly savory.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/panner%20paratha.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Chilli Roti",
        "description": "Torn roti stir-fried with onions, bell peppers, garlic, and spicy sauces —  bold, smoky, and packed with Indo-Chinese flavor.  A fiery twist on street-style comfort.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chilli%20roti.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 179.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Noodles",
    "items": [
      {
        "name": "Veg Noodles",
        "description": "Stir-fried noodles tossed with crunchy vegetables, garlic, and soy-based  sauces — smoky, savory, and packed with Indo-Chinese flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20noodles.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 699.00"
          }
        ]
      },
      {
        "name": "Egg Noodles",
        "description": "Stir-fried noodles tossed with vegetables, garlic, and soy-based sauces —  soft, savory, and smoky with classic Indo-Chinese flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/egg%20noodles.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 699.00"
          }
        ]
      },
      {
        "name": "Chicken Noodles",
        "description": "Stir-fried noodles tossed with tender chicken, vegetables, garlic, and  soy-based sauces — smoky, savory, and packed with Indo-Chinese flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20noodles.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Chicken Hakka Noodles",
        "description": "Stir-fried noodles tossed with tender chicken, crunchy vegetables, garlic,  and soy-based sauces — smoky, savory, and packed with  Indo-Chinese flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20hakka%20noodles.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      },
      {
        "name": "Chicken Chop Suey",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Raita",
    "items": [
      {
        "name": "Plain Curd",
        "description": "Thick, creamy yogurt made from fermented milk — mildly tangy,  cooling, and rich in probiotics. A staple side for Indian meals,  perfect with rice, parathas, or spicy curries.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/plain%20curd.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 189.00"
          }
        ]
      },
      {
        "name": "Mix Veg Raita",
        "description": "Creamy yogurt blended with finely chopped cucumber, tomato, onion,  and carrot — seasoned with roasted cumin and black salt for a  refreshing, savory side.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mix%20veg%20raita.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 249.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Rolls and Wraps",
    "items": [
      {
        "name": "Chicken Roll",
        "description": "Soft paratha wrapped around spiced chicken, onions, and sauces —  smoky, savory, and packed with street-style flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20roll.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 749.00"
          }
        ]
      },
      {
        "name": "Chicken Tikka Roll",
        "description": "Soft paratha wrapped around smoky chicken tikka, onions, and  chutneys — spicy, tangy, and packed with street-style flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chicken%20tikka%20roll.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      },
      {
        "name": "Paneerr Tikka Roll",
        "description": "Soft paratha wrapped around smoky paneer tikka, onions, and  chutneys — spicy, tangy, and packed with street-style flavor.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/panner%20tikka%20roll.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 849.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Desserts",
    "items": [
      {
        "name": "Gulab Jamun",
        "description": "Deep-fried milk-solid dumplings soaked in rose-scented sugar syrup —  rich, syrupy, and melt-in-your-mouth indulgent.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/gulab%20jamun.jpg",
        "featured": true,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Gajar Ka Halwa",
        "description": "Grated carrots slow-cooked in milk, ghee, and sugar — infused with  cardamom and garnished with nuts and raisins.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/gajar%20ka%20halwa.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Little Explorer",
    "items": [
      {
        "name": "French Fries",
        "description": "Golden potato sticks deep-fried until crisp on the outside and  fluffy inside — lightly salted and served hot for a classic,  comforting snack or side.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/french%20fries.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "veg Crispy",
        "description": "Crispy potato fingers tossed in a spicy, tangy Indo-Chinese sauce made  with garlic, soy, vinegar, and red chilli — bold, sticky, and packed with  smoky flavor. Garnished with spring onions and sesame seeds for aroma.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chilli%20crispy%20potato.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 549.00"
          }
        ]
      },
      {
        "name": "Chilli Potato",
        "description": "Crispy potato fingers tossed in a sticky, sweet-and-spicy sauce made  with garlic, soy, vinegar, red chilli, and honey — bold, glossy, and  garnished with sesame seeds and spring onions for crunch and aroma.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/honey%20chilli%20potato.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Beverages",
    "items": [
      {
        "name": "Mineral Water 0.5L",
        "description": "Pure, naturally sourced water enriched with essential minerals like calcium,  magnesium, and potassium — crisp, refreshing, and ideal for full-meal  hydration. Served chilled in a 1-liter bottle.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mineral%20water%201%20liter.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 89.00"
          }
        ]
      },
      {
        "name": "Soft Drink",
        "description": "Chilled, carbonated beverage sweetened with sugar or artificial sweeteners —  fizzy, refreshing, and available in flavors like cola, lemon-lime, orange, and  more. Served in cans or bottles, often enjoyed with meals.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/soft%20drinks.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 129.00"
          }
        ]
      },
      {
        "name": "Fresh Lime Soda",
        "description": "Chilled soda water mixed with fresh lime juice, sugar, and a pinch of black salt  — fizzy, tangy, and perfectly refreshing. Often garnished with mint leaves and  ice for a cooling finish.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/fresh%20lime%20soda.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 249.00"
          }
        ]
      },
      {
        "name": "Butter Milk",
        "description": "Chilled, fermented yogurt-based drink seasoned with roasted cumin, salt, and  fresh herbs — tangy, savory, and cooling. Traditionally served as a digestive  refresher in Indian meals, especially during hot weather.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/butter%20milk.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 249.00"
          }
        ]
      },
      {
        "name": "Lassi (Sweet / Salt)",
        "description": "Chilled yogurt-based drink served in two styles:",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/lassi.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 329.00"
          }
        ]
      },
      {
        "name": "Mango lassi(Subject to availablity )",
        "description": "A velvety blend of ripe mangoes and creamy yogurt, lightly sweetened and infused with cardamom.",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/lasi.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Juices",
    "items": [
      {
        "name": "Orange Juice",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/orange%20juice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "pappaya Juice",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/pappaya%20juice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Mango Juice",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mango%20juice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Avocado Juice",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/avocado%20juice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Pineapple Juice",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/pineapple%20juice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449.00"
          }
        ]
      },
      {
        "name": "Strawberry Juice",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/strawberry%20juice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449.00"
          }
        ]
      },
      {
        "name": "Mix Juice",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/mix%20juice.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Shakes & Mocktails",
    "items": [
      {
        "name": "Virgin Mojito",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/virgin%20mojito.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 549.00"
          }
        ]
      },
      {
        "name": "Virgin Lagoon",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/virgin%20lagoon.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 549.00"
          }
        ]
      },
      {
        "name": "Strawberry Shake",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/strawberry%20shake.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 549.00"
          }
        ]
      },
      {
        "name": "Banana Shake",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/banana%20shake.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Hot Beverages",
    "items": [
      {
        "name": "Indian Tea(Masala Tea)",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/masala%20tea.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 159.00"
          }
        ]
      },
      {
        "name": "Citrus Elixir(Lemon Tea)",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/lemon%20tea.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 129.00"
          }
        ]
      },
      {
        "name": "Black Tea",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/black%20tea.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 129.00"
          }
        ]
      },
      {
        "name": "Ginger Tea",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 129.00"
          }
        ]
      }
    ]
  },
  {
    "name": "A Taste of India",
    "items": [
      {
        "name": "Tawa Stuffed Paratha(Alu/Paneer/Mix)",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/tawa%20stuffed%20paratha.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 329.00"
          }
        ]
      },
      {
        "name": "Puri Bhaji",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/puri%20bhaji.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449.00"
          }
        ]
      },
      {
        "name": "masala Poha",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/massala%20poha.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399.00"
          }
        ]
      },
      {
        "name": "Chhole Bhature",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/chhole%20bhature.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449.00"
          }
        ]
      },
      {
        "name": "Veg Sandwich",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/veg%20sandwich.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 449.00"
          }
        ]
      },
      {
        "name": "Bread Butter",
        "description": "",
        "image": "https://public.takeaseat.io/restaurants/a0e8ae43-45c5-4c79-988e-a8649f874b61/images/bread%20butter.jpg",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 249.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Beer",
    "items": [
      {
        "name": "Local Beer",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 149.00"
          }
        ]
      },
      {
        "name": "Heiniken Beer",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 179.00"
          }
        ]
      },
      {
        "name": "Heineken draft beer",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 179.00"
          }
        ]
      },
      {
        "name": "Bedele special(BIG)",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 179.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Cocktails",
    "items": [
      {
        "name": "Paloma",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Margarita",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Basil punch",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "sex on the beach",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "ScrewDriver",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Mojito",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Bloody Mary",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Gin & Tonic",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Tamarind Margarita",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Cosmopolitan(Subject to availability)",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Black Russian",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Shots",
    "items": [
      {
        "name": "Tequila",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "JagerBomb",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Campari",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Amarula",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Sambuca",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Limoncino",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799.00"
          }
        ]
      },
      {
        "name": "Red Bull",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 999.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Wine",
    "items": [
      {
        "name": "Local Wine",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 2999.00"
          }
        ]
      },
      {
        "name": "Imported Wine",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 6999.00"
          }
        ]
      },
      {
        "name": "Glass of Local Wine",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 899.00"
          }
        ]
      }
    ]
  },
  {
    "name": "Whisky",
    "items": [
      {
        "name": "Red Lable",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      },
      {
        "name": "Black Label",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599"
          },
          {
            "size": "",
            "price": "ETB 899"
          },
          {
            "size": "",
            "price": "ETB 8999"
          },
          {
            "size": "",
            "price": "ETB 15999"
          }
        ]
      },
      {
        "name": "Gold Label",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799"
          },
          {
            "size": "",
            "price": "ETB 1399"
          },
          {
            "size": "",
            "price": "ETB 12999"
          },
          {
            "size": "",
            "price": "ETB 23999"
          }
        ]
      },
      {
        "name": "Jameson",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      },
      {
        "name": "Jack Daniel's",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599"
          },
          {
            "size": "",
            "price": "ETB 899"
          },
          {
            "size": "",
            "price": "ETB 8999"
          },
          {
            "size": "",
            "price": "ETB 15999"
          }
        ]
      },
      {
        "name": "Grant's",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399"
          },
          {
            "size": "",
            "price": "ETB 599"
          },
          {
            "size": "",
            "price": "ETB 3999"
          },
          {
            "size": "",
            "price": "ETB 6999"
          }
        ]
      },
      {
        "name": "Chivas 12 Years",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599"
          },
          {
            "size": "",
            "price": "ETB 899"
          },
          {
            "size": "",
            "price": "ETB 8999"
          },
          {
            "size": "",
            "price": "ETB 15999"
          }
        ]
      },
      {
        "name": "Ballantine's",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      },
      {
        "name": "Glenfiddich 15",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 15999"
          },
          {
            "size": "",
            "price": "ETB 27999"
          }
        ]
      },
      {
        "name": "Glenfiddich 12 Years",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 799"
          },
          {
            "size": "",
            "price": "ETB 1399"
          },
          {
            "size": "",
            "price": "ETB 12999"
          },
          {
            "size": "",
            "price": "ETB 23999"
          }
        ]
      },
      {
        "name": "Glenfiddich 21 Years",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 39999"
          },
          {
            "size": "",
            "price": "ETB 59999"
          }
        ]
      },
      {
        "name": "Blue Label",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 39999"
          },
          {
            "size": "",
            "price": "ETB 69999"
          }
        ]
      },
      {
        "name": "Monkey Shoulder",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599"
          },
          {
            "size": "",
            "price": "ETB 899"
          },
          {
            "size": "",
            "price": "ETB 8999"
          },
          {
            "size": "",
            "price": "ETB 15999"
          }
        ]
      },
      {
        "name": "Talisker",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      }
    ]
  },
  {
    "name": "Rum",
    "items": [
      {
        "name": "Bacardi White/ Gold",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 599"
          },
          {
            "size": "",
            "price": "ETB 799"
          },
          {
            "size": "",
            "price": "ETB 6999"
          },
          {
            "size": "",
            "price": "ETB 11999"
          }
        ]
      },
      {
        "name": "Captain Morgan Light/Dark",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      },
      {
        "name": "Swagger",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 199"
          },
          {
            "size": "",
            "price": "ETB 299"
          },
          {
            "size": "",
            "price": "ETB 2499"
          },
          {
            "size": "",
            "price": "ETB 3999"
          }
        ]
      }
    ]
  },
  {
    "name": "Gin",
    "items": [
      {
        "name": "Beefeater White",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      },
      {
        "name": "Beefeater Pink",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      },
      {
        "name": "Gordon's White",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      },
      {
        "name": "Gordon's pink",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      },
      {
        "name": "Bombay Sapphire",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      }
    ]
  },
  {
    "name": "Vodka",
    "items": [
      {
        "name": "Double Dutch",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 199"
          },
          {
            "size": "",
            "price": "ETB 299"
          },
          {
            "size": "",
            "price": "ETB 2499"
          },
          {
            "size": "",
            "price": "ETB 3999"
          }
        ]
      },
      {
        "name": "Smirnoff",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 199"
          },
          {
            "size": "",
            "price": "ETB 299"
          },
          {
            "size": "",
            "price": "ETB 2499"
          },
          {
            "size": "",
            "price": "ETB 3999"
          }
        ]
      },
      {
        "name": "Absolut",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      },
      {
        "name": "Grey Goose",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          },
          {
            "size": "",
            "price": "ETB 14999"
          }
        ]
      },
      {
        "name": "Stolichnaya",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 499"
          },
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 4999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          }
        ]
      },
      {
        "name": "Martini",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 699"
          },
          {
            "size": "",
            "price": "ETB 999"
          },
          {
            "size": "",
            "price": "ETB 7999"
          },
          {
            "size": "",
            "price": "ETB 14999"
          }
        ]
      }
    ]
  },
  {
    "name": "Champagne",
    "items": [
      {
        "name": "Galaxy",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 6000"
          }
        ]
      },
      {
        "name": "Bottega Brut",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 6000"
          }
        ]
      },
      {
        "name": "Cointreau Royale",
        "description": "",
        "image": "",
        "featured": false,
        "prices": [
          {
            "size": "",
            "price": "ETB 399"
          },
          {
            "size": "",
            "price": "ETB 599"
          },
          {
            "size": "",
            "price": "ETB 3999"
          },
          {
            "size": "",
            "price": "ETB 6999"
          }
        ]
      }
    ]
  }
];

