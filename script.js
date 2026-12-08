'use strict';

(function () {
  const CATALOGO_PAYLOAD = {"tasaUsdtDefault":1096,"productos":[{"id":1,"nombre":"Cali UL20000 (20.000 Puffs)","categoria":"Desechables","precio":35,"badge":"Top Ventas","nicotina":"5% (50 mg)","puffs":"20.000 puffs","desc":"Pantalla LED inteligente, carga USB-C y 7 sabores frutales/mentolados disponibles.","img":"img/cali_1.jpg","gallery":["img/cali_1.jpg","img/cali_2.jpg","img/cali_3.jpg","img/cali_4.jpg","img/cali_5.jpg","img/cali_6.jpg","img/cali_7.jpg"],"variantes":[{"nombre":"Blue Mint","img":"img/cali_1.jpg"},{"nombre":"Frozen Blackberry","img":"img/cali_2.jpg"},{"nombre":"Kiwi Dragon Berry","img":"img/cali_3.jpg"},{"nombre":"Mighty Blackberry","img":"img/cali_4.jpg"},{"nombre":"Mighty Mint","img":"img/cali_5.jpg"},{"nombre":"Strawberry Raspberry","img":"img/cali_6.jpg"},{"nombre":"Coconut Banana","img":"img/cali_7.jpg"}],"tags":["desechable","cali","20000","economico","mayorista","frutal","mentolado"]},{"id":2,"nombre":"Fume PRO 30000 (30.000 Puffs)","categoria":"Desechables","precio":35,"badge":"30K · 5 Sabores","nicotina":"5% (50 mg)","puffs":"30.000 puffs","desc":"Larga duración con Mesh Coil, display indicador de líquido/batería y los 5 sabores completos.","img":"img/fume_1.jpg","gallery":["img/fume_1.jpg","img/fume_2.jpg","img/fume_3.jpg","img/fume_4.jpg","img/fume_5.jpg"],"variantes":[{"nombre":"Blue Razz Ice","img":"img/fume_1.jpg"},{"nombre":"Lush Ice","img":"img/fume_2.jpg"},{"nombre":"Pineapple Paradise","img":"img/fume_3.jpg"},{"nombre":"Strawberry Wind","img":"img/fume_4.jpg"},{"nombre":"Black Ice","img":"img/fume_5.jpg"}],"tags":["desechable","fume","30000","economico","mayorista","frutal","mentolado"]},{"id":3,"nombre":"JNR Diseño Halcón (Edición Especial)","categoria":"Desechables","precio":38,"badge":"Reposición","nicotina":"5% (50 mg)","puffs":"Alta duración","desc":"Acabado cristal con diseño Halcón, recargable USB-C y 3 sabores frutales intensos.","img":"img/jnr_1.jpg","gallery":["img/jnr_1.jpg","img/jnr_2.jpg","img/jnr_3.jpg"],"variantes":[{"nombre":"Berry Burst","img":"img/jnr_1.jpg"},{"nombre":"Mango Passion Fruit","img":"img/jnr_2.jpg"},{"nombre":"Strawberry Kiwi","img":"img/jnr_3.jpg"}],"tags":["desechable","jnr","halcon","nuevo","economico"]},{"id":4,"nombre":"HQD GO (35.000 Puffs) – Kiwi Splash","categoria":"Desechables","precio":40,"badge":"35K Puffs","nicotina":"5% (50 mg)","puffs":"35.000 puffs","desc":"Alta capacidad de 35.000 caladas con sabor refrescante Kiwi Splash y carga rápida USB-C.","img":"img/hqd_kiwi.jpg","gallery":["img/hqd_kiwi.jpg"],"variantes":[{"nombre":"Kiwi Splash","img":"img/hqd_kiwi.jpg"}],"tags":["desechable","hqd","35000","mayorista","frutal"]},{"id":5,"nombre":"ELFBAR Raya D3 Pro (30.000 Puffs)","categoria":"Desechables","precio":40,"badge":"30K Puffs","nicotina":"5% (50 mg)","puffs":"30.000 puffs","desc":"Diseño ergonómico con pantalla curva y sabor Grape Bubblegum intenso de principio a fin.","img":"img/elfbar_raya.jpg","gallery":["img/elfbar_raya.jpg"],"variantes":[{"nombre":"Grape Bubblegum","img":"img/elfbar_raya.jpg"}],"tags":["desechable","elfbar","30000","mayorista","dulce"]},{"id":6,"nombre":"Death Row Records Extracto 3.5 ml","categoria":"Extractos Premium","precio":75,"badge":"3.5 ml Puro","nicotina":"Extracto THC (0% nicotina)","puffs":"3.5 ml (~1.500–2.000 caladas)","desc":"Extracto puro en 5 cepas oficiales (Indica, Sativa e Hybrid). Alto rendimiento con olor discreto.","img":"img/deathrow_1.jpg","gallery":["img/deathrow_1.jpg","img/deathrow_2.jpg","img/deathrow_3.jpg","img/deathrow_4.jpg","img/deathrow_5.jpg"],"variantes":[{"nombre":"Gelato (Hybrid)","img":"img/deathrow_1.jpg"},{"nombre":"Girl Scout Cookies (Hybrid)","img":"img/deathrow_2.jpg"},{"nombre":"Grand Daddy Purple (Indica)","img":"img/deathrow_3.jpg"},{"nombre":"Grape Ape (Indica)","img":"img/deathrow_4.jpg"},{"nombre":"Mimosa (Sativa)","img":"img/deathrow_5.jpg"}],"tags":["extracto","thc","death row","mayorista","premium"]},{"id":7,"nombre":"Fernway PRO Edition 2 ml","categoria":"Extractos Premium","precio":75,"badge":"Edición PRO","nicotina":"Extracto THC (0% nicotina)","puffs":"2 ml (Resina pura)","desc":"Extracto premium de 2 ml con potencia limpia, diseño ultradiscreto y carga USB-C.","img":"img/fernway_berry.jpg","gallery":["img/fernway_berry.jpg","img/fernway_alt.webp"],"variantes":[{"nombre":"Berry Haze","img":"img/fernway_berry.jpg"},{"nombre":"Lush Ice","img":"img/fernway_alt.webp"}],"tags":["extracto","thc","fernway","mayorista","premium"]},{"id":8,"nombre":"VOOPOO Argus P1 Pod System (Edición 2 Cartuchos)","precio":50,"badge":"Nuevo Ingreso","desc":"Diseño futurista transparente con chip GENE visible, carga súper rápida USB-C e incluye 2 cartuchos pod (no incluye esencia).","img":"img/new_argus_g1.jpg","gallery":["img/new_argus_g1.jpg","img/new_argus_g2.jpg","img/new_argus_g3.jpg","img/new_argus_g4.jpg"],"tags":["nuevo","equipo","pod","voopoo","argus","economico","principiante"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":9,"nombre":"Vagend NeXLIM Pod 4 ml (Double Mesh)","precio":55,"badge":"Nuevo Ingreso","desc":"Tecnología Double Mesh de doble vida útil, cartucho 4 ml de gran capacidad, pantalla circular y acabado en cuero premium (sin esencia).","img":"img/new_nexlim_g1.jpg","gallery":["img/new_nexlim_g1.jpg","img/new_nexlim_g2.jpg","img/new_nexlim_g3.jpg","img/new_nexlim_g4.jpg"],"tags":["nuevo","equipo","pod","nexlim","vagend","economico"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":10,"nombre":"Vapelustion Hannya Nano Pod (Arte Japonés)","precio":55,"badge":"Nuevo · Edición Arte","desc":"Pod compacto de colección con paneles magnéticos intercambiables de arte japonés Hannya, anilla para cordón y caja de lujo (sin esencia).","img":"img/new_hannya_nano_g1.jpg","gallery":["img/new_hannya_nano_g1.jpg","img/new_hannya_nano_g2.jpg","img/new_hannya_nano_g3.jpg","img/new_hannya_nano_g4.jpg"],"tags":["nuevo","equipo","pod","hannya","vapelustion","coleccion"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":11,"nombre":"DOVPO Classic Edition Mechanical Mod + Tanque Dorado","precio":135,"badge":"Nuevo · Colección","desc":"Mod mecánico de lujo negro con grabado barroco dorado en relieve, atomizador RTA dorado a juego y estuche de colección (sin esencia).","img":"img/new_dovpo_classic.jpg","gallery":["img/new_dovpo_classic.jpg"],"tags":["nuevo","equipo","mod","dovpo","mecanico","potente","premium"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":12,"nombre":"Vapelustion Hannya 230W Box Mod (Paneles Intercambiables)","precio":135,"badge":"Nuevo · 230W Arte","desc":"Potente box mod doble 18650 (230W) con 2 pares de paneles artísticos japoneses intercambiables, cable trenzado y caja coleccionable (sin esencia).","img":"img/new_hannya_mod_g1.jpg","gallery":["img/new_hannya_mod_g1.jpg","img/new_hannya_mod_g2.jpg","img/new_hannya_mod_g3.jpg","img/new_hannya_mod_g4.jpg"],"tags":["nuevo","equipo","mod","hannya","vapelustion","potente","premium"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":13,"nombre":"UWELL Caliburn Gris Oscuro (Pod 2 ml)","precio":35,"badge":"Más Económico","desc":"Pod recargable ultra práctico y ligero (sin esencia). Ideal para sales de nicotina o esencias 0% nicotina.","img":"img/eq_caliburn.jpg","gallery":["img/eq_caliburn.jpg"],"tags":["equipo","pod","caliburn","economico","principiante"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":14,"nombre":"Vaporesso XROS 6 Negro (Pod 2 ml)","precio":35,"badge":"Reposición","desc":"Pod elegante y discreto en color negro con tecnología antifugas y excelente definición de sabor (sin esencia).","img":"img/eq_xros6_main.jpg","gallery":["img/eq_xros6_main.jpg","img/eq_xros6_g1.jpg","img/eq_xros6_g2.jpg","img/eq_xros6_g3.jpg"],"tags":["nuevo","equipo","pod","vaporesso","xros","economico","principiante"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":15,"nombre":"Geekvape Aegis Boost (Pod 3.7 ml)","precio":45,"badge":"3 Colores","desc":"Pod resistente al agua y golpes con 3.7 ml de capacidad. Compatible con sales y base libre (no incluye esencia).","img":"img/aegis_azul.jpg","gallery":["img/aegis_azul.jpg","img/aegis_negro.jpg","img/aegis_rojo.jpg"],"variantes":[{"nombre":"Azul","img":"img/aegis_azul.jpg"},{"nombre":"Negro","img":"img/aegis_negro.jpg"},{"nombre":"Rojo","img":"img/aegis_rojo.jpg"}],"tags":["equipo","pod","aegis","geekvape"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":16,"nombre":"VOOPOO Drag S Pro (Tanque 5.5 ml)","precio":45,"badge":"2 Colores","desc":"Acabado premium en cuero y metal, tanque magnético 5.5 ml y excelente vapor/sabor (no incluye esencia).","img":"img/drags_gris.jpg","gallery":["img/drags_gris.jpg","img/drags_negro.jpg"],"variantes":[{"nombre":"Gris","img":"img/drags_gris.jpg"},{"nombre":"Negro","img":"img/drags_negro.jpg"}],"tags":["equipo","pod","voopoo","drag"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":17,"nombre":"SMOK SCAR-18 IP67 Fluid Red + TFV9","precio":80,"badge":"IP67 Resistente","desc":"Mod de alta potencia a prueba de polvo y salpicaduras con tanque TFV9 de 6.5 ml (no incluye esencia).","img":"img/eq_scar18.jpg","gallery":["img/eq_scar18.jpg","img/eq_scar18_g1.jpg","img/eq_scar18_g2.jpg"],"tags":["equipo","mod","smok","potente"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":18,"nombre":"VOOPOO Drag M100S + Digiflavor SG MTL","precio":80,"badge":"100W Mod","desc":"Mod compacto 100W con atomizador Digiflavor SG MTL Tank 4 ml (no incluye esencia).","img":"img/eq_m100s.jpg","gallery":["img/eq_m100s.jpg","img/eq_m100s_g1.jpg","img/eq_m100s_g2.jpg"],"tags":["equipo","mod","voopoo","potente"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":19,"nombre":"SMOK G-Priv Pantalla Táctil Rainbow","precio":125,"badge":"Touch Screen","desc":"Acabado Rainbow tornasol con pantalla táctil HD y tanque de 5.5 ml (no incluye esencia).","img":"img/eq_gpriv.jpg","gallery":["img/eq_gpriv.jpg"],"tags":["equipo","mod","smok","potente","premium"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":20,"nombre":"Mod Mecánico Custom Bully + Dead Rabbit R Tank","precio":130,"badge":"Custom Pro","desc":"Edición mecánica custom de alto rendimiento con tanque Dead Rabbit R 5/6.5 ml (no incluye esencia).","img":"img/eq_bully.jpg","gallery":["img/eq_bully.jpg","img/eq_bully_g1.jpg","img/eq_bully_g2.jpg","img/eq_bully_g3.jpg"],"tags":["equipo","mod","mecanico","potente","premium"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":21,"nombre":"Hotcig R99 Edición Anime Morado (RDA)","precio":135,"badge":"Colección","desc":"Box mod liviano edición especial Anime con atomizador RDA de goteo (no incluye esencia).","img":"img/eq_r99.jpg","gallery":["img/eq_r99.jpg"],"tags":["equipo","mod","hotcig","potente","premium"],"categoria":"Equipos y Mods","nicotina":"Sin esencia incluida","puffs":"Recargable"},{"id":22,"nombre":"Combo UWELL Caliburn Gris + Vemo Zombrosk (60 ml / 3 mg)","categoria":"Combos Full","precio":50,"badge":"Ideal Principiantes","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Pod compacto recargable + esencia 60 ml lista para usar.","img":"img/combo_1.jpg","gallery":["img/combo_1.jpg"],"tags":["combo","full","recargable","economico"]},{"id":23,"nombre":"Combo Geekvape Aegis Boost + Too Puff Blue Muffin (100 ml / 3 mg)","categoria":"Combos Full","precio":55,"badge":"Súper Combo","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Pod resistente IP67 + botella 100 ml sabor suave de muffin de arándanos.","img":"img/combo_2.jpg","gallery":["img/combo_2.jpg"],"tags":["combo","full","recargable","economico"]},{"id":24,"nombre":"Combo VOOPOO Drag S Pro Gris + Esencia Vainilla (30 ml)","categoria":"Combos Full","precio":55,"badge":"Combo Listo","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Tanque 5.5 ml con control de aire + esencia cremosa de vainilla.","img":"img/combo_3.jpg","gallery":["img/combo_3.jpg"],"tags":["combo","full","recargable","economico"]},{"id":25,"nombre":"Combo VOOPOO Drag S Pro Gris + Chaser LUX Cider Berry (30 ml / 50 mg)","categoria":"Combos Full","precio":75,"badge":"Alta Nicotina","nicotina":"Incluye esencia","puffs":"Recargable","desc":"VOOPOO Drag S Pro 5.5 ml + sal de nicotina 50 mg de arándanos tipo sidra.","img":"img/combo_4.jpg","gallery":["img/combo_4.jpg"],"tags":["combo","full","recargable","pro"]},{"id":26,"nombre":"Combo CIGPET CAPO Tiger + Husky Yogi Doggy (30 ml / 20 mg)","categoria":"Combos Full","precio":80,"badge":"Mod 126W","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Mod potente con baterías, cargador, tanque 4.5 ml y esencia Husky 30 ml.","img":"img/combo_5.jpg","gallery":["img/combo_5.jpg"],"tags":["combo","full","recargable","pro"]},{"id":27,"nombre":"Combo VOOPOO Drag S Pro Negro + Mary Jane CBD (30 ml / 1000 mg)","categoria":"Combos Full","precio":100,"badge":"Combo CBD","nicotina":"Incluye esencia","puffs":"Recargable","desc":"VOOPOO Drag S Pro negro 5.5 ml + esencia Mary Jane 1000 mg CBD.","img":"img/combo_6.jpg","gallery":["img/combo_6.jpg"],"tags":["combo","full","recargable","pro"]},{"id":28,"nombre":"Combo Full CIGPET CAPO 126W Tiger + Kanlaon Lychee Mint","categoria":"Combos Full","precio":110,"badge":"Full Kit","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Equipo 126W + tanque 4.5 ml + baterías + cargador + esencia Kanlaon 60 ml / 3 mg.","img":"img/combo_7.webp","gallery":["img/combo_7.webp","img/combo_capo_g1.jpg","img/combo_capo_g2.jpg"],"tags":["combo","full","recargable","pro"]},{"id":29,"nombre":"Combo Fernway PRO + Canapuff Fresh Mint (30 ml / 1000 mg)","categoria":"Combos Full","precio":120,"badge":"Combo Extracto","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Fernway PRO + frasco Canapuff Fresh Mint 1000 mg.","img":"img/combo_8.jpg","gallery":["img/combo_8.jpg"],"tags":["combo","full","recargable","pro"]},{"id":30,"nombre":"Combo Fernway PRO + VOLT Lush Ice (100 ml / 1000 mg)","categoria":"Combos Full","precio":120,"badge":"Combo Extracto","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Fernway PRO + botella VOLT Lush Ice 100 ml / 1000 mg.","img":"img/combo_9.jpg","gallery":["img/combo_9.jpg"],"tags":["combo","full","recargable","pro"]},{"id":31,"nombre":"Combo CIGPET CAPO Tiger + Mary Jane (30 ml / 1000 mg)","categoria":"Combos Full","precio":135,"badge":"Full CBD","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Mod CIGPET CAPO completo con baterías, cargador y esencia Mary Jane 1000 mg.","img":"img/combo_10.jpg","gallery":["img/combo_10.jpg"],"tags":["combo","full","recargable","pro"]},{"id":32,"nombre":"Combo Full Geekvape L200 Black (RDA) + Kanlaon Pastilyas","categoria":"Combos Full","precio":135,"badge":"200W Pro","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Mod 200W resistente IP68 con RDA de goteo, baterías, cargador y esencia 60 ml.","img":"img/combo_11.webp","gallery":["img/combo_11.webp","img/combo_l200_g1.jpg","img/combo_l200_g2.jpg"],"tags":["combo","full","recargable","pro"]},{"id":33,"nombre":"Combo Full Geekvape L200 Rainbow + Kanlaon Pastilyas","categoria":"Combos Full","precio":135,"badge":"200W Pro","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Geekvape L200 acabado Rainbow + tanque 5.5 ml + baterías + cargador + esencia 60 ml.","img":"img/combo_12.webp","gallery":["img/combo_12.webp"],"tags":["combo","full","recargable","pro"]},{"id":34,"nombre":"Combo Full Geekvape Z200 Blue + Wicked Crunchy RY4","categoria":"Combos Full","precio":135,"badge":"Pantalla 2.4\"","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Geekvape Z200 azul con tanque Zeus 5.5 ml, baterías, cargador y esencia 60 ml.","img":"img/combo_13.jpg","gallery":["img/combo_13.jpg","img/combo_z200_g1.jpg","img/combo_z200_g2.jpg"],"tags":["combo","full","recargable","pro"]},{"id":35,"nombre":"Combo Full Centaurus Quest Q200 + Dr. Clouds Mixed Berries","categoria":"Combos Full","precio":140,"badge":"Gama Alta","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Lost Vape Centaurus Q200 200W con tanque 4.5 ml, baterías, cargador y esencia 60 ml.","img":"img/combo_14.webp","gallery":["img/combo_14.webp","img/combo_cent_g1.jpg","img/combo_cent_g2.jpg"],"tags":["combo","full","recargable","pro"]},{"id":36,"nombre":"Combo Hotcig R99 Anime + Sadboy Berry Blood (60 ml)","categoria":"Combos Full","precio":150,"badge":"Edición Anime","nicotina":"Incluye esencia","puffs":"Recargable","desc":"Hotcig R99 morado con RDA, baterías, cargador y esencia Sadboy 60 ml.","img":"img/combo_15.jpg","gallery":["img/combo_15.jpg"],"tags":["combo","full","recargable","pro"]},{"id":37,"nombre":"Digiflavor Drop Solo RDA 22mm Silver","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_1.jpg","gallery":["img/atom_1.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":38,"nombre":"Digiflavor Pharaoh RDA","categoria":"Atomizadores y Tanques","precio":25,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_2.jpg","gallery":["img/atom_2.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":39,"nombre":"Digiflavor SG Siren G MTL Tank 4ml","categoria":"Atomizadores y Tanques","precio":25,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_3.jpg","gallery":["img/atom_3.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":40,"nombre":"Geekvape Ammit Dual Coil RTA Black","categoria":"Atomizadores y Tanques","precio":30,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_4.jpg","gallery":["img/atom_4.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":41,"nombre":"Geekvape Loop RDA 24mm Silver","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_5.jpg","gallery":["img/atom_5.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":42,"nombre":"Geekvape Peerless RDA Special Edition Black","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_6.jpg","gallery":["img/atom_6.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":43,"nombre":"Geekvape Peerless RDA Special Edition Silver","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_7.jpg","gallery":["img/atom_7.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":44,"nombre":"Geekvape Zeus X Mesh RTA 4.5ml Black","categoria":"Atomizadores y Tanques","precio":30,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_8.jpg","gallery":["img/atom_8.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":45,"nombre":"Hellvape Dead Rabbit RTA Black","categoria":"Atomizadores y Tanques","precio":30,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_9.jpg","gallery":["img/atom_9.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":46,"nombre":"Hellvape Dead Rabbit RTA Rainbow","categoria":"Atomizadores y Tanques","precio":30,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_10.jpg","gallery":["img/atom_10.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":47,"nombre":"Nitrous RDA 22mm","categoria":"Atomizadores y Tanques","precio":25,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_11.jpg","gallery":["img/atom_11.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":48,"nombre":"Oumier Wasp Nano RTA","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_12.jpg","gallery":["img/atom_12.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":49,"nombre":"VOOPOO TPP-X Pod Tank 5.5ml Rainbow","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_13.jpg","gallery":["img/atom_13.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":50,"nombre":"Vaptio Turbo RDTA-L","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_14.jpg","gallery":["img/atom_14.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":51,"nombre":"Wotofo Conqueror RTA Silver","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_15.jpg","gallery":["img/atom_15.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":52,"nombre":"Wotofo Serpent BF RDA Black","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_16.jpg","gallery":["img/atom_16.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":53,"nombre":"Wotofo Serpent Mini RTA 22mm Golden","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_17.jpg","gallery":["img/atom_17.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":54,"nombre":"Wotofo Serpent RDTA","categoria":"Atomizadores y Tanques","precio":20,"badge":"Rosca 510","nicotina":"Solo tanque / atomizador","puffs":"Repuesto compatible","desc":"Atomizador/tanque original de repuesto (no incluye mod ni esencia). Ideal para potenciar sabor y vapor.","img":"img/atom_18.jpg","gallery":["img/atom_18.jpg"],"tags":["atomizador","tanque","rda","rta","repuesto"]},{"id":55,"nombre":"Par de Baterías Murata (Sony) 18650 VTC5A","categoria":"Baterías","precio":20,"badge":"Con Estuche","nicotina":"2500 mAh / 35A","puffs":"Par original","desc":"Par de baterías originales de alta descarga para mods 18650. Incluye estuche protector.","img":"img/bat_murata.jpg","gallery":["img/bat_murata.jpg"],"tags":["bateria","18650","sony","murata","repuesto"]},{"id":56,"nombre":"Esencias 0% Sin Nicotina (60–120 ml)","categoria":"Esencias y Líquidos","precio":15,"badge":"0% Nicotina","nicotina":"0 mg (Sin nicotina)","puffs":"60 a 120 ml","desc":"Línea completa sin nicotina: Jam Monster, Sadboy, Diamond Mist, Len & Jenny's, Haze y Fruit-O's.","img":"img/esencias_1.jpg","gallery":["img/esencias_1.jpg","img/esencias_2.jpg","img/esencias_3.jpg"],"variantes":[{"nombre":"Len & Jenny's – Banana Split","img":"img/esencias_1.jpg"},{"nombre":"Diamond Mist – Lychee & Coconut","img":"img/esencias_1.jpg"},{"nombre":"Sadboy – Punch Berry Blood","img":"img/esencias_1.jpg"},{"nombre":"Jam Monster – Mixed Berry","img":"img/esencias_1.jpg"},{"nombre":"Shark Monster","img":"img/esencias_1.jpg"},{"nombre":"Monster – Octopus Acids","img":"img/esencias_1.jpg"},{"nombre":"Fruit-O's Cereal","img":"img/esencias_1.jpg"},{"nombre":"Edición Clásica Verde Tropic","img":"img/esencias_1.jpg"},{"nombre":"Haze – Strawberry Lemon Ice","img":"img/esencias_1.jpg"},{"nombre":"Anarchy V2","img":"img/esencias_1.jpg"},{"nombre":"Podonki x Anarchy Hard","img":"img/esencias_1.jpg"},{"nombre":"Duall Salt – Frutos Rojos","img":"img/esencias_1.jpg"},{"nombre":"Rick and Morty – Bad Trip Grape Energy","img":"img/esencias_1.jpg"},{"nombre":"Chaser – Ballerina Cappuccino","img":"img/esencias_1.jpg"},{"nombre":"Otaku – Banana Dream","img":"img/esencias_1.jpg"},{"nombre":"Chaser – Tung Tung Tung Sahur Limited Edition","img":"img/esencias_1.jpg"},{"nombre":"Otaku – Edición Anime frasco morado","img":"img/esencias_1.jpg"},{"nombre":"EGO Salt N°3 – Milco","img":"img/esencias_1.jpg"},{"nombre":"Anarchy V2 Hard – Mixed Berries","img":"img/esencias_1.jpg"},{"nombre":"Husky – Yogi Doggy","img":"img/esencias_1.jpg"},{"nombre":"Zlaya Monashka Hard – 2 ediciones","img":"img/esencias_1.jpg"},{"nombre":"Red Bull Hard – Frutos del Bosque","img":"img/esencias_1.jpg"},{"nombre":"Lit Energy – Original","img":"img/esencias_1.jpg"},{"nombre":"Lit Energy – Blueberry","img":"img/esencias_1.jpg"},{"nombre":"Catswill Premium – Sour","img":"img/esencias_1.jpg"},{"nombre":"Catswill Premium – Frutos Rojos","img":"img/esencias_1.jpg"},{"nombre":"Don Luciano","img":"img/esencias_1.jpg"},{"nombre":"Mary Jane – E-Liquid CBD","img":"img/esencias_1.jpg"},{"nombre":"Osito Mishka – Té de Grosella y Limón","img":"img/esencias_1.jpg"},{"nombre":"Tasty CBD – Mary Jane Green","img":"img/esencias_1.jpg"},{"nombre":"CBD Inside – Lemon Haze","img":"img/esencias_1.jpg"},{"nombre":"CBD Inside – Amnesia","img":"img/esencias_1.jpg"},{"nombre":"CBD Inside – Mango","img":"img/esencias_1.jpg"},{"nombre":"Canapuff THC – OG Kush","img":"img/esencias_1.jpg"},{"nombre":"Canapuff THC – Wedding Cake","img":"img/esencias_1.jpg"},{"nombre":"Canapuff THC – Amnesia","img":"img/esencias_1.jpg"},{"nombre":"Canapuff THC – Blue Raspberry","img":"img/esencias_1.jpg"},{"nombre":"Canapuff THC – Fresh Mint","img":"img/esencias_1.jpg"},{"nombre":"Tree House – Live Resin THC","img":"img/esencias_1.jpg"}],"tags":["esencia","sin-nicotina","0mg","economico","principiante"]},{"id":57,"nombre":"Esencias Base Libre 3 mg (60–100 ml)","categoria":"Esencias y Líquidos","precio":15,"badge":"Desde $15","nicotina":"3 mg suave","puffs":"60 a 100 ml","desc":"Sabores suaves para pods y mods: Too Puff Blue Muffin ($15), Vemo Zombrosk ($15), Kanlaon, Dr. Clouds y Wicked ($20).","img":"img/esencias_2.jpg","gallery":["img/esencias_2.jpg","img/esencias_1.jpg","img/esencias_3.jpg"],"variantes":[{"nombre":"Too Puff – Blue Muffin ($15)","img":"img/esencias_2.jpg"},{"nombre":"Vemo – Zombrosk ($15)","img":"img/esencias_2.jpg"},{"nombre":"Kanlaon – Pastilyas ($20)","img":"img/esencias_2.jpg"},{"nombre":"Kanlaon – Lychee Mint ($20)","img":"img/esencias_2.jpg"},{"nombre":"Dr. Clouds – Mixed Berries ($20)","img":"img/esencias_2.jpg"},{"nombre":"Wicked – Crunchy RY4 ($20)","img":"img/esencias_2.jpg"},{"nombre":"Seriously Nice – Arctic Berries ($25)","img":"img/esencias_2.jpg"}],"tags":["esencia","3mg","suave","economico"]},{"id":58,"nombre":"Sales de Nicotina 20 mg / 50 mg (30 ml)","categoria":"Esencias y Líquidos","precio":25,"badge":"Para Pods","nicotina":"20 mg / 50 mg Sales","puffs":"30 ml","desc":"Golpe definido para pods recargables (Caliburn, XROS 6, Argus, NeXLIM, Hannya Nano): Chaser, Anarchy V2, Catswill, Husky, EGO Salt, Lit Energy y Duall Salt.","img":"img/esencias_3.jpg","gallery":["img/esencias_3.jpg","img/esencias_1.jpg","img/esencias_2.jpg"],"variantes":[{"nombre":"Anarchy V2 ($20)","img":"img/esencias_3.jpg"},{"nombre":"Podonki x Anarchy Hard ($20)","img":"img/esencias_3.jpg"},{"nombre":"Duall Salt – Frutos Rojos ($20)","img":"img/esencias_3.jpg"},{"nombre":"Rick and Morty – Bad Trip Grape Energy ($20)","img":"img/esencias_3.jpg"},{"nombre":"Chaser – Ballerina Cappuccino ($20)","img":"img/esencias_3.jpg"},{"nombre":"Otaku – Banana Dream ($20)","img":"img/esencias_3.jpg"},{"nombre":"Chaser – Tung Tung Tung Sahur Limited Edition ($25)","img":"img/esencias_3.jpg"},{"nombre":"Otaku – Edición Anime frasco morado ($25)","img":"img/esencias_3.jpg"},{"nombre":"EGO Salt N°3 – Milco ($25)","img":"img/esencias_3.jpg"},{"nombre":"Anarchy V2 Hard – Mixed Berries ($25)","img":"img/esencias_3.jpg"},{"nombre":"Husky – Yogi Doggy ($25)","img":"img/esencias_3.jpg"},{"nombre":"Zlaya Monashka Hard – 2 ediciones ($25)","img":"img/esencias_3.jpg"},{"nombre":"Red Bull Hard – Frutos del Bosque ($25)","img":"img/esencias_3.jpg"},{"nombre":"Lit Energy – Original ($25)","img":"img/esencias_3.jpg"},{"nombre":"Lit Energy – Blueberry ($25)","img":"img/esencias_3.jpg"},{"nombre":"Catswill Premium – Sour ($25)","img":"img/esencias_3.jpg"},{"nombre":"Catswill Premium – Frutos Rojos ($25)","img":"img/esencias_3.jpg"}],"tags":["esencia","sales","20mg","50mg","pod"]},{"id":59,"nombre":"Esencias Concentradas 50 mg (60–120 ml)","categoria":"Esencias y Líquidos","precio":40,"badge":"Alto Rendimiento","nicotina":"50 mg","puffs":"60 a 120 ml","desc":"Formatos de larga duración: Don Luciano 60 ml ($40) y Osito Mishka Té de Grosella y Limón 120 ml ($50).","img":"img/esencias_2.jpg","gallery":["img/esencias_2.jpg","img/esencias_3.jpg"],"variantes":[{"nombre":"Don Luciano (60 ml / 50 mg nicotina) ($40)","img":"img/esencias_2.jpg"},{"nombre":"Osito Mishka – Té de Grosella y Limón (120 ml / 50 mg nicotina) ($50)","img":"img/esencias_2.jpg"}],"tags":["esencia","50mg","concentrada"]},{"id":60,"nombre":"E-Liquids CBD (1000–1500 mg)","categoria":"Esencias y Líquidos","precio":50,"badge":"CBD Puro","nicotina":"0% nicotina · Sin efecto psicoactivo","puffs":"30 a 120 ml","desc":"Mary Jane CBD 1000 mg ($50), CBD Inside Lemon Haze / Amnesia / Mango ($55) y Tasty CBD 120 ml ($55).","img":"img/esencias_1.jpg","gallery":["img/esencias_1.jpg","img/esencias_3.jpg"],"variantes":[{"nombre":"Mary Jane – E-Liquid CBD (30 ml / 1000 mg CBD) ($50)","img":"img/esencias_1.jpg"},{"nombre":"Tasty CBD – Mary Jane Green (120 ml / 1500 mg CBD) ($55)","img":"img/esencias_1.jpg"},{"nombre":"CBD Inside – Lemon Haze (30 ml / 1000 mg CBD) ($55)","img":"img/esencias_1.jpg"},{"nombre":"CBD Inside – Amnesia (30 ml / 1000 mg CBD) ($55)","img":"img/esencias_1.jpg"},{"nombre":"CBD Inside – Mango (30 ml / 1000 mg CBD) ($55)","img":"img/esencias_1.jpg"}],"tags":["esencia","cbd","sin-nicotina"]},{"id":61,"nombre":"Canapuff THC en Frasco (20–30 ml / 1000 mg)","categoria":"Esencias y Líquidos","precio":60,"badge":"1000 mg THC","nicotina":"THC (Para tanques compatibles)","puffs":"20 a 30 ml","desc":"Cepas OG Kush, Wedding Cake, Amnesia, Blue Raspberry y Fresh Mint. Recomendado para tanques compatibles con resinas.","img":"img/esencias_3.jpg","gallery":["img/esencias_3.jpg","img/esencia_treehouse.jpg"],"variantes":[{"nombre":"Canapuff THC – OG Kush (20 ml / 1000 mg THC) ($60)","img":"img/esencias_3.jpg"},{"nombre":"Canapuff THC – Wedding Cake (30 ml / 1000 mg THC) ($60)","img":"img/esencias_3.jpg"},{"nombre":"Canapuff THC – Amnesia (20 ml / 1000 mg THC) ($60)","img":"img/esencias_3.jpg"},{"nombre":"Canapuff THC – Blue Raspberry (20 ml / 1000 mg THC) ($60)","img":"img/esencias_3.jpg"},{"nombre":"Canapuff THC – Fresh Mint (30 ml / 1000 mg THC) ($60)","img":"img/esencias_3.jpg"}],"tags":["esencia","thc","resina"]},{"id":62,"nombre":"Tree House – Live Resin THC (30 ml / 2000 mg)","categoria":"Esencias y Líquidos","precio":85,"badge":"Live Resin 2000mg","nicotina":"THC Alta Pureza","puffs":"30 ml / 5 g","desc":"Resina pura Live Resin de alta concentración (2000 mg). Ideal para equipos con tanque compatible.","img":"img/esencia_treehouse.jpg","gallery":["img/esencia_treehouse.jpg"],"tags":["esencia","thc","live-resin","premium"]}]};
  const PRODUCTOS = CATALOGO_PAYLOAD.productos || [];

  const WHOLESALE_MIX_ITEMS = [
    { id: 'wh_fume', nombre: 'Fume PRO 30000 (30K Puffs)', img: 'img/fume_1.jpg', detal: 35, mayor: 23 },
    { id: 'wh_cali', nombre: 'Cali UL20000 (20K Puffs)', img: 'img/cali_1.jpg', detal: 35, mayor: 23 },
    { id: 'wh_hqd', nombre: 'HQD GO (35K Puffs)', img: 'img/hqd_kiwi.jpg', detal: 40, mayor: 28 },
    { id: 'wh_elf', nombre: 'ELFBAR Raya D3 Pro (30K)', img: 'img/elfbar_raya.jpg', detal: 40, mayor: 28 },
    { id: 'wh_death', nombre: 'Death Row Extracto 3.5 ml', img: 'img/deathrow_1.jpg', detal: 75, mayor: 55 },
    { id: 'wh_fern', nombre: 'Fernway PRO Edition 2 ml', img: 'img/fernway_berry.jpg', detal: 75, mayor: 55 }
  ];

  const state = {
    currency: 'USD',
    tasaUsdt: Number(CATALOGO_PAYLOAD.tasaUsdtDefault) || 1096,
    category: 'Todos',
    search: '',
    sort: 'featured',
    quizType: 'nuevo',
    quizBudget: 'any',
    cart: [],
    whMixQty: { wh_fume: 0, wh_cali: 0, wh_hqd: 0, wh_elf: 0, wh_death: 0, wh_fern: 0 },
    modalProduct: null,
    modalVariant: '',
    activeAccessCode: ''
  };

  function $(id) {
    return document.getElementById(id);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtBs(usd) {
    const val = Number(usd || 0) * state.tasaUsdt;
    return val.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Bs';
  }

  function fmtUsd(usd) {
    const n = Number(usd || 0);
    return '$' + (Number.isInteger(n) ? n : n.toFixed(2)) + ' USDT';
  }

  function fmtPricePair(usd) {
    if (state.currency === 'USD') {
      return { main: fmtUsd(usd), sub: '≈ ' + fmtBs(usd) };
    }
    return { main: fmtBs(usd), sub: fmtUsd(usd) };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  const SUPERAPP_CODE_REGEX = /^(ENC-\d{6}|(VAPE|POD|KIT|CLOUD|ZONE|NOVA|STAR|WEB|VN|NV|VP)\d{4})$/i;
  const ACCESS_API_URL = 'https://api.github.com/repos/ntor18/ntor18.github.io/contents/access-control.json';

  function b64DecodeUtf8(b64) {
    const clean = String(b64 || '').replace(/\s+/g, '');
    const bin = atob(clean);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }

  async function fetchLiveAccessControl() {
    // 1) Consulta en tiempo real a GitHub Contents API (sin caché de Pages: revocación inmediata)
    try {
      const r = await fetch(ACCESS_API_URL + '?t=' + Date.now(), {
        cache: 'no-store',
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (r.ok) {
        const j = await r.json();
        if (j && j.content) return JSON.parse(b64DecodeUtf8(j.content));
      }
    } catch (_e) {}

    // 2) Respaldo directo contra access-control.json en el mismo dominio
    try {
      const r2 = await fetch('access-control.json?t=' + Date.now(), { cache: 'no-store' });
      if (r2.ok) return await r2.json();
    } catch (_e) {}

    return { mode: 'pattern_plus_revoked', sitePaused: false, revoked: [], allowed: [] };
  }

  let cachedClientIp = '';
  async function fetchClientIp() {
    if (cachedClientIp) return cachedClientIp;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2500);
      const r = await fetch('https://api.ipify.org?format=json', { signal: ctrl.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (r.ok) {
        const j = await r.json();
        if (j && j.ip) cachedClientIp = String(j.ip).trim();
      }
    } catch (_e) {}
    return cachedClientIp;
  }

  function getFailedAttempts() {
    let count = 0;
    try {
      count = Math.max(count, parseInt(localStorage.getItem('cvs_fail_cnt') || '0', 10) || 0);
    } catch (_e) {}
    try {
      const m = document.cookie.match(/(?:^|;\s*)cvs_fail_cnt=(\d+)/);
      if (m) count = Math.max(count, parseInt(m[1], 10) || 0);
    } catch (_e) {}
    return count;
  }

  function isPermanentlyLockedLocal() {
    try {
      if (localStorage.getItem('cvs_ip_locked') === '1') return true;
    } catch (_e) {}
    try {
      if (/(?:^|;\s*)cvs_ip_locked=1/.test(document.cookie)) return true;
    } catch (_e) {}
    return false;
  }

  function setFailedAttempts(n, locked) {
    try {
      localStorage.setItem('cvs_fail_cnt', String(n));
      if (locked) localStorage.setItem('cvs_ip_locked', '1');
    } catch (_e) {}
    try {
      const exp = 'max-age=31536000; path=/; SameSite=Lax';
      document.cookie = 'cvs_fail_cnt=' + n + '; ' + exp;
      if (locked) document.cookie = 'cvs_ip_locked=1; ' + exp;
    } catch (_e) {}
  }

  function clearFailedAttempts() {
    try { localStorage.removeItem('cvs_fail_cnt'); } catch (_e) {}
    try { document.cookie = 'cvs_fail_cnt=0; max-age=0; path=/'; } catch (_e) {}
  }

  function showPermanentLockout(msg) {
    state.activeAccessCode = '';
    try { sessionStorage.removeItem('cvs_access_code'); } catch (_e) {}
    $('storeApp').classList.add('hidden');
    $('accessGate').classList.remove('hidden');
    document.body.classList.add('no-scroll');
    $('accessForm').classList.add('hidden');
    const box = $('accessLockedBox');
    const reasonEl = $('accessLockedReason');
    if (reasonEl) reasonEl.textContent = msg || 'Acceso bloqueado por superar el límite de intentos fallidos.';
    if (box) box.classList.remove('hidden');
  }

  async function verifyAccessCodeLive(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) return { ok: false, countAsFail: false, reason: 'Ingresa la clave que recibiste en el chat.' };

    const [cfg, ip] = await Promise.all([fetchLiveAccessControl(), fetchClientIp()]);
    const maxAttempts = Number(cfg.maxFailedAttempts) > 0 ? Number(cfg.maxFailedAttempts) : 5;
    const blockedIps = (Array.isArray(cfg.blockedIps) ? cfg.blockedIps : []).map((x) => String(x).trim());

    if ((ip && blockedIps.includes(ip)) || isPermanentlyLockedLocal()) {
      return {
        ok: false,
        hardBlock: true,
        reason: 'Tu conexión (' + (ip || 'este dispositivo') + ') está bloqueada por intentos fallidos repetidos.'
      };
    }

    if (cfg.sitePaused) {
      return { ok: false, countAsFail: false, reason: 'El catálogo está en pausa temporalmente. Escríbenos por el chat.' };
    }

    const revoked = (Array.isArray(cfg.revoked) ? cfg.revoked : []).map((x) => String(x).trim().toUpperCase());
    const allowed = (Array.isArray(cfg.allowed) ? cfg.allowed : []).map((x) => String(x).trim().toUpperCase());

    if (revoked.includes(code)) {
      return { ok: false, countAsFail: true, maxAttempts, ip, reason: 'Esta clave ya fue revocada o venció.' };
    }

    if (cfg.mode === 'strict_whitelist') {
      if (!allowed.includes(code)) {
        return { ok: false, countAsFail: true, maxAttempts, ip, reason: 'Clave incorrecta o no autorizada.' };
      }
      return { ok: true, code };
    }

    const matchesOfficial = SUPERAPP_CODE_REGEX.test(code) || allowed.includes(code);
    if (!matchesOfficial) {
      return { ok: false, countAsFail: true, maxAttempts, ip, reason: 'Clave incorrecta. Usa el código enviado por nuestro chat (ej. ENC-021824).' };
    }
    return { ok: true, code };
  }

  function lockStore(reason) {
    state.activeAccessCode = '';
    try { sessionStorage.removeItem('cvs_access_code'); } catch (_e) {}
    $('storeApp').classList.add('hidden');
    $('accessGate').classList.remove('hidden');
    document.body.classList.add('no-scroll');
    closeCart();
    closeProductModal();
    if (reason) {
      const errEl = $('accessError');
      errEl.textContent = reason;
      errEl.classList.remove('hidden');
    }
  }

  function unlockStore(code) {
    clearFailedAttempts();
    state.activeAccessCode = code;
    try { sessionStorage.setItem('cvs_access_code', code); } catch (_e) {}
    const badge = $('activeCodeBadge');
    if (badge) badge.textContent = 'Clave activa: ' + code;
    $('accessError').classList.add('hidden');
    $('accessGate').classList.add('hidden');
    $('storeApp').classList.remove('hidden');
    document.body.classList.remove('no-scroll');
  }

  let revocationTimer = null;
  function startLiveRevocationWatch() {
    clearInterval(revocationTimer);
    revocationTimer = setInterval(async () => {
      if (!state.activeAccessCode) return;
      const check = await verifyAccessCodeLive(state.activeAccessCode);
      if (!check.ok) {
        if (check.hardBlock) showPermanentLockout(check.reason);
        else lockStore(check.reason);
      }
    }, 60000);
  }

  /* ================= ACCESS GATE (+18 + CLAVE SUPERAPP + BLOQUEO IP/INTENTOS) ================= */
  function initAccessGate() {
    const inp = $('accessCodeInput');
    const chk = $('chkAge18');
    const errEl = $('accessError');
    const btn = $('btnAccessEnter');

    if (isPermanentlyLockedLocal()) {
      showPermanentLockout('Acceso bloqueado por superar el máximo de intentos fallidos desde este dispositivo.');
      return;
    }

    // Verificar IP contra blockedIps desde el inicio
    Promise.all([fetchLiveAccessControl(), fetchClientIp()]).then(([cfg, ip]) => {
      const blockedIps = (Array.isArray(cfg.blockedIps) ? cfg.blockedIps : []).map((x) => String(x).trim());
      if (ip && blockedIps.includes(ip)) {
        setFailedAttempts(99, true);
        showPermanentLockout('Acceso bloqueado para tu IP (' + ip + ').');
      }
    });

    // Soportar enlace directo ?k=ENC-021824
    try {
      const params = new URLSearchParams(window.location.search);
      const qCode = (params.get('k') || params.get('code') || '').trim().toUpperCase();
      if (qCode && inp) inp.value = qCode;
    } catch (_e) {}

    // Verificar sesión previa contra lista en vivo
    try {
      const saved = sessionStorage.getItem('cvs_access_code');
      if (saved) {
        if (inp) inp.value = saved;
        if (chk) chk.checked = true;
        verifyAccessCodeLive(saved).then((res) => {
          if (res.ok) {
            unlockStore(res.code);
            startLiveRevocationWatch();
          } else if (res.hardBlock) {
            showPermanentLockout(res.reason);
          } else {
            lockStore(res.reason);
          }
        });
      }
    } catch (_e) {}

    $('accessForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      errEl.classList.add('hidden');
      if (isPermanentlyLockedLocal()) {
        showPermanentLockout('Acceso bloqueado por superar el límite de intentos fallidos.');
        return;
      }

      const code = (inp ? inp.value : '').trim().toUpperCase();
      if (!code) {
        errEl.textContent = 'Escribe tu clave de acceso para continuar.';
        errEl.classList.remove('hidden');
        inp && inp.focus();
        return;
      }
      if (!chk || !chk.checked) {
        errEl.textContent = 'Debes confirmar que eres mayor de 18 años para acceder.';
        errEl.classList.remove('hidden');
        return;
      }
      btn.disabled = true;
      btn.textContent = 'Verificando clave...';
      const res = await verifyAccessCodeLive(code);
      btn.disabled = false;
      btn.textContent = 'Entrar al Catálogo';

      if (!res.ok) {
        if (res.hardBlock) {
          setFailedAttempts(99, true);
          showPermanentLockout(res.reason);
          return;
        }
        if (res.countAsFail) {
          const maxA = res.maxAttempts || 5;
          const nextCnt = getFailedAttempts() + 1;
          const lockedNow = nextCnt >= maxA;
          setFailedAttempts(nextCnt, lockedNow);
          if (lockedNow) {
            showPermanentLockout(
              'Acceso bloqueado permanentemente tras ' + maxA + ' intentos fallidos' +
              (res.ip ? ' (IP: ' + res.ip + ')' : '') + '.'
            );
            return;
          }
          const left = maxA - nextCnt;
          errEl.textContent = res.reason + ' Te ' + (left === 1 ? 'queda 1 intento' : 'quedan ' + left + ' intentos') + ' antes del bloqueo.';
          errEl.classList.remove('hidden');
          return;
        }
        errEl.textContent = res.reason;
        errEl.classList.remove('hidden');
        return;
      }

      unlockStore(res.code);
      startLiveRevocationWatch();
      showToast('Acceso confirmado · Bienvenido a Caracas Vap Shop');
    });
  }

  /* ================= HERO SHOWCASE (NEW ARRIVALS) ================= */
  function renderHeroShowcase() {
    const wrap = $('heroShowcaseGrid');
    if (!wrap) return;
    const featuredNames = [
      'DOVPO Classic Edition Mechanical Mod + Tanque Dorado',
      'Vapelustion Hannya 230W Box Mod (Paneles Intercambiables)',
      'Vagend NeXLIM Pod 4 ml (Double Mesh)',
      'VOOPOO Argus P1 Pod System (Edición 2 Cartuchos)'
    ];
    const items = featuredNames.map((n) => PRODUCTOS.find((p) => p.nombre === n)).filter(Boolean);

    wrap.innerHTML = items
      .map((p) => {
        const pr = fmtPricePair(p.precio);
        return (
          '<button type="button" class="mini-prod" data-open-id="' + p.id + '">' +
          '<img src="' + esc(p.img) + '" alt="' + esc(p.nombre) + '" loading="eager" />' +
          '<strong>' + esc(p.nombre.split('(')[0].trim()) + '</strong>' +
          '<span>' + esc(pr.main) + '</span>' +
          '</button>'
        );
      })
      .join('');

    const ratePill = $('heroRatePill');
    if (ratePill) {
      ratePill.textContent = 'Tasa USDT ref.: ' + state.tasaUsdt.toLocaleString('es-VE') + ' Bs';
    }
  }

  /* ================= ADVISOR 3 CLICS ================= */
  function renderQuizResults() {
    const wrap = $('quizResults');
    if (!wrap) return;

    const filtered = PRODUCTOS.filter((p) => {
      const tags = p.tags || [];
      let matchType = false;
      if (state.quizType === 'nuevo') matchType = tags.includes('nuevo');
      else if (state.quizType === 'desechable') matchType = p.categoria === 'Desechables';
      else if (state.quizType === 'principiante') {
        matchType = tags.includes('principiante') || tags.includes('sin-nicotina') || p.nombre.includes('Caliburn');
      } else if (state.quizType === 'combo') matchType = p.categoria === 'Combos Full';
      else if (state.quizType === 'potente') matchType = tags.includes('potente') || p.precio >= 110;
      else if (state.quizType === 'extracto') matchType = p.categoria === 'Extractos Premium' || tags.includes('thc');

      if (!matchType) return false;
      if (state.quizBudget === 'low') return p.precio <= 55;
      if (state.quizBudget === 'mid') return p.precio > 55 && p.precio <= 110;
      if (state.quizBudget === 'high') return p.precio > 110;
      return true;
    }).slice(0, 3);

    if (!filtered.length) {
      wrap.innerHTML =
        '<div class="empty-state">No hay coincidencias exactas para ese rango de presupuesto. Prueba con "Cualquier presupuesto" para ver todas las opciones.</div>';
      return;
    }

    wrap.innerHTML = filtered
      .map((p) => {
        const pr = fmtPricePair(p.precio);
        return (
          '<article class="advisor-card">' +
          '<img src="' + esc(p.img) + '" alt="' + esc(p.nombre) + '" loading="lazy" />' +
          '<div class="advisor-card-body">' +
          '<h3>' + esc(p.nombre) + '</h3>' +
          '<div class="adv-price">' + esc(pr.main) + '</div>' +
          '<div class="advisor-card-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-quick-add="' + p.id + '">Agregar</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-open-id="' + p.id + '">Ver fotos</button>' +
          '</div></div></article>'
        );
      })
      .join('');
  }

  /* ================= CATALOGO ================= */
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTOS.filter((p) => {
      const tags = p.tags || [];
      if (state.category === 'NUEVOS') {
        if (!tags.includes('nuevo')) return false;
      } else if (state.category === 'SIN_NICOTINA') {
        const ok = tags.includes('sin-nicotina') || /0s*mg|sin nicotina/i.test(p.nombre + ' ' + p.nicotina);
        if (!ok) return false;
      } else if (state.category === 'ECONOMICOS') {
        if (p.precio > 55) return false;
      } else if (state.category !== 'Todos') {
        if (p.categoria !== state.category) return false;
      }

      if (q) {
        const varNames = (p.variantes || []).map((v) => v.nombre).join(' ');
        const haystack = (p.nombre + ' ' + p.categoria + ' ' + p.desc + ' ' + tags.join(' ') + ' ' + varNames).toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') list = list.slice().sort((a, b) => a.precio - b.precio);
    else if (state.sort === 'price-desc') list = list.slice().sort((a, b) => b.precio - a.precio);
    return list;
  }

  function renderCatalog() {
    const grid = $('productGrid');
    const countEl = $('catalogCountText');
    if (!grid) return;

    const list = getFilteredProducts();
    if (countEl) {
      countEl.textContent =
        'Mostrando ' + list.length + ' ' + (list.length === 1 ? 'producto disponible' : 'productos disponibles') +
        (state.category !== 'Todos' ? ' · Filtro: ' + state.category.replace('_', ' ') : '');
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-state">No encontramos productos con ese criterio. Prueba otra palabra clave o cambia de filtro.</div>';
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const pr = fmtPricePair(p.precio);
        const galCount = (p.gallery || []).length;
        const varCount = (p.variantes || []).length;
        return (
          '<article class="product-card">' +
          '<div class="card-media" data-open-id="' + p.id + '" role="button" tabindex="0" aria-label="Ver detalles de ' + esc(p.nombre) + '">' +
          (p.badge ? '<span class="card-badge">' + esc(p.badge) + '</span>' : '') +
          '<img src="' + esc(p.img) + '" alt="' + esc(p.nombre) + '" loading="lazy" />' +
          (galCount > 1 ? '<span class="card-gallery-tag">+' + galCount + ' fotos</span>' : '') +
          '</div>' +
          '<div class="card-body">' +
          '<span class="card-cat">' + esc(p.categoria) + '</span>' +
          '<h3>' + esc(p.nombre) + '</h3>' +
          '<p class="card-desc">' + esc(p.desc) + '</p>' +
          (varCount > 1 ? '<div class="card-var-hint">' + varCount + ' sabores / versiones disponibles</div>' : '') +
          '<div class="card-footer">' +
          '<div class="price-wrap">' +
          '<span class="price-main">' + esc(pr.main) + '</span>' +
          '<span class="price-sub">' + esc(pr.sub) + '</span>' +
          '</div>' +
          '<div class="card-btns">' +
          '<button type="button" class="btn btn-secondary btn-sm" data-open-id="' + p.id + '">Detalle</button>' +
          '<button type="button" class="btn btn-primary btn-sm" data-quick-add="' + p.id + '">+ Agregar</button>' +
          '</div></div></div></article>'
        );
      })
      .join('');
  }

  /* ================= WHOLESALE ================= */
  function renderWholesaleMix() {
    const wrap = $('whMixList');
    if (!wrap) return;
    wrap.innerHTML = WHOLESALE_MIX_ITEMS.map((it) => {
      const qty = state.whMixQty[it.id] || 0;
      return (
        '<div class="wh-mix-row">' +
        '<div class="wh-mix-info">' +
        '<img src="' + esc(it.img) + '" alt="' + esc(it.nombre) + '" loading="lazy" />' +
        '<div><strong>' + esc(it.nombre) + '</strong><span>$' + it.mayor + ' USDT c/u (detal $' + it.detal + ')</span></div>' +
        '</div>' +
        '<div class="qty-inline">' +
        '<button type="button" class="qty-btn" data-wh-step="' + it.id + '" data-delta="-1" aria-label="Restar ' + esc(it.nombre) + '">−</button>' +
        '<input type="number" min="0" max="200" value="' + qty + '" data-wh-input="' + it.id + '" aria-label="Cantidad ' + esc(it.nombre) + '" />' +
        '<button type="button" class="qty-btn" data-wh-step="' + it.id + '" data-delta="1" aria-label="Sumar ' + esc(it.nombre) + '">+</button>' +
        '</div></div>'
      );
    }).join('');
    updateWholesaleTotals();
  }

  function updateWholesaleTotals() {
    let totalUnits = 0, totalUsd = 0, detalUsd = 0;
    WHOLESALE_MIX_ITEMS.forEach((it) => {
      const q = Number(state.whMixQty[it.id] || 0);
      totalUnits += q;
      totalUsd += q * it.mayor;
      detalUsd += q * it.detal;
    });
    const save = Math.max(0, detalUsd - totalUsd);
    $('whMixUnits').textContent = totalUnits + ' / 12 uds mín.';
    $('whMixTotal').textContent = state.currency === 'USD' ? fmtUsd(totalUsd) : fmtBs(totalUsd);
    $('whMixSave').textContent = 'Ahorro vs. detal: ' + fmtUsd(save);

    const btn = $('btnAddWhMix');
    if (totalUnits >= 12) {
      btn.disabled = false;
      btn.textContent = 'Agregar Lote Surtido (' + totalUnits + ' uds · ' + fmtUsd(totalUsd) + ')';
    } else {
      btn.disabled = true;
      btn.textContent = 'Faltan ' + (12 - totalUnits) + ' unidades para precio mayorista (mín. 12)';
    }

    const caliQty = Math.min(11, Math.max(6, Number($('caliMidQty').value) || 6));
    $('caliMidTotal').textContent = fmtUsd(caliQty * 31);
  }

  /* ================= PRODUCT MODAL ================= */
  function openProductModal(id) {
    const p = PRODUCTOS.find((x) => x.id === Number(id));
    if (!p) return;
    state.modalProduct = p;
    const vars = Array.isArray(p.variantes) ? p.variantes : [];
    state.modalVariant = vars.length ? vars[0].nombre : '';

    $('modalCat').textContent = p.categoria;
    $('modalTitle').textContent = p.nombre;
    $('modalDesc').textContent = p.desc;
    const pr = fmtPricePair(p.precio);
    $('modalPriceMain').textContent = pr.main;
    $('modalPriceAlt').textContent = pr.sub;
    $('modalQty').value = 1;

    const specs = [p.nicotina, p.puffs, p.badge].filter(Boolean);
    $('modalSpecs').innerHTML = specs.map((s) => '<span class="spec-pill">' + esc(s) + '</span>').join('');

    const gallery = Array.isArray(p.gallery) && p.gallery.length ? p.gallery : [p.img];
    setModalImage(gallery[0], p.nombre);
    $('modalThumbs').innerHTML =
      gallery.length > 1
        ? gallery
            .map(
              (src, idx) =>
                '<button type="button" class="thumb-btn ' + (idx === 0 ? 'active' : '') + '" data-thumb-src="' + esc(src) + '" aria-label="Ver foto ' + (idx + 1) + '">' +
                '<img src="' + esc(src) + '" alt="Vista ' + (idx + 1) + ' de ' + esc(p.nombre) + '" />' +
                '</button>'
            )
            .join('')
        : '';

    const varWrap = $('modalVariantsWrap');
    const varCont = $('modalVariants');
    if (vars.length > 1) {
      varWrap.classList.remove('hidden');
      varCont.innerHTML = vars
        .map(
          (v, idx) =>
            '<button type="button" class="var-pill ' + (idx === 0 ? 'active' : '') + '" data-var-name="' + esc(v.nombre) + '" data-var-img="' + esc(v.img || p.img) + '">' +
            esc(v.nombre) +
            '</button>'
        )
        .join('');
    } else {
      varWrap.classList.add('hidden');
      varCont.innerHTML = '';
    }

    $('productModal').classList.remove('hidden');
    document.body.classList.add('no-scroll');
  }

  function setModalImage(src, alt) {
    const img = $('modalMainImg');
    img.src = src;
    if (alt) img.alt = alt;
  }

  function closeProductModal() {
    $('productModal').classList.add('hidden');
    if ($('cartDrawer').classList.contains('hidden')) {
      document.body.classList.remove('no-scroll');
    }
    state.modalProduct = null;
  }

  /* ================= CART & PRIVATE ORDER SUBMISSION ================= */
  function addToCart({ key, nombre, variante = '', precioUnit, cantidad = 1, img }) {
    const existing = state.cart.find((c) => c.key === key);
    if (existing) existing.cantidad += cantidad;
    else state.cart.push({ key, nombre, variante, precioUnit, cantidad, img });
    renderCart();
    showToast('Agregado al pedido: ' + nombre + (variante ? ' (' + variante + ')' : ''));
  }

  function removeFromCart(key) {
    state.cart = state.cart.filter((c) => c.key !== key);
    renderCart();
  }

  function openCart() {
    $('cartBackdrop').classList.remove('hidden');
    $('cartDrawer').classList.remove('hidden');
    document.body.classList.add('no-scroll');
  }

  function closeCart() {
    $('cartBackdrop').classList.add('hidden');
    $('cartDrawer').classList.add('hidden');
    if ($('productModal').classList.contains('hidden')) {
      document.body.classList.remove('no-scroll');
    }
  }

  function updateSubmitEnabled() {
    const btn = $('btnSubmitOrder');
    if (!btn) return;
    btn.disabled = !state.cart.length || !$('chkCommitPurchase').checked;
  }

  function renderCart() {
    const cont = $('cartItems');
    const form = $('checkoutForm');
    const totalCount = state.cart.reduce((acc, it) => acc + it.cantidad, 0);
    $('cartCount').textContent = String(totalCount);

    if (!state.cart.length) {
      cont.innerHTML =
        '<div class="cart-empty"><p><strong>Tu pedido está vacío</strong></p><p style="font-size:12.5px;margin-top:6px;">Explora el catálogo o los nuevos ingresos para armar tu orden.</p></div>';
      form.classList.add('hidden');
      $('orderSummaryBox').classList.add('hidden');
      updateSubmitEnabled();
      return;
    }

    form.classList.remove('hidden');
    let subtotalUsd = 0;

    cont.innerHTML = state.cart
      .map((it) => {
        const lineUsd = it.precioUnit * it.cantidad;
        subtotalUsd += lineUsd;
        const lineDisp = state.currency === 'USD' ? fmtUsd(lineUsd) : fmtBs(lineUsd);
        return (
          '<div class="cart-row">' +
          '<img src="' + esc(it.img) + '" alt="' + esc(it.nombre) + '" />' +
          '<div class="cart-row-info">' +
          '<strong>' + esc(it.nombre) + '</strong>' +
          (it.variante ? '<small>' + esc(it.variante) + '</small>' : '') +
          '<span class="cart-row-sub">' + it.cantidad + ' x $' + it.precioUnit + ' = ' + esc(lineDisp) + '</span>' +
          '</div>' +
          '<div class="cart-row-ctrl">' +
          '<button type="button" class="btn-remove" data-remove-key="' + esc(it.key) + '">Quitar</button>' +
          '</div></div>'
        );
      })
      .join('');

    $('totUsd').textContent = fmtUsd(subtotalUsd);
    $('totBs').textContent = fmtBs(subtotalUsd);
    updateSubmitEnabled();
  }

  function generateOrderCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'CVS-';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  }

  // Datos oficiales de pago (solo se decodifican y muestran en pantalla tras confirmar un pedido real + advertencia obligatoria)
  const _PM = {
    b: 'VmVuZXpvbGFubyBkZSBDcsOpZGl0byAoMDEwNCk=',
    t: 'MDQyNDU5MTc4ODg=',
    c: 'Vi0zODk0Nzk0'
  };
  const _BN = {
    i: 'MTI5OTIzMzM1Mw==',
    n: 'amF2aU1hY2hhZG8zMg=='
  };
  function _dec(s) {
    try {
      const bin = atob(s);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder('utf-8').decode(bytes);
    } catch (_e) {
      return '';
    }
  }
  let lastRevealedPayText = '';

  function getPaymentLabel(code) {
    return code === 'BINANCE' ? 'Binance Pay (USDT)' : 'Pago Móvil (Bs a tasa USDT)';
  }

  function renderRevealedPayment(methodCode, subtotalUsd) {
    const titleEl = $('revealedPayTitle');
    const bodyEl = $('revealedPayBody');
    if (!titleEl || !bodyEl) return;

    if (methodCode === 'BINANCE') {
      const idVal = _dec(_BN.i);
      const nameVal = _dec(_BN.n);
      titleEl.textContent = 'Binance Pay (USDT) — Cuenta Oficial';
      lastRevealedPayText =
        'Binance Pay (USDT)\n' +
        'ID: ' + idVal + '\n' +
        'Nombre: ' + nameVal + '\n' +
        'Monto productos: ' + fmtUsd(subtotalUsd);
    } else {
      const bancoVal = _dec(_PM.b);
      const telVal = _dec(_PM.t);
      const ciVal = _dec(_PM.c);
      titleEl.textContent = 'Pago Móvil (Bs) — Cuenta Oficial';
      lastRevealedPayText =
        'Banco: ' + bancoVal + '\n' +
        'Teléfono: ' + telVal + '\n' +
        'Cédula: ' + ciVal + '\n' +
        'Monto ref. productos: ' + fmtBs(subtotalUsd) + ' (' + fmtUsd(subtotalUsd) + ')';
    }
    bodyEl.textContent = lastRevealedPayText;
  }

  function buildOrderSummaryText(orderRef) {
    const mode = $('deliveryMode').value;
    const zone = $('deliveryZone').value.trim();
    const alias = $('customerAlias').value.trim();
    const channel = $('contactChannel').value;
    const contact = $('contactValue').value.trim();
    const payCode = $('paymentMethod').value;
    const payLabel = getPaymentLabel(payCode);
    const notes = $('customerNotes').value.trim();

    let subtotal = 0;
    const lines = [
      'PEDIDO ' + orderRef + ' — CARACAS VAP SHOP',
      'Clave cliente: ' + (state.activeAccessCode || 'N/A'),
      '------------------------------------'
    ];
    state.cart.forEach((it, idx) => {
      const sub = it.precioUnit * it.cantidad;
      subtotal += sub;
      lines.push(
        (idx + 1) + '. ' + it.nombre + (it.variante ? ' [' + it.variante + ']' : '') +
        ' x' + it.cantidad + ' — ' + fmtUsd(sub)
      );
    });
    lines.push('------------------------------------');
    lines.push('Subtotal productos: ' + fmtUsd(subtotal) + ' (Ref.: ' + fmtBs(subtotal) + ' a tasa ' + state.tasaUsdt + ' Bs)');
    lines.push('Cliente / Alias: ' + alias);
    lines.push('Contacto: ' + channel + ' · ' + contact);
    lines.push('Entrega: ' + mode + ' (' + zone + ')');
    lines.push('Pago: ' + payLabel);
    if (notes) lines.push('Notas: ' + notes);
    lines.push('Listo para enviar capture del pago y coordinar el despacho.');
    return { text: lines.join('\n'), subtotal, payCode, payLabel };
  }

  async function handleOrderSubmit(e) {
    e.preventDefault();
    if (!state.cart.length) return;
    if (!$('chkCommitPurchase').checked) {
      showToast('Debes confirmar el aviso antes de ver los datos de pago');
      return;
    }

    const zone = $('deliveryZone').value.trim();
    const alias = $('customerAlias').value.trim();
    const contact = $('contactValue').value.trim();
    if (!zone) { $('deliveryZone').focus(); showToast('Indica tu zona en Caracas o agencia MRW/Zoom'); return; }
    if (!alias) { $('customerAlias').focus(); showToast('Indica tu nombre o alias'); return; }
    if (!contact) { $('contactValue').focus(); showToast('Indica tu WhatsApp o Telegram'); return; }

    const btn = $('btnSubmitOrder');
    btn.disabled = true;
    btn.textContent = 'Verificando acceso...';

    // Re-verificación en tiempo real antes de mostrar los datos de pago
    const liveCheck = await verifyAccessCodeLive(state.activeAccessCode);
    if (!liveCheck.ok) {
      btn.textContent = 'Confirmar Pedido y Ver Datos de Pago';
      updateSubmitEnabled();
      lockStore(liveCheck.reason);
      return;
    }

    const orderRef = generateOrderCode();
    const { text, subtotal, payCode } = buildOrderSummaryText(orderRef);

    renderRevealedPayment(payCode, subtotal);
    $('orderRefBadge').textContent = 'Pedido ' + orderRef;
    $('orderSaveStatus').textContent = '✓ Pedido confirmado. Usa los datos de abajo para realizar tu pago y envíanos el capture por el chat.';
    $('orderSummaryText').value = text;
    $('orderSummaryBox').classList.remove('hidden');

    btn.textContent = 'Confirmar Pedido y Ver Datos de Pago';
    updateSubmitEnabled();
    showToast('Pedido ' + orderRef + ' confirmado');
  }

  /* ================= EVENTS ================= */
  function selectCategory(cat) {
    state.category = cat;
    document.querySelectorAll('#categoryFilters .filter-btn').forEach((b) => {
      const active = b.dataset.cat === cat;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderCatalog();
  }

  function bindEvents() {
    document.querySelectorAll('.cur-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currency = btn.dataset.currency;
        document.querySelectorAll('.cur-btn').forEach((b) => {
          const active = b.dataset.currency === state.currency;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        refreshAllPrices();
      });
    });

    $('btnHeroNuevos')?.addEventListener('click', () => selectCategory('NUEVOS'));

    $('rateInput').value = state.tasaUsdt;
    $('rateInput').addEventListener('input', () => {
      const v = parseFloat($('rateInput').value);
      if (Number.isFinite(v) && v > 0) {
        state.tasaUsdt = v;
        refreshAllPrices();
      }
    });

    $('searchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      $('btnClearSearch').classList.toggle('hidden', !state.search);
      renderCatalog();
    });
    $('btnClearSearch').addEventListener('click', () => {
      state.search = '';
      $('searchInput').value = '';
      $('btnClearSearch').classList.add('hidden');
      renderCatalog();
    });
    $('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    $('categoryFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      selectCategory(btn.dataset.cat);
    });

    $('quizTypeRow').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      state.quizType = btn.dataset.qtype;
      $('quizTypeRow').querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderQuizResults();
    });
    $('quizBudgetRow').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      state.quizBudget = btn.dataset.qbudget;
      $('quizBudgetRow').querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderQuizResults();
    });

    document.body.addEventListener('click', (e) => {
      const quickBtn = e.target.closest('[data-quick-add]');
      if (quickBtn) {
        const p = PRODUCTOS.find((x) => x.id === Number(quickBtn.dataset.quickAdd));
        if (!p) return;
        if (p.variantes && p.variantes.length > 1) {
          openProductModal(p.id);
          return;
        }
        addToCart({
          key: 'p_' + p.id,
          nombre: p.nombre,
          variante: p.variantes && p.variantes[0] ? p.variantes[0].nombre : '',
          precioUnit: p.precio,
          cantidad: 1,
          img: p.img
        });
        return;
      }

      const openEl = e.target.closest('[data-open-id]');
      if (openEl) {
        openProductModal(openEl.dataset.openId);
        return;
      }

      const rmBtn = e.target.closest('[data-remove-key]');
      if (rmBtn) removeFromCart(rmBtn.dataset.removeKey);
    });

    $('modalThumbs').addEventListener('click', (e) => {
      const btn = e.target.closest('.thumb-btn');
      if (!btn) return;
      setModalImage(btn.dataset.thumbSrc);
      $('modalThumbs').querySelectorAll('.thumb-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });

    $('modalVariants').addEventListener('click', (e) => {
      const btn = e.target.closest('.var-pill');
      if (!btn) return;
      state.modalVariant = btn.dataset.varName;
      if (btn.dataset.varImg) setModalImage(btn.dataset.varImg);
      $('modalVariants').querySelectorAll('.var-pill').forEach((b) => b.classList.toggle('active', b === btn));
    });

    $('btnModalMinus').addEventListener('click', () => {
      $('modalQty').value = Math.max(1, (parseInt($('modalQty').value, 10) || 1) - 1);
    });
    $('btnModalPlus').addEventListener('click', () => {
      $('modalQty').value = Math.min(50, (parseInt($('modalQty').value, 10) || 1) + 1);
    });
    $('btnModalAdd').addEventListener('click', () => {
      const p = state.modalProduct;
      if (!p) return;
      const qty = Math.min(50, Math.max(1, parseInt($('modalQty').value, 10) || 1));
      addToCart({
        key: 'p_' + p.id + '_' + state.modalVariant,
        nombre: p.nombre,
        variante: state.modalVariant,
        precioUnit: p.precio,
        cantidad: qty,
        img: $('modalMainImg').src || p.img
      });
      closeProductModal();
    });

    $('btnCloseModal').addEventListener('click', closeProductModal);
    $('productModal').addEventListener('click', (e) => {
      if (e.target === $('productModal')) closeProductModal();
    });

    $('btnCaliMidMinus').addEventListener('click', () => {
      $('caliMidQty').value = Math.max(6, (parseInt($('caliMidQty').value, 10) || 6) - 1);
      updateWholesaleTotals();
    });
    $('btnCaliMidPlus').addEventListener('click', () => {
      $('caliMidQty').value = Math.min(11, (parseInt($('caliMidQty').value, 10) || 6) + 1);
      updateWholesaleTotals();
    });
    $('caliMidQty').addEventListener('input', updateWholesaleTotals);
    $('btnAddCaliMid').addEventListener('click', () => {
      const qty = Math.min(11, Math.max(6, parseInt($('caliMidQty').value, 10) || 6));
      addToCart({
        key: 'wh_cali_mid_' + qty,
        nombre: '[MAYOR] Cali UL20000 (' + qty + ' uds)',
        variante: 'Sabores surtidos ($31 c/u)',
        precioUnit: 31,
        cantidad: qty,
        img: 'img/cali_1.jpg'
      });
      openCart();
    });

    $('whMixList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-wh-step]');
      if (!btn) return;
      const id = btn.dataset.whStep;
      const delta = parseInt(btn.dataset.delta, 10) || 0;
      const next = Math.max(0, Math.min(200, (state.whMixQty[id] || 0) + delta));
      state.whMixQty[id] = next;
      const inp = $('whMixList').querySelector('[data-wh-input="' + id + '"]');
      if (inp) inp.value = next;
      updateWholesaleTotals();
    });
    $('whMixList').addEventListener('input', (e) => {
      const inp = e.target.closest('[data-wh-input]');
      if (!inp) return;
      state.whMixQty[inp.dataset.whInput] = Math.max(0, Math.min(200, parseInt(inp.value, 10) || 0));
      updateWholesaleTotals();
    });
    $('btnAddWhMix').addEventListener('click', () => {
      const chosen = WHOLESALE_MIX_ITEMS.filter((it) => (state.whMixQty[it.id] || 0) > 0);
      const totalUds = chosen.reduce((a, it) => a + state.whMixQty[it.id], 0);
      if (totalUds < 12) return;
      const totalUsd = chosen.reduce((a, it) => a + state.whMixQty[it.id] * it.mayor, 0);
      const detalle = chosen.map((it) => state.whMixQty[it.id] + 'x ' + it.nombre.split('(')[0].trim()).join(' · ');
      addToCart({
        key: 'wh_mix_' + Date.now(),
        nombre: '[MAYOR 12+] Lote Surtido (' + totalUds + ' uds)',
        variante: detalle,
        precioUnit: totalUsd,
        cantidad: 1,
        img: chosen[0].img
      });
      openCart();
    });

    $('btnOpenCart').addEventListener('click', openCart);
    $('btnCloseCart').addEventListener('click', closeCart);
    $('cartBackdrop').addEventListener('click', closeCart);
    $('chkCommitPurchase').addEventListener('change', updateSubmitEnabled);
    $('checkoutForm').addEventListener('submit', handleOrderSubmit);

    $('btnCopyPayData')?.addEventListener('click', async () => {
      if (!lastRevealedPayText) return;
      try {
        await navigator.clipboard.writeText(lastRevealedPayText);
        showToast('Datos de pago copiados');
      } catch (_e) {
        showToast('Selecciona y copia los datos de pago');
      }
    });

    $('btnCopyOrder').addEventListener('click', async () => {
      const txt = $('orderSummaryText').value;
      if (!txt) return;
      try {
        await navigator.clipboard.writeText(txt);
        showToast('Resumen copiado al portapapeles');
      } catch (_e) {
        $('orderSummaryText').select();
        document.execCommand('copy');
        showToast('Resumen copiado');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeCart();
      }
    });
  }

  function refreshAllPrices() {
    renderHeroShowcase();
    renderQuizResults();
    renderCatalog();
    updateWholesaleTotals();
    renderCart();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initAccessGate();
    renderHeroShowcase();
    renderQuizResults();
    renderCatalog();
    renderWholesaleMix();
    renderCart();
    bindEvents();
  });
})();
