// Datos del menú completo
const menuData = {
    "compartir": {
        name: "A Compartir",
        icon: "fa-share-nodes",
        items: [
            {
                id: "combo-vikingo",
                name: "Combo vikingo",
                description: "Tequeños de mozzarella, tequeños de nutella, croquetas mixtas, alitas y aros de cebolla.",
                price: 31.00,
                image: ""
            },
            {
                id: "tabla-ibericos",
                name: "Tabla de ibéricos",
                description: "Jamón ibérico, lomo, chorizo y salchichón.",
                price: 25.00,
                image: "fotos/tabla de ibericos.jpg"
            },
            {
                id: "jamon-iberico",
                name: "Ración de jamón ibérico",
                description: "Jamón de cebo de campo ibérico 50% raza ibérica.",
                price: 25.00,
                image: "fotos/racion de jamon.jpeg"
            },
            {
                id: "tabla-quesos",
                name: "Tabla de quesos",
                description: "Selección quesos nacionales e internacionales.",
                price: 20.00,
                image: "fotos/tabla de quesos.jpg"
            },
            {
                id: "combo-alitas",
                name: "Combo alitas surco",
                description: "Alitas tex-mex, BBQ, marinadas en salsa de la casa, rebozadas, hot y pico de gallo.",
                price: 30.00,
                image: "fotos/combodealitas.jpg"
            },
            {
                id: "tomates",
                name: "Tomates aliñados",
                description: "Tomates gourmet aderezados con salsa de la casa.",
                price: 9.50,
                image: "fotos/tomates aliñados.webp"
            }
        ]
    },
    "bocadillos": {
        name: "Bocadillos",
        icon: "fa-bread-slice",
        items: [
            {
                id: "bocadillo-lomo",
                name: "Bocadillo de lomo",
                description: "Lechuga, tomate, cebolla, lomo y queso.",
                price: 6.00,
                image: "fotos/bocadillo de lomo.jpg"
            },
            {
                id: "bocadillo-pollo",
                name: "Bocadillo de pollo",
                description: "Lechuga, tomate, cebolla, filete de pollo y queso.",
                price: 6.00,
                image: "fotos/bocadilllo de pollo.jpg"
            },
            {
                id: "bocadillo-panceta",
                name: "Bocadillo de panceta",
                description: "Panceta con tomate o queso.",
                price: 6.00,
                image: "fotos/bocatadepanceta.jpg"
            },
            {
                id: "bocadillo-bacon",
                name: "Bocadillo de Bacon",
                description: "Bacon crujiente con queso fundido o tomate.",
                price: 6.00,
                image: ""
            },
            {
                id: "bocadillo-calamares",
                name: "Bocadillo de Calamares",
                description: "Calamares fritos.",
                price: 6.80,
                image: "fotos/bocadillo de calamar.jpg"
            },
            {
                id: "bocadillo-ternera",
                name: "Bocadillo de Ternera",
                description: "Lechuga, tomate, cebolla, filete de ternera y queso.",
                price: 6.50,
                image: "fotos/bocadilladeternera.jpg"
            },
            {
                id: "bocadillo-jamon",
                name: "Bocadillo de Jamón ibérico",
                description: "Jamón ibérico.",
                price: 6.50,
                image: "fotos/bocadillo iberico.jpg"
            },
            {
                id: "bocadillo-vikingos",
                name: "Bocadillo VIKINGOS",
                description: "Secreto de cerdo, queso y mojo picón.",
                price: 7.00,
                image: ""
            },
            {
                id: "bocadillo-pata",
                name: "Bocadillo de pata asada",
                description: "Jamón de cerdo asado a baja temperatura, tomate, queso y mojo picón.",
                price: 6.50,
                image: ""
            }
        ]
    },
    "clubhouse": {
        name: "Club House",
        icon: "fa-layer-group",
        items: [
            {
                id: "club-pollo",
                name: "Club House Pollo",
                description: "Tres pisos de pan tajado, lechuga, tomate, cebolla, jamón york, queso gouda, huevo, pollo desmechado en alioli y patatas fritas.",
                price: 10.80,
                image: "fotos/clubhousedepollo.jpg"
            },
            {
                id: "club-lomo",
                name: "Club House Lomo",
                description: "Tres pisos de pan tajado, lechuga, tomate, cebolla, jamón york, queso gouda, huevo, lomo de cerdo y patatas.",
                price: 10.80,
                image: ""
            },
            {
                id: "club-mixto",
                name: "Club House Mixto",
                description: "Doble jamón, doble queso y doble huevo.",
                price: 11.95,
                image: "fotos/C_H_mixto.jpg"
            },
            {
                id: "club-vikingos",
                name: "Club House VIKINGOS",
                description: "Tres pisos de pan tajado, lechuga, tomate, cebolla, jamón york, queso gouda, huevo, pulled pork y patatas.",
                price: 11.50,
                image: "fotos/C-H_vikingo.jpg"
            }
        ]
    },
    "croquetas": {
        name: "Croquetas",
        icon: "fa-cookie-bite",
        items: [
            {
                id: "croquetas-jamon",
                name: "De Jamón Ibérico",
                description: "Cremosas croquetas de jamón ibérico (8 uds).",
                price: 8.50,
                image: "fotos/croquetas de jamon.jpg"
            },
            {
                id: "croquetas-cebolla",
                name: "Croquetas de cebolla caramelizada",
                description: "Croquetas de cebolla caramelizada y queso (8 uds).",
                price: 8.50,
                image: "fotos/croquetas.jpg"
            },
            {
                id: "croquetas-boletus",
                name: "De Boletus",
                description: "Croquetas de boletus edulis (8 uds).",
                price: 8.50,
                image: "fotos/croquetas de boletus.jpg"
            },
            {
                id: "mix-croquetas",
                name: "Mix de croquetas",
                description: "Croquetas de jamón, croquetas de boletus y croquetas de cebolla (10 uds total).",
                price: 12.50,
                image: "fotos/mix de croquetas.jpg"
            }
        ]
    },
    "delmar": {
        name: "Del Mar",
        icon: "fa-fish",
        items: [
            {
                id: "calamares",
                name: "Calamares a la andaluza",
                description: "Calamares rebozados fritos con limón.",
                price: 12.50,
                image: "fotos/calamares.jpg"
            },
            {
                id: "chopitos",
                name: "Chopitos",
                description: "Chopitos rebozados fritos con limón.",
                price: 13.00,
                image: "fotos/chopitos.jpg"
            },
            {
                id: "fritura-variada",
                name: "Fritura variada",
                description: "Boquerones, calamares y chopitos rebozados con limón.",
                price: 18.00,
                image: "fotos/boquerones.jpg"
            }
        ]
    },
    "ensaladas": {
        name: "Ensaladas",
        icon: "fa-leaf",
        items: [
            {
                id: "ensalada-cesar",
                name: "Ensalada César",
                description: "Lechuga, tomate, pollo crujiente, picatostes, queso parmesano y salsa césar.",
                price: 12.80,
                image: "fotos/ensalada-cesar.jpg"
            },
            {
                id: "ensalada-mixta",
                name: "Ensalada Mixta",
                description: "Lechuga, tomate, cebolla, maíz y aceituna negra.",
                price: 8.90,
                image: "fotos/ensalada mixta.avif"
            },
            {
                id: "ensalada-atun",
                name: "Ensalada mixta con atún",
                description: "Lechuga, tomate, cebolla, maíz, aceituna negra y atún.",
                price: 9.80,
                image: "fotos/Ensalada-mixta-con-atún.jpg"
            },
            {
                id: "ensalada-cabra",
                name: "Ensalada de queso de cabra",
                description: "Lechuga, tomate, cebolla, queso de cabra, frutos secos.",
                price: 11.20,
                image: "fotos/ensalada-con-rulo-de-cabra.jpg"
            }
        ]
    },
    "hamburguesas": {
        name: "Hamburguesas",
        icon: "fa-burger",
        items: [
            {
                id: "hamburguesa-clasica",
                name: "Hamburguesa Clásica",
                description: "Carne de vacuno, lechuga, tomate, cebolla, jamón york y queso gouda.",
                price: 6.50,
                image: "fotos/hamburguesaclasica1.jpg"
            },
            {
                id: "hamburguesa-vikingos",
                name: "Hamburguesa VIKINGOS",
                description: "Lechuga, tomate, huevo, jamón york, queso gouda, bacon, carne de vacuno y aros de cebolla.",
                price: 12.80,
                image: "fotos/h-vikingo.jpg"
            },
            {
                id: "hamburguesa-pollo",
                name: "Hamburguesa de Pollo",
                description: "Lechuga, tomate, cebolla, huevo, jamón york, queso gouda, bacon, pepinillos y filete de pollo apanado.",
                price: 8.50,
                image: "fotos/hamburguesadepollo.jpg"
            },
            {
                id: "smash-burger",
                name: "Smash Burger",
                description: "Carne de vacuno, extra de queso gouda y cheddar, extra de bacon, cebolla caramelizada y pepinillos.",
                price: 15.50,
                image: ""
            },
            {
                id: "hamburguesa-guinness",
                name: "Hamburguesa Guinness",
                description: "Lechuga, tomate, cebolla, extra de queso gouda, mermelada de bacon y carne de lomo de buey irlandés macerada con cerveza de malta Guinness.",
                price: 12.80,
                image: ""
            },
            {
                id: "hamburguesa-wagyu",
                name: "Hamburguesa Wagyu",
                description: "Carne de vacuno, cebolla caramelizada, queso gouda y cheddar y salsa ranch.",
                price: 12.80,
                image: ""
            },
            {
                id: "hamburguesa-americana",
                name: "Hamburguesa americana",
                description: "Lechuga, tomate, cebolla, huevo, jamón york, queso gouda, bacon, carne de vacuno y salsa de la casa.",
                price: 8.50,
                image: "fotos/hamburguesaamericana.jpg"
            },
            {
                id: "hamburguesa-vegetal",
                name: "Hamburguesa vegetal",
                description: "Lechuga, tomate, cebolla, queso gouda, carne vegetal y salsa de la casa.",
                price: 9.50,
                image: ""
            }
        ],
        note: "Todas nuestras hamburguesas incluyen patata frita."
    },
    "huevosrotos": {
        name: "Huevos Rotos",
        icon: "fa-egg",
        items: [
            {
                id: "huevos-jamon",
                name: "Con Jamón Ibérico",
                description: "5 Huevos rotos sobre patatas con jamón ibérico.",
                price: 13.00,
                image: "fotos/huevosrotosconjamon1.jpg"
            },
            {
                id: "huevos-chorizo",
                name: "Con Chorizo",
                description: "5 Huevos rotos sobre patatas con picadillo de chorizo.",
                price: 12.00,
                image: ""
            },
            {
                id: "huevos-bacon",
                name: "Con Bacon",
                description: "5 Huevos rotos sobre patatas con bacon a la plancha.",
                price: 12.00,
                image: ""
            }
        ]
    },
    "parrilla": {
        name: "Parrilla",
        icon: "fa-fire",
        items: [
            {
                id: "parrillada-1m",
                name: "Parrillada de 1 Metro (8 pax)",
                description: "Pollo, ternera, cerdo, morcilla, chistorra, chorizo, pimientos asados, patatas y salsas de la casa.",
                price: 90.00,
                image: ""
            },
            {
                id: "parrillada-medio",
                name: "Parrillada de 1/2 Metro (4 pax)",
                description: "Pollo, ternera, cerdo, morcilla, chistorra, chorizo, pimientos asados, patatas y salsas de la casa.",
                price: 50.00,
                image: ""
            },
            {
                id: "parrillada-argentina",
                name: "Parrillada argentina",
                description: "Churrasco de ternera, churrasco de pollo, secreto de cerdo, panceta, chorizo criollo y pimientos asados.",
                price: 25.00,
                image: "fotos/parrillada-argentina.jpg"
            },
            {
                id: "costillar",
                name: "Costillar",
                description: "Costilla de cerdo ibérico asado con salsa BBQ y Jack Daniels, acompañados de patatas fritas.",
                price: 25.00,
                image: "fotos/cotillar.jpg"
            }
        ]
    },
    "patatas": {
        name: "Patatas",
        icon: "fa-bowl-rice",
        items: [
            {
                id: "patatas-bravas",
                name: "Patatas Bravas",
                description: "Nuestra brava es con mojo picón.",
                price: 7.00,
                image: "fotos/patatas bravas.jpg"
            },
            {
                id: "cheese-bacon",
                name: "Cheese Bacon",
                description: "Patatas fritas con queso cheddar fundido y bacon crujiente.",
                price: 12.50,
                image: "fotos/chesse-bacon.jpg"
            },
            {
                id: "patatas-alioli",
                name: "Alioli",
                description: "Patata casco con alioli.",
                price: 7.00,
                image: "fotos/patata alioli.jpg"
            },
            {
                id: "islenas",
                name: "Isleñas",
                description: "Patatas fritas con almogrote (queso de cabra y mojo picón) y jamón ibérico.",
                price: 12.80,
                image: "fotos/patatascanarias - copia.jpg"
            },
            {
                id: "salchipapas",
                name: "Salchipapas",
                description: "Patatas fritas con salchicha.",
                price: 9.80,
                image: "fotos/salchipapa.jpg"
            },
            {
                id: "chicharreras",
                name: "Chicharreras",
                description: "Patatas fritas con pollo desmechado en alioli y queso mozzarella fundido.",
                price: 15.80,
                image: ""
            },
            {
                id: "mexicanas",
                name: "Mexicanas",
                description: "Patatas fritas con queso cheddar fundido, carne de ternera, pico de gallo y guacamole.",
                price: 17.80,
                image: "fotos/patatasmexicanas.jpg"
            },
            {
                id: "americanas",
                name: "Americanas",
                description: "Patatas fritas con queso cheddar fundido y pulled pork.",
                price: 17.80,
                image: "fotos/patatas americanas.jpg"
            },
            {
                id: "patatas-vikingos",
                name: "VIKINGOS",
                description: "Patatas fritas con queso cheddar fundido y carne de ternera picada.",
                price: 18.00,
                image: "fotos/patata_vikingo.jpg"
            },
            {
                id: "locas",
                name: "Locas",
                description: "Patatas fritas con jamón york, queso y carne de ternera picada acompañado de kétchup, mostaza y mayonesa.",
                price: 15.00,
                image: ""
            }
        ]
    },
    "pizzas": {
        name: "Pizzas 1/2 Metro",
        icon: "fa-pizza-slice",
        items: [
            {
                id: "pizza-pollo",
                name: "Pizza de pollo a la brasa",
                description: "Base de salsa de tomate, queso mozzarella, pechuga de pollo a la brasa desmechada, bacon, pepperoni y orégano.",
                price: 19.80,
                image: "fotos/pizzapolloalabrasa2.jpg"
            },
            {
                id: "prosciutto",
                name: "Prosciutto",
                description: "Base de salsa de tomate, queso mozzarella y jamón york.",
                price: 17.80,
                image: "fotos/pizzaprociuto.jpg"
            },
            {
                id: "pizza-6quesos",
                name: "6 Quesos",
                description: "Mozzarella, gorgonzola, parmesano, gouda, pecorino y grana padano.",
                price: 18.80,
                image: "fotos/pizza-quesos.jpg"
            },
            {
                id: "tropical",
                name: "Tropical",
                description: "Base de salsa de tomate, queso mozzarella, jamón york, champiñones y piña.",
                price: 17.80,
                image: ""
            },
            {
                id: "carbonara",
                name: "Carbonara",
                description: "Bacon, nata y queso mozzarella.",
                price: 17.95,
                image: ""
            },
            {
                id: "especial-casa",
                name: "Especial de la casa",
                description: "Salsa de la casa, queso mozzarella, champiñones, pulled pork, bacon, pepperoni y pimientos.",
                price: 19.50,
                image: ""
            },
            {
                id: "pepperoni",
                name: "Pepperoni",
                description: "Base de salsa de tomate, queso mozzarella y mucho pepperoni.",
                price: 17.80,
                image: ""
            },
            {
                id: "diabola",
                name: "Diabola",
                description: "Base de salsa de tomate, queso mozzarella, carne picada con mojo picón y pimientos.",
                price: 17.80,
                image: ""
            },
            {
                id: "pizza-vikingos",
                name: "VIKINGOS",
                description: "Base de salsa de tomate, queso mozzarella, jamón york, champiñones, piña y atún.",
                price: 17.80,
                image: ""
            },
            {
                id: "napolitana",
                name: "Napolitana",
                description: "Base de salsa de tomate y queso mozzarella.",
                price: 17.90,
                image: ""
            },
            {
                id: "vegetariana",
                name: "Vegetariana",
                description: "Base de salsa de tomate, queso mozzarella, calabacín, cebolla, aceitunas, maíz, champiñones y pimientos.",
                price: 17.80,
                image: ""
            },
            {
                id: "iberica",
                name: "Ibérica",
                description: "Base de salsa de tomate, queso mozzarella, queso manchego, jamón serrano y tomate natural.",
                price: 18.00,
                image: ""
            }
        ]
    },
    "combinados": {
        name: "Platos Combinados",
        icon: "fa-plate-wheat",
        items: [
            {
                id: "combinado-ternera",
                name: "Filete de Ternera",
                description: "Filete, huevo frito, patatas y ensalada.",
                price: 9.50,
                image: "fotos/combinadodeternera.jpg"
            },
            {
                id: "combinado-pollo",
                name: "Filete de Pollo",
                description: "Pechuga de pollo, huevo, patatas y ensalada.",
                price: 9.50,
                image: "fotos/combinado de pollo.jpg"
            },
            {
                id: "combinado-bacon",
                name: "Bacon",
                description: "Bacon, huevo, patatas y ensalada.",
                price: 8.50,
                image: ""
            },
            {
                id: "combinado-lomo",
                name: "Lomo",
                description: "Lomo, huevo, ensalada y patatas.",
                price: 9.50,
                image: "fotos/combinado-de-lomo.jpg"
            },
            {
                id: "combinado-panceta",
                name: "Panceta",
                description: "Panceta, huevos, patatas y ensalada.",
                price: 8.50,
                image: ""
            },
            {
                id: "combinado-calamares",
                name: "Calamares",
                description: "Calamares, ensalada y patatas.",
                price: 11.50,
                image: "fotos/combinado de calamar.jpg"
            }
        ]
    },
    "sandwiches": {
        name: "Sandwiches",
        icon: "fa-sandwich",
        items: [
            {
                id: "sandwich-mixto",
                name: "Sandwich Mixto",
                description: "Jamón york y queso fundido en pan de molde tostado.",
                price: 3.00,
                image: "fotos/s.mixto.jpg"
            },
            {
                id: "mixto-huevo",
                name: "Mixto con huevo",
                description: "Jamón york, queso fundido y huevo en pan de molde tostado.",
                price: 3.50,
                image: "fotos/s.mixito con huevo.jpg"
            },
            {
                id: "americano",
                name: "Americano",
                description: "Lechuga, tomate, cebolla, jamón york, queso gouda, huevo, bacon y salsa de la casa.",
                price: 6.00,
                image: "fotos/sandwihs americano.jpg"
            },
            {
                id: "vegetal",
                name: "Vegetal",
                description: "Lechuga, tomate, cebolla, atún, queso gouda, huevo y salsa de la casa.",
                price: 6.00,
                image: "fotos/SV.jpg"
            },
            {
                id: "pollo-crujiente",
                name: "Pollo crujiente",
                description: "Lechuga, tomate, cebolla, pepinillos, pollo crujiente, queso gouda, bacon y salsa de la casa.",
                price: 7.00,
                image: "fotos/sandwihsdepollo.jpg"
            }
        ]
    },
    "texmex": {
        name: "Tex-Mex",
        icon: "fa-pepper-hot",
        items: [
            {
                id: "nuggets",
                name: "Nuggets de pollo",
                description: "Nuggets de pollo con salsa barbacoa.",
                price: 8.00,
                image: "fotos/nuggets.jpg"
            },
            {
                id: "fingers-pollo",
                name: "Fingers de Pollo",
                description: "Fingers de pollo con salsa barbacoa.",
                price: 12.00,
                image: "fotos/fingers de pollo.jpg"
            },
            {
                id: "fingers-mozzarella",
                name: "Fingers de mozzarella",
                description: "Fingers de mozzarella apanados.",
                price: 8.00,
                image: "fotos/fingers-mozarella.jpg"
            },
            {
                id: "jalapenos",
                name: "Jalapeños rellenos",
                description: "Jalapeños apanados rellenos de queso cheddar.",
                price: 10.50,
                image: "fotos/jalapeños rellenos.jpg"
            },
            {
                id: "combo-texmex",
                name: "Combo Tex-Mex",
                description: "4 Fingers de pollo, 4 jalapeños rellenos, 4 nuggets de pollo, 4 piezas de alitas, 4 fingers de mozzarella y 8 aros de cebolla.",
                price: 24.00,
                image: ""
            },
            {
                id: "alitas-newyork",
                name: "Alitas New York",
                description: "10 piezas de alitas marinadas en salsa BBQ acompañadas con patatas.",
                price: 11.50,
                image: "fotos/alitas-vikingo.jpg"
            },
            {
                id: "alitas-vikingos",
                name: "Alitas VIKINGOS",
                description: "10 piezas de alitas apanadas acompañadas de pico de gallo y patatas.",
                price: 13.50,
                image: "fotos/alitas-NY.jpg"
            },
            {
                id: "aros-cebolla",
                name: "Aros de cebolla",
                description: "Aros de cebolla apanados.",
                price: 7.00,
                image: "fotos/aros de cebolla.jpg"
            }
        ]
    }
};