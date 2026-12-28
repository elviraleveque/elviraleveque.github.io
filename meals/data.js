// The month's plan. A new PLAN name drops the swaps made on the phone in the month before.
const PLAN="2027-01";
const SEED={
 "recipes": {
  "yogpb": {
   "n": "Yoghurt, biscuits, apple and nut butter",
   "s": "Creamy yoghurt with cinnamon",
   "m": 3,
   "i": [ { "k": "fage", "q": 200 }, { "k": "biscuits", "q": 2 }, { "k": "nut", "q": 1 }, { "k": "apple", "q": 1 }, { "k": "cinnamon", "q": 0, "alt": "a pinch" }
   ],
   "d": [ { "s": "Spoon the yoghurt into a bowl and slice the apple into it.", "use": [ "200 g yoghurt", "1 small apple" ] }, { "s": "Break the biscuits over it, add the nut butter and dust with cinnamon.", "use": [ "2 biscuits", "1 tsp nut butter" ] }
   ],
   "slots": [ 0
   ],
   "img": "yogpb"
  },
  "eggtoast": {
   "n": "Egg on toast",
   "s": "With a kiwi on the side",
   "m": 10,
   "img": "egg",
   "i": [ { "k": "bread", "q": 50 }, { "k": "egg", "q": 1 }, { "k": "oil", "q": 5 }, { "k": "kiwi", "q": 1 }
   ],
   "d": [ { "s": "Put the bread in the toaster, straight from the freezer.", "use": [ "50 g bread" ] }, { "s": "Warm the oil in a small pan over medium heat. Crack in the egg and leave it alone until the white is set and the yolk still soft.", "use": [ "1 egg", "5 g oil" ], "t": 3 }, { "s": "Slide the egg onto the toast with pepper and a little salt. Slice the kiwi next to it.", "use": [ "1 kiwi" ] }
   ],
   "slots": [ 0
   ]
  },
  "ricottatoast": {
   "n": "Ricotta, walnut and honey toast",
   "s": "Pane, ricotta e noci",
   "m": 5,
   "i": [ { "k": "bread", "q": 50 }, { "k": "ricotta", "q": 60 }, { "k": "walnuts", "q": 2 }, { "k": "honey", "q": 1 }
   ],
   "d": [ { "s": "Toast the bread until crisp.", "use": [ "50 g bread" ] }, { "s": "Spread the ricotta thickly on top.", "use": [ "60 g ricotta" ] }, { "s": "Break the walnuts over it and finish with the honey.", "use": [ "2 walnuts", "1 tsp honey" ] }
   ],
   "slots": [ 0
   ],
   "img": "ricottatoast"
  },
  "porridge": {
   "n": "Porridge with chocolate and berries",
   "s": "Warm oats, melting dark chocolate",
   "m": 8,
   "i": [ { "k": "oats", "q": 50 }, { "k": "fage", "q": 150 }, { "k": "choc", "q": 10 }, { "k": "berries", "q": 100 }, { "k": "coconut", "q": 10 }
   ],
   "d": [ { "s": "Put the oats in a small pan with enough water to cover them. Stir over medium heat until creamy.", "use": [ "50 g oats" ], "t": 5 }, { "s": "Take it off the heat and stir in the yoghurt and coconut flour.", "use": [ "150 g yoghurt", "10 g coconut flour" ] }, { "s": "Lay the chocolate on top while it is hot so it melts. Add the berries.", "use": [ "10 g chocolate", "100 g berries" ] }
   ],
   "slots": [ 0
   ],
   "img": "porridge"
  },
  "crudo": {
   "n": "Pane e prosciutto crudo",
   "s": "Toast, San Daniele and good oil",
   "m": 5,
   "i": [ { "k": "bread", "q": 50 }, { "k": "crudo", "q": 50 }, { "k": "oil", "q": 5 }
   ],
   "d": [ { "s": "Toast the bread.", "use": [ "50 g bread" ] }, { "s": "Pour the oil over the hot toast and fold the prosciutto on top.", "use": [ "5 g oil", "50 g prosciutto" ] }
   ],
   "slots": [ 0
   ],
   "img": "crudo"
  },
  "yogalm": {
   "n": "Yoghurt, biscuits, almonds and orange",
   "s": "Crunchy and quick",
   "m": 3,
   "i": [ { "k": "fage", "q": 200 }, { "k": "biscuits", "q": 2 }, { "k": "almonds", "q": 10 }, { "k": "orange", "q": 1 }
   ],
   "d": [ { "s": "Spoon the yoghurt into a bowl.", "use": [ "200 g yoghurt" ] }, { "s": "Peel and slice the orange. Lay it on top with the broken biscuits and almonds.", "use": [ "1 small orange", "2 biscuits", "10 almonds" ] }
   ],
   "slots": [ 0
   ],
   "img": "yogalm"
  },
  "jam": {
   "n": "Pane, formaggio e marmellata",
   "s": "With a caffè latte",
   "m": 7,
   "i": [ { "k": "bread", "q": 50 }, { "k": "cheese", "q": 30 }, { "k": "jam", "q": 15 }, { "k": "milk", "q": 250 }, { "k": "coffee", "q": 1, "alt": "1 cup" }
   ],
   "d": [ { "s": "Toast the bread and warm the milk.", "use": [ "50 g bread", "250 ml milk" ] }, { "s": "Spread the cheese, then the jam.", "use": [ "30 g cheese", "15 g jam" ] }, { "s": "Make the coffee and pour the milk over it." }
   ],
   "slots": [ 0
   ],
   "img": "jam"
  },
  "nutbread": {
   "n": "Bread and nut butter",
   "s": "At least 45 minutes before the gym",
   "m": 3,
   "i": [ { "k": "bread", "q": 60 }, { "k": "nut", "q": 2 }
   ],
   "d": [ { "s": "Toast the bread and spread it with the nut butter.", "use": [ "60 g bread", "2 tsp nut butter" ] }
   ],
   "slots": [ 2
   ],
   "img": "nutbread"
  },
  "yogkiwi": {
   "n": "Yoghurt, walnuts and kiwi",
   "s": "A small bowl for the afternoon",
   "m": 3,
   "img": "yog",
   "i": [ { "k": "fage", "q": 150 }, { "k": "walnuts", "q": 2 }, { "k": "kiwi", "q": 1 }
   ],
   "d": [ { "s": "Spoon the yoghurt into a bowl.", "use": [ "150 g yoghurt" ] }, { "s": "Slice the kiwi and break the walnuts over the top.", "use": [ "1 kiwi", "2 walnuts" ] }
   ],
   "slots": [ 2
   ]
  },
  "banana": {
   "n": "Banana and almonds",
   "s": "At least 45 minutes before the gym",
   "m": 1,
   "i": [ { "k": "banana", "q": 1 }, { "k": "almonds", "q": 15 }
   ],
   "d": [ { "s": "Peel the banana, count out the almonds, done.", "use": [ "1 banana", "15 almonds" ] }
   ],
   "slots": [ 2
   ],
   "img": "banana"
  },
  "walnuts": {
   "n": "Three walnuts",
   "s": "Small on purpose, tonight is pizza",
   "m": 1,
   "i": [ { "k": "walnuts", "q": 3 }
   ],
   "d": [ { "s": "Three walnuts. That is the whole recipe.", "use": [ "3 walnuts" ] }
   ],
   "slots": [ 2
   ],
   "img": "walnuts"
  },
  "ceci": {
   "n": "Pasta e ceci",
   "s": "Lazio and southern Italy",
   "m": 30,
   "keep": "The chickpea base keeps 3 to 4 days in the fridge, or freeze it. Cook the pasta fresh.",
   "src": { "n": "Le ricette di zia Simona", "u": "https://blog.giallozafferano.it/lericettediziasimona/pasta-e-ceci/"
   },
   "i": [ { "k": "pasta", "q": 70 }, { "k": "chickpeas", "q": 150, "base": 1 }, { "k": "onion", "q": 40, "base": 1 }, { "k": "carrot", "q": 25, "base": 1 }, { "k": "celery", "q": 20, "base": 1 }, { "k": "polpa", "q": 15, "base": 1 }, { "k": "garlic", "q": 1, "base": 1 }, { "k": "rosemary", "q": 1, "base": 1 }, { "k": "oil", "q": 15 }, { "k": "parm", "q": 20 }
   ],
   "d": [ { "s": "Using the base from the freezer or fridge? Warm it in a pan and skip to step 5." }, { "s": "Chop the onion, carrot and celery finely. Soften them with the garlic and rosemary in half the oil, without browning.", "use": [ "85 g vegetables", "1 garlic clove", "1 sprig rosemary", "7 g oil" ], "t": 8 }, { "s": "Add the chickpeas and tomato. Cover with hot water and simmer.", "use": [ "150 g chickpeas", "15 g tomato" ], "t": 8 }, { "s": "Take out the rosemary. Blend about a third of the chickpeas and stir them back in for creaminess." }, { "s": "Add the pasta to the same pot. Stir often and add hot water a little at a time, until the pasta is cooked and creamy but not soupy. Check the packet for the time.", "use": [ "70 g pasta" ], "t": 9 }, { "s": "Off the heat, stir in the rest of the oil, plenty of pepper and the Parmigiano. Let it rest 2 minutes.", "use": [ "8 g oil", "20 g Parmigiano" ], "t": 2 }
   ],
   "slots": [ 1
   ],
   "img": "ceci",
   "fz": "Pasta e ceci base",
   "eve": { "n": "Take out the chickpea base", "m": 1, "d": [ { "s": "If tomorrow’s chickpea base is in the freezer, move one tub to the fridge.", "use": [ "1 tub" ] } ]
   }
  },
  "dal": {
   "n": "Masoor dal",
   "s": "Red lentils, basmati and yoghurt",
   "m": 30,
   "img": "dal",
   "keep": "Dal keeps 3 to 4 days in the fridge and freezes well. Chill cooked rice within 1 hour, eat it within 24 hours and reheat it only once.",
   "src": { "n": "Dassana Amit, Veg Recipes of India", "u": "https://www.vegrecipesofindia.com/masoor-dal-easy-masoor-dal/"
   },
   "i": [ { "k": "lentils", "q": 60, "base": 1 }, { "k": "basmati", "q": 60 }, { "k": "onion", "q": 75, "base": 1 }, { "k": "polpa", "q": 75, "base": 1 }, { "k": "garlic", "q": 1, "base": 1 }, { "k": "ginger", "q": 1, "base": 1 }, { "k": "chilli", "q": 1, "base": 1 }, { "k": "turmeric", "q": 0, "alt": "a pinch", "base": 1 }, { "k": "cumin", "q": 0, "alt": "½ tsp", "base": 1 }, { "k": "garam", "q": 0, "alt": "a pinch", "base": 1 }, { "k": "oil", "q": 15 }, { "k": "coriander", "q": 0.25 }, { "k": "lemon", "q": 0.5 }, { "k": "fage", "q": 150 }
   ],
   "d": [ { "s": "Using dal from the freezer or fridge? Heat it until piping hot, cook the rice, then go to the last step." }, { "s": "Rinse the lentils. Simmer them with the turmeric in about 250 ml water until they collapse.", "use": [ "60 g lentils", "a pinch of turmeric" ], "t": 18 }, { "s": "Meanwhile, rinse the basmati and cook it covered over low heat with 120 ml water. Then leave it closed.", "use": [ "60 g basmati" ], "t": 11 }, { "s": "Fry the onion in 10 g of the oil until golden.", "use": [ "75 g onion", "10 g oil" ], "t": 7 }, { "s": "Add ginger, garlic and chilli for 1 minute. Then add the tomato pulp and garam masala and cook until thick.", "use": [ "75 g tomato pulp", "1 garlic clove", "1 cm ginger", "1 chilli" ], "t": 5 }, { "s": "Stir everything into the lentils and salt to taste. If it is thick, loosen it with a little hot water." }, { "s": "The tadka: heat the last of the oil, add the cumin seeds and let them sizzle for a few seconds. Pour it over the dal straight away.", "use": [ "5 g oil", "½ tsp cumin" ] }, { "s": "Serve with the rice, lemon, coriander and the yoghurt on the side.", "use": [ "150 g yoghurt", "½ lemon" ] }
   ],
   "slots": [ 1
   ],
   "fz": "Dal",
   "eve": { "n": "Cook rice for the dal", "m": 15, "d": [ { "s": "If the dal is in the freezer, move one tub to the fridge.", "use": [ "1 tub of dal" ] }, { "s": "Cook the basmati covered over low heat with 120 ml water.", "use": [ "60 g basmati" ], "t": 11 }, { "s": "Spread the rice on a plate so it cools fast. Put it in the fridge within an hour and eat it at lunch tomorrow." } ]
   }
  },
  "taouk": {
   "n": "Shish taouk",
   "s": "Lebanese chicken skewers with pita and salad",
   "m": 20,
   "keep": "Cooked chicken keeps 3 to 4 days in the fridge. Marinate for at least 2 hours.",
   "src": { "n": "Simply Lebanese", "u": "https://www.simplyleb.com/recipe/shish-tawook/"
   },
   "i": [ { "k": "chicken", "q": 180, "base": 1 }, { "k": "fage", "q": 30, "base": 1 }, { "k": "lemon", "q": 0.5, "base": 1 }, { "k": "garlic", "q": 2, "base": 1 }, { "k": "paste", "q": 1, "base": 1 }, { "k": "paprika", "q": 0, "alt": "½ tsp", "base": 1 }, { "k": "seven", "q": 0, "alt": "a pinch", "base": 1 }, { "k": "oil", "q": 15 }, { "k": "pita", "q": 70 }, { "k": "tomato", "q": 100 }, { "k": "cucumber", "q": 70 }, { "k": "cos", "q": 30 }, { "k": "parsley", "q": 0.25 }, { "k": "sumac", "q": 0, "alt": "a pinch" }
   ],
   "d": [ { "s": "Cube the chicken. Mix it with the yoghurt, lemon, crushed garlic, tomato paste, spices and 5 g oil. Leave it in the fridge for at least 2 hours, or overnight.", "use": [ "180 g chicken", "30 g yoghurt", "½ lemon", "2 garlic cloves", "5 g oil" ] }, { "s": "Get a grill pan very hot. Lay the chicken in one layer and leave it until charred underneath.", "t": 5 }, { "s": "Turn it and cook the other side. Cut the biggest piece open: no pink, clear juices.", "t": 4 }, { "s": "Chop the tomato, cucumber, lettuce and parsley. Dress with the rest of the oil, lemon and sumac. If you are taking it with you, dress it at lunch.", "use": [ "200 g vegetables", "10 g oil" ] }, { "s": "Warm the pita and fill it.", "use": [ "70 g pita" ] }
   ],
   "slots": [ 1
   ],
   "img": "taouk"
  },
  "ricottabake": {
   "n": "Ricotta infornata",
   "s": "Sicilian baked ricotta, roast vegetables, bread",
   "m": 35,
   "keep": "Keeps 3 days in the fridge. Good cold.",
   "src": { "n": "Mastercheffa", "u": "https://blog.giallozafferano.it/mastercheffa/ricotta-infornata/"
   },
   "i": [ { "k": "ricotta", "q": 150 }, { "k": "white", "q": 100 }, { "k": "cherry", "q": 80 }, { "k": "courgette", "q": 60 }, { "k": "pepper", "q": 60 }, { "k": "oil", "q": 10 }, { "k": "oregano", "q": 0, "alt": "½ tsp" }, { "k": "flakes", "q": 0, "alt": "a pinch" }, { "k": "bread", "q": 70 }
   ],
   "d": [ { "s": "Heat the oven to 200 °C and drain the ricotta.", "t": 10 }, { "s": "Beat the ricotta with the egg white, oregano, pepper and chilli flakes. Spoon it into a small oiled dish and pour half the oil on top.", "use": [ "150 g ricotta", "100 ml egg white", "5 g oil" ] }, { "s": "Cut the vegetables, toss them with the rest of the oil and spread them on a tray.", "use": [ "80 g cherry tomatoes", "60 g courgette", "60 g pepper", "5 g oil" ] }, { "s": "Bake both together until the ricotta is golden and set.", "t": 23 }, { "s": "Eat warm or cold with the bread.", "use": [ "70 g bread" ] }
   ],
   "slots": [ 1
   ],
   "img": "ricottabake",
   "eve": { "n": "Bake the ricotta", "m": 35, "d": [ { "s": "Heat the oven to 200 °C and drain the ricotta.", "t": 10 }, { "s": "Beat the ricotta with the egg white, oregano, pepper and chilli flakes. Spoon it into a small oiled dish and pour half the oil on top.", "use": [ "150 g ricotta", "100 ml egg white", "5 g oil" ] }, { "s": "Cut the vegetables, toss them with the rest of the oil and spread them on a tray.", "use": [ "80 g cherry tomatoes", "60 g courgette", "60 g pepper", "5 g oil" ] }, { "s": "Bake both together until the ricotta is golden and set.", "t": 23 }, { "s": "Let it cool, then put it in the fridge." } ]
   }
  },
  "tunasalad": {
   "n": "Potatoes, green beans and tuna",
   "s": "Insalata di patate, fagiolini e tonno",
   "m": 25,
   "keep": "Eat within 1 to 2 days.",
   "src": { "n": "Cucina con mia sorella", "u": "https://blog.giallozafferano.it/cucinaconmiasorella/insalata-di-patate-tonno-e-fagiolini/"
   },
   "i": [ { "k": "potato", "q": 250 }, { "k": "beans", "q": 150 }, { "k": "cherry", "q": 100 }, { "k": "tuna", "q": 150 }, { "k": "capers", "q": 1 }, { "k": "parsley", "q": 0.25 }, { "k": "lemon", "q": 0.5 }, { "k": "oil", "q": 15 }
   ],
   "d": [ { "s": "Boil the potatoes in their skins until a knife slides in.", "use": [ "250 g potatoes" ], "t": 20 }, { "s": "Cook the green beans until tender but still crisp, then rinse them cold.", "use": [ "150 g green beans" ], "t": 6 }, { "s": "Peel and cube the potatoes while still warm, so they soak up the dressing." }, { "s": "Toss with the oil, lemon, capers and parsley. Then add the tomatoes and tuna.", "use": [ "15 g oil", "½ lemon", "1 tsp capers", "100 g tomatoes", "150 g tuna" ] }
   ],
   "slots": [ 1
   ],
   "img": "tunasalad"
  },
  "briam": {
   "n": "Briam with feta",
   "s": "Greek oven-baked vegetables",
   "m": 85,
   "keep": "Keeps 3 to 4 days in the fridge. Don’t freeze it: the potatoes turn grainy.",
   "src": { "n": "Akis Petretzikis", "u": "https://akispetretzikis.com/en/recipe/5786/paradosiako-mpriam"
   },
   "i": [ { "k": "potato", "q": 280 }, { "k": "courgette", "q": 80 }, { "k": "aubergine", "q": 80 }, { "k": "pepper", "q": 50 }, { "k": "onion", "q": 40 }, { "k": "tomato", "q": 60 }, { "k": "paste", "q": 1 }, { "k": "garlic", "q": 1 }, { "k": "oregano", "q": 0, "alt": "1 tsp" }, { "k": "thyme", "q": 0, "alt": "½ tsp" }, { "k": "oil", "q": 15 }, { "k": "feta", "q": 70 }
   ],
   "d": [ { "s": "Heat the oven to 200 °C.", "t": 10 }, { "s": "Slice the potatoes thinly, about ½ cm. Slice the courgette, aubergine, pepper and onion a bit thicker.", "use": [ "280 g potatoes", "250 g vegetables" ] }, { "s": "Grate the tomato and mix it with the tomato paste, garlic, herbs, salt and oil. Toss everything in a small baking dish.", "use": [ "60 g tomato", "1 tsp tomato paste", "15 g oil" ] }, { "s": "Cover with foil and bake.", "t": 40 }, { "s": "Take off the foil and bake until the edges caramelise and the potatoes are soft.", "t": 25 }, { "s": "Let it cool a little and crumble the feta over the top.", "use": [ "70 g feta" ] }
   ],
   "slots": [ 1
   ],
   "img": "briam"
  },
  "pizza": {
   "n": "Pizza margherita",
   "s": "Your free meal, out and by someone else",
   "m": 0,
   "i": [],
   "d": [],
   "out": "No cooking tonight. Pizza is the plan, but any dish you love counts.",
   "slots": [ 1, 3
   ],
   "img": "pizza"
  },
  "livornese": {
   "n": "Merluzzo alla livornese",
   "s": "Tuscan cod with tomato, olives and capers",
   "m": 25,
   "src": { "n": "Chez Bibia", "u": "https://blog.giallozafferano.it/chezbibia/merluzzo-alla-livornese/"
   },
   "i": [ { "k": "cod", "q": 180 }, { "k": "polpa", "q": 150 }, { "k": "olives", "q": 4 }, { "k": "capers", "q": 1 }, { "k": "garlic", "q": 1 }, { "k": "parsley", "q": 0.25 }, { "k": "oil", "q": 10 }, { "k": "rocket", "q": 50 }, { "k": "bread", "q": 60 }
   ],
   "d": [ { "s": "Pat the cod dry. Warm the oil with the garlic over gentle heat until it smells good.", "use": [ "180 g cod", "10 g oil", "1 garlic clove" ], "t": 2 }, { "s": "Turn up the heat and sear the cod briefly on both sides.", "t": 2 }, { "s": "Add the tomato, olives and capers. Cover and simmer gently until the fish flakes easily.", "use": [ "150 g tomato pulp", "4 olives", "1 tsp capers" ], "t": 10 }, { "s": "Scatter the parsley. Serve with the rocket, and toast the bread for the sauce.", "use": [ "50 g rocket", "60 g bread" ] }
   ],
   "slots": [ 3
   ],
   "img": "livornese",
   "eve": { "n": "Thaw the cod", "m": 1, "d": [ { "s": "If your cod is frozen, move it to the fridge now.", "use": [ "180 g cod" ] } ]
   }
  },
  "ga": {
   "n": "Gà xào sả ớt",
   "s": "Vietnamese lemongrass chilli chicken",
   "m": 25,
   "img": "chicken",
   "src": { "n": "VnExpress", "u": "https://vnexpress.net/doi-song-cooking-cach-lam-mon-ga-xao-sa-ot-4882412.html"
   },
   "i": [ { "k": "chicken", "q": 150 }, { "k": "jasmine", "q": 40 }, { "k": "pakchoi", "q": 150 }, { "k": "lemongrass", "q": 2 }, { "k": "shallot", "q": 1 }, { "k": "garlic", "q": 2 }, { "k": "chilli", "q": 1 }, { "k": "fishsauce", "q": 1 }, { "k": "turmeric", "q": 0, "alt": "a pinch" }, { "k": "sugar", "q": 0, "alt": "½ tsp" }, { "k": "oil", "q": 10 }
   ],
   "d": [ { "s": "Slice the chicken thinly. Mince the soft inner part of the lemongrass. Mix half of it with the chicken, fish sauce, turmeric and sugar.", "use": [ "150 g chicken", "2 stalks lemongrass", "1 tsp fish sauce", "½ tsp sugar" ], "t": 15 }, { "s": "Rinse the rice and cook it covered over low heat with 80 ml water. Then leave it closed.", "use": [ "40 g jasmine rice" ], "t": 11 }, { "s": "Chop the garlic, shallot and chilli. Cut the pak choi.", "use": [ "2 garlic cloves", "1 shallot", "1 chilli", "150 g pak choi" ] }, { "s": "Heat most of the oil. Fry the rest of the lemongrass, then the shallot and half the garlic, until fragrant.", "use": [ "7 g oil" ], "t": 1 }, { "s": "Turn the heat up high and stir-fry the chicken fast until golden and cooked through. Add the chilli at the end.", "t": 5 }, { "s": "Take the chicken out. In the same pan, stir-fry the pak choi with the last oil and garlic. Serve with the rice.", "use": [ "3 g oil" ], "t": 3 }
   ],
   "slots": [ 3
   ]
  },
  "tagliata": {
   "n": "Tagliata with rocket",
   "s": "Tuscan sliced steak, tomatoes, Parmigiano",
   "m": 15,
   "src": { "n": "Studenti ai fornelli", "u": "https://blog.giallozafferano.it/studentiaifornelli/tagliata-rucola-grana-tenerissima/"
   },
   "i": [ { "k": "beef", "q": 130 }, { "k": "rocket", "q": 50 }, { "k": "cherry", "q": 150 }, { "k": "parm", "q": 10 }, { "k": "oil", "q": 10 }, { "k": "balsamic", "q": 0, "alt": "a few drops" }, { "k": "bread", "q": 60 }
   ],
   "d": [ { "s": "Take the steak out of the fridge so it loses its chill, and pat it dry.", "use": [ "130 g steak" ], "t": 15 }, { "s": "Halve the tomatoes and lay them on a plate with the rocket.", "use": [ "150 g cherry tomatoes", "50 g rocket" ] }, { "s": "Heat a pan until it almost smokes. Sear the first side without moving it.", "t": 2 }, { "s": "Turn it and sear the other side. Give it a minute more if you like it less pink.", "t": 2 }, { "s": "Rest the steak on a board and toast the bread.", "use": [ "60 g bread" ], "t": 4 }, { "s": "Slice it against the grain and lay it on the rocket. Dress with the oil, balsamic, salt and shaved Parmigiano.", "use": [ "10 g oil", "10 g Parmigiano" ] }
   ],
   "slots": [ 3
   ],
   "img": "tagliata"
  },
  "gyeran": {
   "n": "Gyeranjjim",
   "s": "Korean steamed eggs, spinach and rice",
   "m": 25,
   "src": { "n": "Maangchi", "u": "https://www.maangchi.com/recipe/gyeranjjim"
   },
   "i": [ { "k": "egg", "q": 2 }, { "k": "white", "q": 100 }, { "k": "sushi", "q": 40 }, { "k": "spinach", "q": 150 }, { "k": "fishsauce", "q": 1 }, { "k": "springonion", "q": 1 }, { "k": "sesame", "q": 3 }, { "k": "sesoil", "q": 5 }, { "k": "garlic", "q": 1 }
   ],
   "d": [ { "s": "Rinse the rice and cook it covered over low heat with 60 ml water. Then leave it closed.", "use": [ "40 g rice" ], "t": 13 }, { "s": "Whisk the eggs, egg white, 120 ml water and the fish sauce. Pour into a heatproof bowl.", "use": [ "2 eggs", "100 ml egg white", "1 tsp fish sauce" ] }, { "s": "Set the bowl in a pan with a little simmering water. Cover and steam over low heat until puffed and just set.", "t": 13 }, { "s": "Meanwhile, wilt the spinach in boiling water for 30 seconds. Rinse it cold and squeeze it dry.", "use": [ "150 g spinach" ] }, { "s": "Dress the spinach with the sesame oil, a little crushed garlic and salt.", "use": [ "5 g sesame oil", "1 garlic clove" ] }, { "s": "Top the eggs with spring onion and sesame. Eat with the rice.", "use": [ "1 spring onion", "3 g sesame" ] }
   ],
   "slots": [ 3
   ],
   "img": "gyeran"
  },
  "scaloppine": {
   "n": "Scaloppine al limone",
   "s": "Lemon chicken with crisp potatoes",
   "m": 20,
   "src": { "n": "Dissapore", "u": "https://www.dissapore.com/ricette/scaloppine-di-pollo-al-limone/"
   },
   "i": [ { "k": "chicken", "q": 150 }, { "k": "flour", "q": 5 }, { "k": "lemon", "q": 1 }, { "k": "parsley", "q": 0.25 }, { "k": "potato", "q": 180 }, { "k": "courgette", "q": 150 }, { "k": "oil", "q": 10 }
   ],
   "d": [ { "s": "Cube the potatoes you boiled last night and slice the courgette. Crisp them in half the oil.", "use": [ "180 g boiled potatoes", "150 g courgette", "5 g oil" ], "t": 10 }, { "s": "Cut the chicken into thin slices and pound them flat between baking paper. Dust with the flour.", "use": [ "150 g chicken", "5 g flour" ] }, { "s": "Move the vegetables to a plate. Heat the rest of the oil and sear the chicken on the first side.", "use": [ "5 g oil" ], "t": 2 }, { "s": "Turn it and cook until there is no pink inside.", "t": 2 }, { "s": "Off the heat, pour in the lemon juice and turn the slices until it thickens into a glaze. Finish with parsley.", "use": [ "1 lemon" ] }
   ],
   "slots": [ 3
   ],
   "img": "scaloppine",
   "eve": { "n": "Boil potatoes", "m": 20, "first": true, "d": [ { "s": "Boil 180 g of potatoes in their skins for tomorrow’s dinner. If lunch needs potatoes too, put them in the same pot.", "use": [ "180 g potatoes" ], "t": 20 } ]
   }
  },
  "tsipoura": {
   "n": "Grilled sea bream",
   "s": "Greek tsipoura with lemon and oil",
   "m": 20,
   "src": { "n": "Akis Petretzikis", "u": "https://akispetretzikis.com/en/recipe/grilled-sea-bream"
   },
   "i": [ { "k": "dorade", "q": 180 }, { "k": "potato", "q": 180 }, { "k": "beans", "q": 150 }, { "k": "lemon", "q": 0.5 }, { "k": "mustard", "q": 0, "alt": "a dab" }, { "k": "oregano", "q": 0, "alt": "½ tsp" }, { "k": "parsley", "q": 0.25 }, { "k": "oil", "q": 10 }
   ],
   "d": [ { "s": "Shake the oil with the lemon juice, mustard and oregano until creamy. This is the ladolemono.", "use": [ "10 g oil", "½ lemon", "a dab of mustard" ] }, { "s": "Cook the green beans until just tender. Add the boiled potatoes for the last 2 minutes to warm them.", "use": [ "150 g green beans", "180 g boiled potatoes" ], "t": 6 }, { "s": "Dry the fish well. Lay it skin side down in a very hot non-stick or grill pan and press it flat for a moment.", "use": [ "180 g sea bream" ], "t": 4 }, { "s": "Turn it for the last minute, until it flakes.", "t": 1 }, { "s": "Plate it with the potatoes and beans. Spoon the dressing over and add parsley." }
   ],
   "slots": [ 3
   ],
   "img": "tsipoura",
   "eve": { "n": "Boil potatoes", "m": 20, "first": true, "d": [ { "s": "Boil 180 g of potatoes in their skins for tomorrow’s dinner. If lunch needs potatoes too, put them in the same pot.", "use": [ "180 g potatoes" ], "t": 20 } ]
   }
  },
  "sando": {
   "n": "Dashimaki tamago sando",
   "s": "Kyoto omelette sandwich, cucumber salad",
   "m": 15,
   "src": { "n": "Kyoto Kurasu", "u": "https://kyotokurasu.jp/live/recipe/64784"
   },
   "i": [ { "k": "egg", "q": 2 }, { "k": "white", "q": 100 }, { "k": "dashi", "q": 30 }, { "k": "soy", "q": 1 }, { "k": "sugar", "q": 0, "alt": "a pinch" }, { "k": "oil", "q": 5 }, { "k": "mustard", "q": 0, "alt": "a thin layer" }, { "k": "bread", "q": 60 }, { "k": "cucumber", "q": 75 }, { "k": "tomato", "q": 75 }, { "k": "ricevin", "q": 1 }
   ],
   "d": [ { "s": "Slice the cucumber and tomato. Dress them with the rice vinegar and a pinch of salt.", "use": [ "75 g cucumber", "75 g tomato", "1 tsp rice vinegar" ] }, { "s": "Beat the eggs and egg white with the dashi, soy sauce and sugar.", "use": [ "2 eggs", "100 ml egg white", "30 ml dashi", "1 tsp soy" ] }, { "s": "Oil a small pan over gentle heat. Pour in a third of the egg. When it is almost set, roll it to one side.", "use": [ "5 g oil" ], "t": 2 }, { "s": "Pour in the next third and let it run under the roll. Roll again, then repeat with the rest.", "t": 4 }, { "s": "Wrap the omelette in cling film and let it firm up.", "t": 5 }, { "s": "Spread the bread with mustard, put the omelette between the slices and cut it in half.", "use": [ "60 g bread" ] }
   ],
   "slots": [ 3
   ],
   "img": "sando"
  },
  "yogpear": {
   "n": "Yoghurt with pear, walnuts and biscuit crumble",
   "s": "Like a pear crumble, without the oven",
   "m": 4,
   "img": "yogpear",
   "slots": [ 0
   ],
   "i": [ { "k": "fage", "q": 200 }, { "k": "pear", "q": 1 }, { "k": "biscuits", "q": 2 }, { "k": "walnuts", "q": 2 }, { "k": "cinnamon", "q": 0, "alt": "a pinch" }
   ],
   "d": [ { "s": "Spoon the yoghurt into a bowl.", "use": [ "200 g yoghurt" ] }, { "s": "Slice the pear and lay it on one side.", "use": [ "1 pear" ] }, { "s": "Crush the biscuits with the walnuts and cinnamon in your hand, and drop them on the other side.", "use": [ "2 biscuits", "2 walnuts" ] }
   ]
  },
  "yogbar": {
   "n": "Banana, oat and cocoa bars",
   "s": "With yoghurt and mandarins",
   "m": 45,
   "img": "yogbar",
   "slots": [ 0
   ],
   "makes": "One tray gives 8 bars, so 4 breakfasts. Freeze the rest.",
   "keep": "Bars keep 3 days in the fridge, or freeze them and take two out the night before.",
   "src": { "n": "@intensive21.official on Instagram", "u": "https://www.instagram.com/p/C4ki57fN0JW/"
   },
   "i": [ { "k": "fage", "q": 200 }, { "k": "mandarin", "q": 2 }, { "k": "banana", "q": 1, "alt": "1, very ripe", "base": "tray" }, { "k": "oats", "q": 50, "alt": "50 g for the tray", "base": "tray" }, { "k": "coconut", "q": 20, "alt": "20 g for the tray", "base": "tray" }, { "k": "hazel", "q": 30, "alt": "30 g for the tray", "base": "tray" }, { "k": "almonds", "q": 24, "alt": "24 for the tray", "base": "tray" }, { "k": "cocoa", "q": 1, "alt": "1 tbsp for the tray", "base": "tray" }
   ],
   "d": [ { "s": "Bars in the freezer or fridge already? Go straight to the last step." }, { "s": "Heat the oven to 180 °C. Mash the banana with a fork until smooth.", "use": [ "1 very ripe banana" ], "t": 10 }, { "s": "Chop the nuts roughly. Mix everything into the banana.", "use": [ "50 g oats", "20 g coconut flour", "30 g hazelnuts", "24 almonds", "1 tbsp cocoa" ] }, { "s": "Press it onto baking paper, about 1 cm thick. Mark 8 bars with a knife." }, { "s": "Bake until firm and dry on top.", "t": 30 }, { "s": "Eat two bars with the yoghurt and mandarins.", "use": [ "2 bars", "200 g yoghurt", "2 mandarins" ] }
   ],
   "eve": { "n": "Take two bars out of the freezer", "m": 1, "d": [ { "s": "Put two oat bars in the fridge for breakfast. No bars left? Bake a tray tonight, it needs 10 minutes of work.", "use": [ "2 bars" ] } ]
   }
  },
  "mandalm": {
   "n": "Mandarins and almonds",
   "s": "For a rest day",
   "m": 1,
   "slots": [ 2
   ],
   "img": "mandalm",
   "i": [ { "k": "mandarin", "q": 2 }, { "k": "almonds", "q": 10 }
   ],
   "d": [ { "s": "Peel the mandarins, count out the almonds, done.", "use": [ "2 mandarins", "10 almonds" ] }
   ]
  },
  "sformato": {
   "n": "Sformato of sweet potato and cavolo nero",
   "s": "Baked in layers, with feta",
   "m": 60,
   "img": "sformato",
   "slots": [ 1
   ],
   "keep": "Keeps 3 days in the fridge. Good warm or cold.",
   "src": { "n": "@carmen.rose on Instagram", "u": "https://www.instagram.com/p/CljbS7gDfsa/"
   },
   "i": [ { "k": "sweet", "q": 250 }, { "k": "kale", "q": 100 }, { "k": "feta", "q": 70 }, { "k": "oil", "q": 12 }, { "k": "thyme", "q": 0, "alt": "½ tsp" }
   ],
   "d": [ { "s": "Heat the oven to 180 °C.", "t": 10 }, { "s": "Peel the sweet potato and slice it as thinly as you can, 2 to 3 mm. Toss with the oil, thyme, pepper and very little salt.", "use": [ "250 g sweet potato", "12 g oil" ] }, { "s": "Pull the cavolo nero leaves off their hard stalks and tear them up.", "use": [ "100 g cavolo nero" ] }, { "s": "Line a small loaf tin with baking paper. Layer sweet potato, cavolo nero and a little feta. Repeat, and end with sweet potato.", "use": [ "half the feta" ] }, { "s": "Lay baking paper and something heavy on top, then bake.", "t": 32 }, { "s": "Take the weight off, add the rest of the feta and bake until golden.", "use": [ "the rest of the feta" ], "t": 12 }, { "s": "Let it rest for 10 minutes so it cuts cleanly.", "t": 10 }
   ],
   "eve": { "n": "Bake the sformato", "m": 60, "d": [ { "s": "Heat the oven to 180 °C.", "t": 10 }, { "s": "Peel the sweet potato and slice it as thinly as you can, 2 to 3 mm. Toss with the oil, thyme, pepper and very little salt.", "use": [ "250 g sweet potato", "12 g oil" ] }, { "s": "Pull the cavolo nero leaves off their hard stalks and tear them up.", "use": [ "100 g cavolo nero" ] }, { "s": "Line a small loaf tin with baking paper. Layer sweet potato, cavolo nero and a little feta. Repeat, and end with sweet potato.", "use": [ "half the feta" ] }, { "s": "Lay baking paper and something heavy on top, then bake.", "t": 32 }, { "s": "Take the weight off, add the rest of the feta and bake until golden.", "use": [ "the rest of the feta" ], "t": 12 }, { "s": "Let it cool, cut it and put it in the fridge for tomorrow." } ]
   }
  },
  "pollo": {
   "n": "Chicken with lemon, soy and rosemary",
   "s": "With broccoli and bread",
   "m": 25,
   "img": "pollo",
   "slots": [ 1
   ],
   "fz": "Marinated chicken",
   "keep": "Cooked chicken keeps 3 days in the fridge.",
   "src": { "n": "@cristinanicolini90 on Instagram", "u": "https://www.instagram.com/p/CwxvURptJBG/"
   },
   "i": [ { "k": "chicken", "q": 180, "base": 1 }, { "k": "soy", "q": 1, "base": 1 }, { "k": "lemon", "q": 0.5, "base": 1 }, { "k": "garlic", "q": 1, "base": 1 }, { "k": "ginger", "q": 1, "base": 1 }, { "k": "rosemary", "q": 1, "base": 1 }, { "k": "sage", "q": 2, "base": 1 }, { "k": "oil", "q": 5, "base": 1 }, { "k": "flour", "q": 5 }, { "k": "oil", "q": 7 }, { "k": "broccoli", "q": 150 }, { "k": "bread", "q": 75 }
   ],
   "d": [ { "s": "Mix the soy, lemon juice, garlic, ginger, rosemary, sage and oil. Coat the chicken and leave it in the fridge for at least an hour. From the freezer it is already marinated.", "use": [ "180 g chicken", "1 tsp soy sauce", "½ lemon", "1 garlic clove", "5 g oil" ] }, { "s": "Cut the broccoli small. Cook it in a pan with a splash of water and the lid on, then uncover and add a few drops of oil.", "use": [ "150 g broccoli" ], "t": 7 }, { "s": "Lift the chicken out and keep the marinade. Pat the chicken dry, dust it with the flour and brown it well in the rest of the oil.", "use": [ "5 g flour", "7 g oil" ], "t": 8 }, { "s": "Pour in the marinade with a splash of water. Let it boil and turn the chicken in it until glossy and cooked through, with no pink inside.", "t": 4 }, { "s": "Slice it and eat it with the broccoli and bread.", "use": [ "75 g bread" ] }
   ],
   "eve2": { "n": "Thaw the marinated chicken", "m": 1, "d": [ { "s": "Move one bag of marinated chicken from the freezer to the fridge. It gets cooked tomorrow evening.", "use": [ "1 bag of chicken" ] } ]
   },
   "eve": { "n": "Cook the lemon and rosemary chicken", "m": 25, "d": [ { "s": "Cut the broccoli small. Cook it in a pan with a splash of water and the lid on, then uncover and add a few drops of oil.", "use": [ "150 g broccoli" ], "t": 7 }, { "s": "Lift the chicken out and keep the marinade. Pat the chicken dry, dust it with the flour and brown it well in the rest of the oil.", "use": [ "5 g flour", "7 g oil" ], "t": 8 }, { "s": "Pour in the marinade with a splash of water. Let it boil and turn the chicken in it until glossy and cooked through, with no pink inside.", "t": 4 }, { "s": "Let it cool, slice it and pack it with the broccoli. Take the bread with you tomorrow.", "use": [ "75 g bread" ] } ]
   }
  },
  "tonno": {
   "n": "Potatoes, tuna and radicchio",
   "s": "Insalata di patate, tonno e finocchio",
   "m": 30,
   "img": "tonno",
   "slots": [ 1
   ],
   "keep": "Eat within 1 to 2 days. Add the radicchio on the day.",
   "i": [ { "k": "potato", "q": 250 }, { "k": "tuna", "q": 150 }, { "k": "radicchio", "q": 80 }, { "k": "fennel", "q": 80 }, { "k": "capers", "q": 1 }, { "k": "parsley", "q": 0.25 }, { "k": "lemon", "q": 0.5 }, { "k": "oil", "q": 15 }
   ],
   "d": [ { "s": "Boil the potatoes in their skins until a knife slides in.", "use": [ "250 g potatoes" ], "t": 20 }, { "s": "Peel and cube them while still warm. Dress straight away with the oil, lemon, capers and parsley.", "use": [ "15 g oil", "½ lemon", "1 tsp capers" ] }, { "s": "Slice the fennel very thinly and shred the radicchio.", "use": [ "80 g fennel", "80 g radicchio" ] }, { "s": "Toss everything with the tuna.", "use": [ "150 g tuna" ] }
   ],
   "eve": { "n": "Make the potato and tuna salad", "m": 30, "d": [ { "s": "Boil the lunch potatoes in their skins, or take them from the pot you already have on.", "use": [ "250 g potatoes" ], "t": 20 }, { "s": "Peel and cube them while warm. Dress with the oil, lemon, capers and parsley.", "use": [ "15 g oil", "½ lemon", "1 tsp capers" ] }, { "s": "Slice the fennel thinly and add it with the tuna. Put it in the fridge.", "use": [ "80 g fennel", "150 g tuna" ] }, { "s": "Shred the radicchio into a separate box, so it stays crisp.", "use": [ "80 g radicchio" ] } ]
   }
  },
  "piadina": {
   "n": "Piadina with frittata and spinach",
   "s": "Romagna’s flatbread, folded warm",
   "m": 15,
   "img": "piadina",
   "slots": [ 1, 3
   ],
   "src": { "n": "@giuseppe_healthy on Instagram", "u": "https://www.instagram.com/p/CyA5r87KJIv/"
   },
   "i": [ { "k": "piadina", "q": 75 }, { "k": "egg", "q": 2 }, { "k": "white", "q": 100 }, { "k": "spinach", "q": 100 }, { "k": "oil", "q": 8 }, { "k": "garlic", "q": 1 }
   ],
   "d": [ { "s": "Wilt the spinach with the garlic and a few drops of oil. Squeeze out the water.", "use": [ "100 g spinach", "1 garlic clove" ], "t": 3 }, { "s": "Beat the eggs and egg white with pepper and a little salt.", "use": [ "2 eggs", "100 ml egg white" ] }, { "s": "Heat the rest of the oil in a pan. Pour in the eggs, add the spinach and cook over medium heat until almost set.", "use": [ "8 g oil" ], "t": 4 }, { "s": "Turn the frittata with the help of a plate and finish the other side.", "t": 2 }, { "s": "Warm the piadina in a hot dry pan until it blisters, about 1 minute a side.", "use": [ "1 piadina" ] }, { "s": "Put the frittata inside, fold and cut in half." }
   ]
  },
  "orata": {
   "n": "Orata with fennel and orange",
   "s": "Sicilian flavours, baked in one dish",
   "m": 35,
   "img": "orata",
   "slots": [ 1, 3
   ],
   "src": { "n": "@_wanna_fit on Instagram", "u": "https://www.instagram.com/p/C2KTAjkIj3E/"
   },
   "i": [ { "k": "dorade", "q": 180 }, { "k": "fennel", "q": 200 }, { "k": "orange", "q": 0.5 }, { "k": "olives", "q": 4 }, { "k": "parsley", "q": 0.25 }, { "k": "oil", "q": 12 }, { "k": "bread", "q": 75 }
   ],
   "d": [ { "s": "Heat the oven to 200 °C.", "t": 10 }, { "s": "Slice the fennel thinly. Spread it in a baking dish with half the oil, a little salt and a splash of water.", "use": [ "200 g fennel", "6 g oil" ] }, { "s": "Bake the fennel alone first, so it turns soft and sweet.", "t": 15 }, { "s": "Slice the orange. Lay the fish on the fennel, skin side up, with the orange and olives around it. Add the rest of the oil.", "use": [ "180 g sea bream", "½ orange", "4 olives", "6 g oil" ] }, { "s": "Bake until the fish flakes easily.", "t": 10 }, { "s": "Finish with parsley and eat with the bread.", "use": [ "75 g bread" ] }
   ],
   "eve": { "n": "Thaw tomorrow’s sea bream", "m": 1, "d": [ { "s": "If your sea bream is frozen, move it to the fridge now.", "use": [ "180 g sea bream" ] } ]
   }
  },
  "polpette": {
   "n": "Polpette al sugo with cavolo nero",
   "s": "Chicken meatballs, tomato, potatoes",
   "m": 40,
   "img": "polpette",
   "slots": [ 3
   ],
   "fz": "Polpette al sugo",
   "keep": "Polpette keep 3 days in the fridge and freeze well in their sauce.",
   "i": [ { "k": "mince", "q": 150, "base": 1 }, { "k": "bread", "q": 10, "base": 1 }, { "k": "egg", "q": 0.5, "base": 1 }, { "k": "parsley", "q": 0.25, "base": 1 }, { "k": "garlic", "q": 1, "base": 1 }, { "k": "polpa", "q": 100, "base": 1 }, { "k": "oil", "q": 5 }, { "k": "kale", "q": 150 }, { "k": "potato", "q": 180 }
   ],
   "d": [ { "s": "Using polpette from the freezer or fridge? Skip to step 5 and warm them gently in their sauce until piping hot." }, { "s": "Soak the bread in a little water and squeeze it out. Mix with the mince, egg, parsley, pepper and a little salt.", "use": [ "150 g mince", "10 g bread", "½ egg" ] }, { "s": "Roll 6 or 7 small balls with wet hands. Brown them all over in half the oil.", "use": [ "2 g oil" ], "t": 6 }, { "s": "Add the garlic and tomato pulp. Cover and simmer until there is no pink inside.", "use": [ "100 g tomato pulp", "1 garlic clove" ], "t": 15 }, { "s": "Cube the potatoes small and boil them until just tender.", "use": [ "180 g potatoes" ], "t": 10 }, { "s": "Pull the cavolo nero off its stalks and slice it. Cook it in a pan with the rest of the oil and a splash of water, lid on.", "use": [ "150 g cavolo nero", "3 g oil" ], "t": 8 }, { "s": "Toss the potatoes with the cavolo nero for a minute. Serve with the polpette." }
   ],
   "eve": { "n": "Thaw the polpette", "m": 1, "d": [ { "s": "If tomorrow’s polpette are in the freezer, move one tub to the fridge.", "use": [ "1 tub of polpette" ] } ]
   }
  },
  "burger": {
   "n": "Hamburger with radicchio",
   "s": "Lean beef, soft onion, fennel and apple salad",
   "m": 20,
   "img": "burger",
   "slots": [ 3
   ],
   "fz": "Burger patties",
   "keep": "Freeze raw patties flat, with baking paper between them. Only use mince that hasn’t been frozen before.",
   "i": [ { "k": "tartaar", "q": 140, "base": 1 }, { "k": "roll", "q": 60 }, { "k": "onion", "q": 40 }, { "k": "radicchio", "q": 30 }, { "k": "fennel", "q": 80 }, { "k": "apple", "q": 0.25 }, { "k": "mustard", "q": 0, "alt": "a thin layer" }, { "k": "lemon", "q": 0.25 }, { "k": "oil", "q": 10 }
   ],
   "d": [ { "s": "Shape the mince into a flat patty, a bit wider than the roll. Press a dent in the middle so it stays flat.", "use": [ "140 g lean beef mince" ] }, { "s": "Slice the onion and cook it slowly in half the oil until soft and golden.", "use": [ "40 g onion", "5 g oil" ], "t": 8 }, { "s": "Slice the fennel and apple thinly. Dress with the lemon and the rest of the oil.", "use": [ "80 g fennel", "¼ apple", "¼ lemon", "5 g oil" ] }, { "s": "Get the pan very hot. Salt the patty and cook the first side without pressing it.", "t": 4 }, { "s": "Turn it and cook until there is no pink left. Mince should be cooked through.", "t": 4 }, { "s": "Toast the roll in the same pan. Fill it with mustard, radicchio, patty and onion.", "use": [ "60 g roll", "30 g radicchio" ] }
   ],
   "eve": { "n": "Thaw the burger", "m": 1, "d": [ { "s": "Move one patty from the freezer to the fridge.", "use": [ "1 burger patty" ] } ]
   }
  },
  "rolls": {
   "n": "Prawn and cabbage rolls",
   "s": "In a light dashi broth, with rice",
   "m": 35,
   "img": "rolls",
   "slots": [ 3
   ],
   "src": { "n": "@eatswithjamie on Instagram", "u": "https://www.instagram.com/p/DAACe-Eu5ng/"
   },
   "i": [ { "k": "prawns", "q": 180 }, { "k": "napa", "q": 200 }, { "k": "carrot", "q": 50 }, { "k": "spinach", "q": 60 }, { "k": "mushroom", "q": 40 }, { "k": "springonion", "q": 1 }, { "k": "dashi", "q": 250 }, { "k": "soy", "q": 2 }, { "k": "sesoil", "q": 5 }, { "k": "sushi", "q": 40 }
   ],
   "d": [ { "s": "Rinse the rice and cook it covered over low heat with 60 ml water. Then leave it closed.", "use": [ "40 g rice" ], "t": 13 }, { "s": "Dip 4 big cabbage leaves in boiling water until they bend. Pat them dry.", "use": [ "4 leaves, about 200 g" ], "t": 2 }, { "s": "Chop the prawns to a coarse paste. Mix with the sesame oil and pepper.", "use": [ "180 g prawns", "5 g sesame oil" ] }, { "s": "Grate the carrot. Lay some prawn, carrot, mushroom and spinach on each leaf, then roll it up tightly.", "use": [ "50 g carrot", "40 g mushrooms", "60 g spinach" ] }, { "s": "Cut the rolls in half and stand them in a small pan, close together." }, { "s": "Pour in the dashi and soy sauce. Cover and simmer until the prawns are pink and firm all the way through.", "use": [ "250 ml dashi", "2 tsp soy sauce" ], "t": 8 }, { "s": "Scatter the spring onion. Eat with the rice and drink the broth.", "use": [ "1 spring onion" ] }
   ],
   "eve": { "n": "Thaw tomorrow’s prawns", "m": 1, "d": [ { "s": "If your prawns are frozen, move them to the fridge now.", "use": [ "180 g prawns" ] } ]
   }
  },
  "cavolo": {
   "n": "Cauliflower “risotto” with chickpeas",
   "s": "Warm spices, sweet potato, one pan",
   "m": 40,
   "slots": [ 1
   ],
   "keep": "Keeps 3 days in the fridge.",
   "src": { "n": "@cuoriveggie on Instagram", "u": "https://www.instagram.com/p/CyLxZ26IqL3/"
   },
   "i": [ { "k": "cauliflower", "q": 200 }, { "k": "chickpeas", "q": 150 }, { "k": "sweet", "q": 150 }, { "k": "onion", "q": 40 }, { "k": "carrot", "q": 40 }, { "k": "paste", "q": 2 }, { "k": "garlic", "q": 1 }, { "k": "ginger", "q": 1 }, { "k": "cumin", "q": 0, "alt": "½ tsp" }, { "k": "paprika", "q": 0, "alt": "½ tsp" }, { "k": "turmeric", "q": 0, "alt": "½ tsp" }, { "k": "cinnamon", "q": 0, "alt": "a pinch" }, { "k": "oil", "q": 15 }
   ],
   "d": [ { "s": "Chop the cauliflower into rice-sized pieces. Slice the tender leaves and stalk too, nothing is wasted.", "use": [ "200 g cauliflower" ] }, { "s": "Toast the spices, garlic and ginger in the oil for a moment. Add the onion and carrot.", "use": [ "15 g oil", "40 g onion", "40 g carrot" ], "t": 5 }, { "s": "Add the sweet potato in small cubes with a splash of hot water. Cover.", "use": [ "150 g sweet potato" ], "t": 5 }, { "s": "Add the cauliflower, chickpeas, tomato paste and a little more water. Cover and cook.", "use": [ "150 g chickpeas", "2 tsp tomato paste" ], "t": 15 }, { "s": "Take off the lid and let it dry out a little.", "t": 5 }
   ],
   "img": "cavolo"
  },
  "goulash": {
   "n": "Bean goulash",
   "s": "Paprika, potato and slow-cooked beans",
   "m": 80,
   "slots": [ 1
   ],
   "keep": "Keeps 4 days in the fridge and freezes well.",
   "src": { "n": "@di.pazza on Instagram", "u": "https://www.instagram.com/p/CtOSVFSotTM/"
   },
   "i": [ { "k": "borlotti", "q": 150 }, { "k": "potato", "q": 80 }, { "k": "onion", "q": 40 }, { "k": "carrot", "q": 30 }, { "k": "garlic", "q": 1 }, { "k": "paste", "q": 1 }, { "k": "paprika", "q": 0, "alt": "½ tbsp" }, { "k": "cumin", "q": 0, "alt": "¼ tsp" }, { "k": "bay", "q": 1 }, { "k": "oil", "q": 15 }, { "k": "bread", "q": 50 }
   ],
   "d": [ { "s": "Cut the potato in cubes, chop the onion, slice the carrot and garlic.", "use": [ "80 g potato", "40 g onion", "30 g carrot", "1 garlic clove" ] }, { "s": "Soften the vegetables gently in the oil.", "use": [ "15 g oil" ], "t": 10 }, { "s": "Stir in the paprika, cumin and tomato paste.", "use": [ "½ tbsp paprika", "1 tsp tomato paste" ] }, { "s": "Add the beans, bay leaf and 350 ml hot water. Cover and simmer very gently.", "use": [ "150 g beans", "1 bay leaf" ], "t": 60 }, { "s": "Eat it with the bread.", "use": [ "50 g bread" ] }
   ],
   "img": "goulash"
  },
  "calamari": {
   "n": "Pasta with squid and peas",
   "s": "Calamari e piselli, eaten with a spoon",
   "m": 40,
   "slots": [ 1
   ],
   "src": { "n": "@giallozafferano on Instagram", "u": "https://www.instagram.com/p/CsMGZ4Mo7ED/"
   },
   "i": [ { "k": "pasta", "q": 70 }, { "k": "squid", "q": 150 }, { "k": "peas", "q": 60 }, { "k": "polpa", "q": 250 }, { "k": "garlic", "q": 1 }, { "k": "parsley", "q": 0.25 }, { "k": "flakes", "q": 0, "alt": "a pinch" }, { "k": "oil", "q": 12 }
   ],
   "d": [ { "s": "Warm the garlic and parsley stalks in half the oil, then take them out. Add the tomato and simmer with the lid on.", "use": [ "250 g tomato pulp", "6 g oil" ], "t": 20 }, { "s": "Add the squid in pieces, the chilli and the peas.", "use": [ "150 g squid", "60 g peas" ], "t": 3 }, { "s": "Add the pasta and hot water a little at a time. Stir often until the pasta is almost done. Check the packet for the time.", "use": [ "70 g pasta" ], "t": 9 }, { "s": "Turn off the heat, cover and let it finish.", "t": 3 }, { "s": "Stir in the rest of the oil and the chopped parsley.", "use": [ "6 g oil" ] }
   ],
   "img": "calamari"
  },
  "burgerceci": {
   "n": "Chickpea and potato burgers",
   "s": "With rosemary, sage and a salad",
   "m": 40,
   "slots": [ 1
   ],
   "keep": "Freeze them cooked. Reheat in a pan or oven.",
   "src": { "n": "@latuanutrizionista on Instagram", "u": "https://www.instagram.com/p/C3aRXJtIyi-/"
   },
   "i": [ { "k": "chickpeas", "q": 150 }, { "k": "potato", "q": 100 }, { "k": "breadcrumbs", "q": 10 }, { "k": "rosemary", "q": 1 }, { "k": "sage", "q": 2 }, { "k": "oil", "q": 12 }, { "k": "radicchio", "q": 80 }, { "k": "lemon", "q": 0.25 }, { "k": "bread", "q": 40 }
   ],
   "d": [ { "s": "Boil the potato in cubes until soft. Drain it very well.", "use": [ "100 g potato" ], "t": 12 }, { "s": "Mash it with the well-drained chickpeas, breadcrumbs, chopped herbs and a little salt.", "use": [ "150 g chickpeas", "10 g breadcrumbs" ] }, { "s": "Shape 2 burgers and let them firm up in the fridge.", "t": 10 }, { "s": "Fry them in half the oil until golden.", "use": [ "6 g oil" ], "t": 4 }, { "s": "Turn them and brown the other side.", "t": 4 }, { "s": "Eat with the radicchio, dressed with lemon and the rest of the oil, and the bread.", "use": [ "80 g radicchio", "6 g oil", "40 g bread" ] }
   ],
   "img": "burgerceci"
  }
 },
 "week": {
  "d0": [
   "yogpb",
   "ceci",
   "nutbread",
   "livornese"
  ],
  "d1": [
   "eggtoast",
   "dal",
   "yogkiwi",
   "polpette"
  ],
  "d2": [
   "yogpear",
   "sformato",
   "banana",
   "burger"
  ],
  "d3": [
   "porridge",
   "pollo",
   "yogkiwi",
   "gyeran"
  ],
  "d4": [
   "yogbar",
   "tonno",
   "nutbread",
   "scaloppine"
  ],
  "d5": [
   "yogalm",
   "piadina",
   "walnuts",
   "pizza"
  ],
  "d6": [
   "jam",
   "orata",
   "mandalm",
   "rolls"
  ]
 },
 "pantry": {
  "onion": {
   "n": "Onion",
   "u": "g",
   "a": "veg"
  },
  "carrot": {
   "n": "Carrot",
   "u": "g",
   "a": "veg"
  },
  "celery": {
   "n": "Celery",
   "u": "g",
   "a": "veg"
  },
  "garlic": {
   "n": "Garlic",
   "u": "cloves",
   "a": "veg"
  },
  "ginger": {
   "n": "Fresh ginger",
   "u": "cm",
   "a": "veg"
  },
  "chilli": {
   "n": "Red chilli",
   "u": "",
   "a": "veg"
  },
  "lemongrass": {
   "n": "Lemongrass (sereh)",
   "u": "stalks",
   "a": "veg"
  },
  "shallot": {
   "n": "Shallot",
   "u": "",
   "a": "veg"
  },
  "springonion": {
   "n": "Spring onion",
   "u": "",
   "a": "veg"
  },
  "tomato": {
   "n": "Tomatoes",
   "u": "g",
   "a": "veg"
  },
  "cherry": {
   "n": "Cherry tomatoes",
   "u": "g",
   "a": "veg"
  },
  "cucumber": {
   "n": "Cucumber",
   "u": "g",
   "a": "veg"
  },
  "cos": {
   "n": "Cos lettuce",
   "u": "g",
   "a": "veg"
  },
  "rocket": {
   "n": "Rocket",
   "u": "g",
   "a": "veg"
  },
  "spinach": {
   "n": "Spinach",
   "u": "g",
   "a": "veg"
  },
  "pakchoi": {
   "n": "Pak choi",
   "u": "g",
   "a": "veg"
  },
  "courgette": {
   "n": "Courgette",
   "u": "g",
   "a": "veg"
  },
  "aubergine": {
   "n": "Aubergine",
   "u": "g",
   "a": "veg"
  },
  "pepper": {
   "n": "Bell pepper",
   "u": "g",
   "a": "veg"
  },
  "beans": {
   "n": "Green beans",
   "u": "g",
   "a": "veg"
  },
  "potato": {
   "n": "Waxy potatoes",
   "u": "g",
   "a": "veg"
  },
  "lemon": {
   "n": "Lemons",
   "u": "",
   "a": "veg"
  },
  "kiwi": {
   "n": "Kiwis",
   "u": "",
   "a": "veg"
  },
  "banana": {
   "n": "Banana",
   "u": "",
   "a": "veg"
  },
  "berries": {
   "n": "Berries, fresh or frozen",
   "u": "g",
   "a": "veg"
  },
  "parsley": {
   "n": "Parsley",
   "u": "bunch",
   "a": "veg"
  },
  "coriander": {
   "n": "Coriander",
   "u": "bunch",
   "a": "veg"
  },
  "rosemary": {
   "n": "Rosemary",
   "u": "sprigs",
   "a": "veg"
  },
  "chicken": {
   "n": "Chicken breast",
   "u": "g",
   "a": "meat"
  },
  "beef": {
   "n": "Lean beef steak (biefstuk)",
   "u": "g",
   "a": "meat"
  },
  "crudo": {
   "n": "Prosciutto crudo",
   "u": "g",
   "a": "meat"
  },
  "cod": {
   "n": "Cod (kabeljauw), frozen is fine",
   "u": "g",
   "a": "meat"
  },
  "dorade": {
   "n": "Sea bream (dorade) fillet",
   "u": "g",
   "a": "meat"
  },
  "fage": {
   "n": "Greek yoghurt 2% (Fage)",
   "u": "g",
   "a": "dairy"
  },
  "ricotta": {
   "n": "Ricotta",
   "u": "g",
   "a": "dairy"
  },
  "feta": {
   "n": "Feta",
   "u": "g",
   "a": "dairy"
  },
  "parm": {
   "n": "Parmigiano Reggiano",
   "u": "g",
   "a": "dairy"
  },
  "cheese": {
   "n": "Light cream cheese",
   "u": "g",
   "a": "dairy"
  },
  "milk": {
   "n": "Semi-skimmed milk",
   "u": "ml",
   "a": "dairy"
  },
  "egg": {
   "n": "Eggs",
   "u": "",
   "a": "dairy"
  },
  "white": {
   "n": "Liquid egg white",
   "u": "ml",
   "a": "dairy"
  },
  "bread": {
   "n": "Wholegrain or sourdough bread",
   "u": "g",
   "a": "dry"
  },
  "pita": {
   "n": "Pita",
   "u": "g",
   "a": "dry"
  },
  "pasta": {
   "n": "Ditalini or pasta mista",
   "u": "g",
   "a": "dry"
  },
  "basmati": {
   "n": "Basmati rice",
   "u": "g",
   "a": "dry"
  },
  "jasmine": {
   "n": "Jasmine rice",
   "u": "g",
   "a": "dry"
  },
  "sushi": {
   "n": "Short-grain rice",
   "u": "g",
   "a": "dry"
  },
  "lentils": {
   "n": "Red lentils, dry",
   "u": "g",
   "a": "dry"
  },
  "chickpeas": {
   "n": "Chickpeas, drained weight",
   "u": "g",
   "a": "dry"
  },
  "oats": {
   "n": "Oats",
   "u": "g",
   "a": "dry"
  },
  "biscuits": {
   "n": "Wholegrain biscuits",
   "u": "",
   "a": "dry"
  },
  "walnuts": {
   "n": "Walnuts",
   "u": "",
   "a": "dry"
  },
  "almonds": {
   "n": "Almonds",
   "u": "",
   "a": "dry"
  },
  "tuna": {
   "n": "Tuna in water, drained weight",
   "u": "g",
   "a": "dry"
  },
  "polpa": {
   "n": "Tomato pulp (polpa)",
   "u": "g",
   "a": "dry"
  },
  "choc": {
   "n": "Dark chocolate 85%",
   "u": "g",
   "a": "dry"
  },
  "oil": {
   "n": "Extra virgin olive oil",
   "u": "g",
   "a": "home"
  },
  "nut": {
   "n": "100% nut butter",
   "u": "tsp",
   "a": "home"
  },
  "honey": {
   "n": "Honey",
   "u": "tsp",
   "a": "home"
  },
  "jam": {
   "n": "Jam",
   "u": "g",
   "a": "home"
  },
  "coffee": {
   "n": "Coffee",
   "u": "",
   "a": "home"
  },
  "coconut": {
   "n": "Coconut flour",
   "u": "g",
   "a": "home"
  },
  "paste": {
   "n": "Tomato paste",
   "u": "tsp",
   "a": "home"
  },
  "olives": {
   "n": "Black olives",
   "u": "",
   "a": "home"
  },
  "capers": {
   "n": "Capers",
   "u": "tsp",
   "a": "home"
  },
  "flour": {
   "n": "Flour",
   "u": "g",
   "a": "home"
  },
  "sugar": {
   "n": "Sugar",
   "u": "",
   "a": "home"
  },
  "mustard": {
   "n": "Dijon mustard or karashi",
   "u": "",
   "a": "home"
  },
  "balsamic": {
   "n": "Balsamic vinegar",
   "u": "",
   "a": "home"
  },
  "fishsauce": {
   "n": "Fish sauce",
   "u": "tsp",
   "a": "home"
  },
  "soy": {
   "n": "Light soy sauce",
   "u": "tsp",
   "a": "home"
  },
  "ricevin": {
   "n": "Rice vinegar",
   "u": "tsp",
   "a": "home"
  },
  "dashi": {
   "n": "Dashi granules",
   "u": "ml",
   "a": "home"
  },
  "sesoil": {
   "n": "Toasted sesame oil",
   "u": "g",
   "a": "home"
  },
  "sesame": {
   "n": "Sesame seeds",
   "u": "g",
   "a": "home"
  },
  "turmeric": {
   "n": "Turmeric",
   "u": "",
   "a": "home"
  },
  "cumin": {
   "n": "Cumin seeds",
   "u": "",
   "a": "home"
  },
  "garam": {
   "n": "Garam masala",
   "u": "",
   "a": "home"
  },
  "paprika": {
   "n": "Paprika",
   "u": "",
   "a": "home"
  },
  "seven": {
   "n": "Lebanese 7-spice",
   "u": "",
   "a": "home"
  },
  "sumac": {
   "n": "Sumac",
   "u": "",
   "a": "home"
  },
  "oregano": {
   "n": "Dried oregano",
   "u": "",
   "a": "home"
  },
  "thyme": {
   "n": "Dried thyme",
   "u": "",
   "a": "home"
  },
  "flakes": {
   "n": "Chilli flakes",
   "u": "",
   "a": "home"
  },
  "cinnamon": {
   "n": "Cinnamon",
   "u": "",
   "a": "home"
  },
  "kale": {
   "n": "Cavolo nero (palmkool)",
   "u": "g",
   "a": "veg"
  },
  "sweet": {
   "n": "Sweet potato",
   "u": "g",
   "a": "veg"
  },
  "fennel": {
   "n": "Fennel",
   "u": "g",
   "a": "veg"
  },
  "radicchio": {
   "n": "Radicchio",
   "u": "g",
   "a": "veg"
  },
  "broccoli": {
   "n": "Broccoli",
   "u": "g",
   "a": "veg"
  },
  "napa": {
   "n": "Chinese cabbage",
   "u": "g",
   "a": "veg"
  },
  "mushroom": {
   "n": "Mushrooms",
   "u": "g",
   "a": "veg"
  },
  "cauliflower": {
   "n": "Cauliflower",
   "u": "g",
   "a": "veg"
  },
  "orange": {
   "n": "Oranges",
   "u": "",
   "a": "veg"
  },
  "mandarin": {
   "n": "Mandarins",
   "u": "",
   "a": "veg"
  },
  "apple": {
   "n": "Apples",
   "u": "",
   "a": "veg"
  },
  "pear": {
   "n": "Pears",
   "u": "",
   "a": "veg"
  },
  "sage": {
   "n": "Sage",
   "u": "leaves",
   "a": "veg"
  },
  "mince": {
   "n": "Chicken mince (kipgehakt)",
   "u": "g",
   "a": "meat"
  },
  "tartaar": {
   "n": "Lean beef mince (tartaar)",
   "u": "g",
   "a": "meat"
  },
  "prawns": {
   "n": "Raw peeled prawns, frozen is fine",
   "u": "g",
   "a": "meat"
  },
  "squid": {
   "n": "Squid, frozen is fine",
   "u": "g",
   "a": "meat"
  },
  "piadina": {
   "n": "Piadina or wholegrain wrap",
   "u": "g",
   "a": "dry"
  },
  "hazel": {
   "n": "Hazelnuts",
   "u": "g",
   "a": "dry"
  },
  "roll": {
   "n": "Wholegrain roll",
   "u": "g",
   "a": "dry"
  },
  "borlotti": {
   "n": "Beans in a tin, drained weight",
   "u": "g",
   "a": "dry"
  },
  "peas": {
   "n": "Frozen peas",
   "u": "g",
   "a": "dry"
  },
  "cocoa": {
   "n": "Cocoa powder, unsweetened",
   "u": "tbsp",
   "a": "home"
  },
  "breadcrumbs": {
   "n": "Breadcrumbs",
   "u": "g",
   "a": "home"
  },
  "bay": {
   "n": "Bay leaves",
   "u": "",
   "a": "home"
  }
 },
 "batch": [
  {
   "r": "dal",
   "k": "Dal",
   "s": "Rinse the lentils. Put them in a pan with 500 ml water and the turmeric. Bring to the boil, then turn it down.",
   "use": [ "120 g red lentils", "½ tsp turmeric"
   ],
   "t": 18
  },
  {
   "r": "ceci",
   "k": "Pasta e ceci",
   "s": "While the lentils simmer, chop the vegetables finely.",
   "use": [ "80 g onion", "50 g carrot", "40 g celery"
   ]
  },
  {
   "r": "ceci",
   "k": "Pasta e ceci",
   "s": "Soften them in a second pan with the garlic and rosemary. Keep the heat low.",
   "use": [ "14 g oil", "2 garlic cloves", "2 sprigs rosemary"
   ],
   "t": 8
  },
  {
   "r": "polpette",
   "k": "Polpette",
   "s": "Soak the bread and squeeze it out. Mix with the mince, egg, parsley, pepper and a little salt. Roll 12 to 14 small balls.",
   "use": [ "300 g chicken mince", "20 g bread", "1 egg", "a handful of parsley"
   ]
  },
  {
   "r": "ceci",
   "k": "Pasta e ceci",
   "s": "Add the chickpeas and tomato pulp to the vegetables. Cover with hot water and simmer.",
   "use": [ "300 g chickpeas, drained", "30 g tomato pulp"
   ],
   "t": 8
  },
  {
   "r": "polpette",
   "k": "Polpette",
   "s": "Brown the polpette all over in a wide pan.",
   "use": [ "5 g oil"
   ],
   "t": 6
  },
  {
   "r": "polpette",
   "k": "Polpette",
   "s": "Add the garlic and tomato pulp. Cover and simmer until there is no pink inside.",
   "use": [ "200 g tomato pulp", "2 garlic cloves"
   ],
   "t": 15
  },
  {
   "r": "dal",
   "k": "Dal",
   "s": "Chop the onion and cook it until golden in the pan you have free.",
   "use": [ "150 g onion", "20 g oil"
   ],
   "t": 8
  },
  {
   "r": "dal",
   "k": "Dal",
   "s": "Add grated ginger, garlic and chilli for 1 minute, then the tomato pulp and garam masala.",
   "use": [ "150 g tomato pulp", "2 cm ginger", "2 garlic cloves", "2 chillies", "½ tsp garam masala"
   ],
   "t": 5
  },
  {
   "r": "ceci",
   "k": "Pasta e ceci",
   "s": "Take out the rosemary. Blend about a third of the chickpeas and stir them back in."
  },
  {
   "r": "dal",
   "k": "Dal",
   "s": "Stir the onion and tomato into the lentils and add salt. Sizzle the cumin in the last oil and pour it over.",
   "use": [ "10 g oil", "1 tsp cumin seeds"
   ]
  },
  {
   "k": "Cool down",
   "s": "Divide each dish into 2 tubs. Leave the lids open so they cool faster, and get them in the fridge or freezer within 2 hours.",
   "use": [ "2 tubs per dish"
   ]
  },
  {
   "r": "pollo",
   "k": "Chicken",
   "s": "Mix the marinade: soy, lemon juice, garlic, ginger, rosemary, sage and oil. Divide the chicken and marinade over 2 freezer bags and press them flat.",
   "use": [ "360 g chicken breast", "2 tsp soy sauce", "1 lemon", "2 garlic cloves", "2 cm ginger", "10 g oil"
   ]
  },
  {
   "r": "burger",
   "k": "Burgers",
   "s": "Shape 2 flat patties and wrap them with baking paper in between. Wash your hands and the board well after the raw meat.",
   "use": [ "280 g lean beef mince"
   ]
  },
  {
   "k": "Bread",
   "s": "Slice the bread and freeze it in small bags, weighed per meal."
  },
  {
   "k": "Put away",
   "s": "Label everything with the date. In the fridge for this week: 1 tub of each cooked dish. In the freezer: the second tubs, both chicken bags and both patties. Only freeze meat that hasn’t been frozen before."
  }
 ]
};
const AISLES=[["veg","Fruit and vegetables"],["meat","Meat and fish"],["dairy","Dairy and eggs"],["dry","Bread, grains and tins"],["home","Check you still have"]];
