const VERSION = 'aventura-80cb899e7550';
const ARCHIVOS = [
"./",
"index.html",
"estilo.css",
"manifest.json",
"js/aprender.js",
"js/arte.js",
"js/biblioteca.js",
"js/cuaderno.js",
"js/escuela.js",
"js/familia.js",
"js/informe.js",
"js/juego.js",
"js/lectura.js",
"js/mapa.js",
"js/motor.js",
"js/paisajes.js",
"js/progreso.js",
"js/rondas.js",
"js/viaje.js",
"voces/duraciones.js",
"voces/aula.js",
"img/icono-192.png",
"img/icono-512.png",
"voces/aula/en-2aa7b673adf6.mp3",
"voces/aula/en-30a1bc63e6a1.mp3",
"voces/aula/en-40bda4e10ce4.mp3",
"voces/aula/en-4c42f5c45bb3.mp3",
"voces/aula/en-5dfe3cb86d09.mp3",
"voces/aula/en-72525c4d8e0a.mp3",
"voces/aula/en-9cf413a17a7f.mp3",
"voces/aula/en-a2dfef2556bd.mp3",
"voces/aula/en-d2a2d24ba41c.mp3",
"voces/aula/en-ec772f933974.mp3",
"voces/aula/en-f969c0e26ad0.mp3",
"voces/aula/en-fc791a23f111.mp3",
"voces/aula/es-10b12d32a02f.mp3",
"voces/aula/es-1d938c409381.mp3",
"voces/aula/es-230c86aba76e.mp3",
"voces/aula/es-2e7c50f86875.mp3",
"voces/aula/es-4b50d68b6110.mp3",
"voces/aula/es-5df8e0d543ba.mp3",
"voces/aula/es-78776fc0bcb7.mp3",
"voces/aula/es-b859ccbc884b.mp3",
"voces/aula/es-e56c8095ca8d.mp3",
"voces/aula/es-efd92dc6daa4.mp3",
"voces/base/en-290eeb638a80.mp3",
"voces/base/en-4a741fcd4a94.mp3",
"voces/base/en-5b2ea0dcf962.mp3",
"voces/base/en-7432d7c3172e.mp3",
"voces/base/en-a28d045ea2f7.mp3",
"voces/base/en-bc9309c17b91.mp3",
"voces/base/en-ef6efaa04494.mp3",
"voces/base/en-f44e0012b5f3.mp3",
"voces/base/en-f4f6acf00324.mp3",
"voces/base/es-065ef6fbdb76.mp3",
"voces/base/es-7b5eba3da2c4.mp3",
"voces/base/es-95333dde94fd.mp3",
"voces/base/es-b20a54eaa776.mp3",
"voces/base/es-bbe6413bfc18.mp3",
"voces/base/es-c559ec0c8b2b.mp3",
"voces/base/es-cfefa632e193.mp3",
"voces/base/es-e68813064d23.mp3",
"voces/base/es-ea943a43c2ef.mp3"
];
const ORIGINALES = {"voces/es/c10_f.mp3":["es-7b5eba3da2c4.mp3",0,31598],"voces/es/c10_i1.mp3":["es-7b5eba3da2c4.mp3",31598,30136],"voces/es/c11_f.mp3":["es-7b5eba3da2c4.mp3",61734,27837],"voces/es/c11_i1.mp3":["es-7b5eba3da2c4.mp3",89571,25956],"voces/es/c1_f.mp3":["es-7b5eba3da2c4.mp3",115527,31180],"voces/es/c1_i1.mp3":["es-7b5eba3da2c4.mp3",146707,35360],"voces/es/c1_i2.mp3":["es-7b5eba3da2c4.mp3",182067,30136],"voces/es/c2_ese.mp3":["es-7b5eba3da2c4.mp3",212203,24493],"voces/es/c2_f.mp3":["es-7b5eba3da2c4.mp3",236696,30554],"voces/es/c2_i1.mp3":["es-7b5eba3da2c4.mp3",267250,36823],"voces/es/c2_i2.mp3":["es-7b5eba3da2c4.mp3",304073,29091],"voces/es/c2_pista.mp3":["es-7b5eba3da2c4.mp3",333164,20105],"voces/es/c3_f.mp3":["es-7b5eba3da2c4.mp3",353269,27837],"voces/es/c3_i1.mp3":["es-7b5eba3da2c4.mp3",381106,27628],"voces/es/c3_i2.mp3":["es-065ef6fbdb76.mp3",0,19269],"voces/es/c4_f.mp3":["es-065ef6fbdb76.mp3",19269,23448],"voces/es/c4_i1.mp3":["es-065ef6fbdb76.mp3",42717,26792],"voces/es/c4_i2.mp3":["es-065ef6fbdb76.mp3",69509,40585],"voces/es/c5_f.mp3":["es-065ef6fbdb76.mp3",110094,22403],"voces/es/c5_i1.mp3":["es-065ef6fbdb76.mp3",132497,42674],"voces/es/c5_i2.mp3":["es-065ef6fbdb76.mp3",175171,19687],"voces/es/c6_f.mp3":["es-065ef6fbdb76.mp3",194858,29718],"voces/es/c6_i1.mp3":["es-065ef6fbdb76.mp3",224576,22612],"voces/es/c6_i2.mp3":["es-065ef6fbdb76.mp3",247188,23448],"voces/es/c6_i3.mp3":["es-065ef6fbdb76.mp3",270636,26374],"voces/es/c6_paga.mp3":["es-065ef6fbdb76.mp3",297010,11118],"voces/es/c6_pasaste.mp3":["es-065ef6fbdb76.mp3",308128,21985],"voces/es/c6_ya5.mp3":["es-065ef6fbdb76.mp3",330113,33897],"voces/es/c7_b1.mp3":["es-065ef6fbdb76.mp3",364010,29718],"voces/es/c7_b2.mp3":["es-065ef6fbdb76.mp3",393728,23657],"voces/es/c7_f.mp3":["es-c559ec0c8b2b.mp3",0,19687],"voces/es/c7_i1.mp3":["es-c559ec0c8b2b.mp3",19687,32434],"voces/es/c7_i2.mp3":["es-c559ec0c8b2b.mp3",52121,29300],"voces/es/c7_l1.mp3":["es-c559ec0c8b2b.mp3",81421,24911],"voces/es/c7_l2.mp3":["es-c559ec0c8b2b.mp3",106332,47272],"voces/es/c7_n1.mp3":["es-c559ec0c8b2b.mp3",153604,30972],"voces/es/c8_f.mp3":["es-c559ec0c8b2b.mp3",184576,24911],"voces/es/c8_i1.mp3":["es-c559ec0c8b2b.mp3",209487,26792],"voces/es/c9_f.mp3":["es-c559ec0c8b2b.mp3",236279,25956],"voces/es/c9_i1.mp3":["es-c559ec0c8b2b.mp3",262235,23030],"voces/es/cam_cual5.mp3":["es-c559ec0c8b2b.mp3",285265,15925],"voces/es/cam_igual.mp3":["es-c559ec0c8b2b.mp3",301190,17806],"voces/es/cam_inv.mp3":["es-c559ec0c8b2b.mp3",318996,24911],"voces/es/cam_mas.mp3":["es-c559ec0c8b2b.mp3",343907,10074],"voces/es/cam_vale.mp3":["es-c559ec0c8b2b.mp3",353981,11954],"voces/es/casi1.mp3":["es-c559ec0c8b2b.mp3",365935,21149],"voces/es/casi2.mp3":["es-c559ec0c8b2b.mp3",387084,19269],"voces/es/centavos.mp3":["es-c559ec0c8b2b.mp3",406353,11118],"voces/es/cualbien.mp3":["es-cfefa632e193.mp3",0,9656],"voces/es/cualfalta.mp3":["es-cfefa632e193.mp3",9656,11536],"voces/es/cualvolt.mp3":["es-cfefa632e193.mp3",21192,13417],"voces/es/cuantas.mp3":["es-cfefa632e193.mp3",34609,9238],"voces/es/cuantos.mp3":["es-cfefa632e193.mp3",43847,11118],"voces/es/dia_f.mp3":["es-cfefa632e193.mp3",54965,27210],"voces/es/dia_i.mp3":["es-cfefa632e193.mp3",82175,44346],"voces/es/donde_mas.mp3":["es-cfefa632e193.mp3",126521,10909],"voces/es/donde_menos.mp3":["es-cfefa632e193.mp3",137430,12581],"voces/es/el1.mp3":["es-cfefa632e193.mp3",150011,19269],"voces/es/el2.mp3":["es-cfefa632e193.mp3",169280,17597],"voces/es/el3.mp3":["es-cfefa632e193.mp3",186877,20940],"voces/es/el4.mp3":["es-cfefa632e193.mp3",207817,11536],"voces/es/es_mas.mp3":["es-cfefa632e193.mp3",219353,10074],"voces/es/es_menos.mp3":["es-cfefa632e193.mp3",229427,11954],"voces/es/f_bombilla.mp3":["es-cfefa632e193.mp3",241381,20105],"voces/es/f_juntas.mp3":["es-cfefa632e193.mp3",261486,21567],"voces/es/f_mira.mp3":["es-cfefa632e193.mp3",283053,14880],"voces/es/f_otra.mp3":["es-cfefa632e193.mp3",297933,14462],"voces/es/f_sola.mp3":["es-cfefa632e193.mp3",312395,25747],"voces/es/idioma.mp3":["es-cfefa632e193.mp3",338142,16343],"voces/es/l_cam1.mp3":["es-cfefa632e193.mp3",354485,27837],"voces/es/l_cam_p.mp3":["es-cfefa632e193.mp3",382322,32434],"voces/es/l_cin1.mp3":["es-e68813064d23.mp3",0,26792],"voces/es/l_cin2.mp3":["es-e68813064d23.mp3",26792,15716],"voces/es/l_cin_c.mp3":["es-e68813064d23.mp3",42508,26374],"voces/es/l_com1.mp3":["es-e68813064d23.mp3",68882,28673],"voces/es/l_com2.mp3":["es-e68813064d23.mp3",97555,29718],"voces/es/l_con1.mp3":["es-e68813064d23.mp3",127273,32434],"voces/es/l_con2.mp3":["es-e68813064d23.mp3",159707,19687],"voces/es/l_con_f.mp3":["es-e68813064d23.mp3",179394,25747],"voces/es/l_fal1.mp3":["es-e68813064d23.mp3",205141,34942],"voces/es/l_jun1.mp3":["es-e68813064d23.mp3",240083,27210],"voces/es/l_jun_d.mp3":["es-e68813064d23.mp3",267293,24284],"voces/es/l_mon1.mp3":["es-e68813064d23.mp3",291577,20523],"voces/es/l_mon2.mp3":["es-e68813064d23.mp3",312100,20523],"voces/es/l_mon3.mp3":["es-e68813064d23.mp3",332623,11118],"voces/es/l_mon_c.mp3":["es-e68813064d23.mp3",343741,21567],"voces/es/l_sig1.mp3":["es-e68813064d23.mp3",365308,27837],"voces/es/l_sig2.mp3":["es-e68813064d23.mp3",393145,30554],"voces/es/l_vei1.mp3":["es-ea943a43c2ef.mp3",0,31598],"voces/es/l_vei2.mp3":["es-ea943a43c2ef.mp3",31598,15716],"voces/es/l_vol1.mp3":["es-ea943a43c2ef.mp3",47314,31180],"voces/es/m_adios.mp3":["es-ea943a43c2ef.mp3",78494,23030],"voces/es/m_bloq.mp3":["es-ea943a43c2ef.mp3",101524,27210],"voces/es/m_descanso.mp3":["es-ea943a43c2ef.mp3",128734,44555],"voces/es/m_dia.mp3":["es-ea943a43c2ef.mp3",173289,18224],"voces/es/m_hola.mp3":["es-ea943a43c2ef.mp3",191513,30554],"voces/es/m_pronto.mp3":["es-ea943a43c2ef.mp3",222067,32434],"voces/es/m_sig.mp3":["es-ea943a43c2ef.mp3",254501,20105],"voces/es/m_volver.mp3":["es-ea943a43c2ef.mp3",274606,32016],"voces/es/mi_1_1.mp3":["es-ea943a43c2ef.mp3",306622,14253],"voces/es/mi_1_2.mp3":["es-ea943a43c2ef.mp3",320875,14462],"voces/es/mi_1_3.mp3":["es-ea943a43c2ef.mp3",335337,15716],"voces/es/mi_1_4.mp3":["es-ea943a43c2ef.mp3",351053,16761],"voces/es/mi_2_1.mp3":["es-ea943a43c2ef.mp3",367814,15298],"voces/es/mi_2_2.mp3":["es-ea943a43c2ef.mp3",383112,14253],"voces/es/mi_2_3.mp3":["es-ea943a43c2ef.mp3",397365,15298],"voces/es/mi_3_1.mp3":["es-95333dde94fd.mp3",0,15925],"voces/es/mi_3_2.mp3":["es-95333dde94fd.mp3",15925,15298],"voces/es/mi_4_1.mp3":["es-95333dde94fd.mp3",31223,16343],"voces/es/mi_5_1.mp3":["es-95333dde94fd.mp3",47566,15716],"voces/es/mi_5_2.mp3":["es-95333dde94fd.mp3",63282,16343],"voces/es/mi_5_3.mp3":["es-95333dde94fd.mp3",79625,18224],"voces/es/mi_5_4.mp3":["es-95333dde94fd.mp3",97849,16343],"voces/es/mi_5_5.mp3":["es-95333dde94fd.mp3",114192,15925],"voces/es/num0.mp3":["es-95333dde94fd.mp3",130117,7566],"voces/es/num1.mp3":["es-95333dde94fd.mp3",137683,7148],"voces/es/num10.mp3":["es-95333dde94fd.mp3",144831,7566],"voces/es/num11.mp3":["es-95333dde94fd.mp3",152397,8193],"voces/es/num12.mp3":["es-95333dde94fd.mp3",160590,8193],"voces/es/num13.mp3":["es-95333dde94fd.mp3",168783,8611],"voces/es/num14.mp3":["es-95333dde94fd.mp3",177394,9656],"voces/es/num15.mp3":["es-95333dde94fd.mp3",187050,8193],"voces/es/num16.mp3":["es-95333dde94fd.mp3",195243,10492],"voces/es/num17.mp3":["es-95333dde94fd.mp3",205735,10909],"voces/es/num18.mp3":["es-95333dde94fd.mp3",216644,9656],"voces/es/num19.mp3":["es-95333dde94fd.mp3",226300,10074],"voces/es/num2.mp3":["es-95333dde94fd.mp3",236374,7775],"voces/es/num20.mp3":["es-95333dde94fd.mp3",244149,7775],"voces/es/num3.mp3":["es-95333dde94fd.mp3",251924,7775],"voces/es/num4.mp3":["es-95333dde94fd.mp3",259699,7775],"voces/es/num5.mp3":["es-95333dde94fd.mp3",267474,8611],"voces/es/num6.mp3":["es-95333dde94fd.mp3",276085,7775],"voces/es/num7.mp3":["es-95333dde94fd.mp3",283860,8611],"voces/es/num8.mp3":["es-95333dde94fd.mp3",292471,7775],"voces/es/num9.mp3":["es-95333dde94fd.mp3",300246,7775],"voces/es/pr1.mp3":["es-95333dde94fd.mp3",308021,43092],"voces/es/pr2.mp3":["es-95333dde94fd.mp3",351113,30972],"voces/es/pr3.mp3":["es-95333dde94fd.mp3",382085,22194],"voces/es/pr4.mp3":["es-bbe6413bfc18.mp3",0,40585],"voces/es/pr5.mp3":["es-bbe6413bfc18.mp3",40585,28255],"voces/es/pr6.mp3":["es-bbe6413bfc18.mp3",68840,44346],"voces/es/pr7.mp3":["es-bbe6413bfc18.mp3",113186,35360],"voces/es/q_1_1.mp3":["es-bbe6413bfc18.mp3",148546,12581],"voces/es/q_1_2.mp3":["es-bbe6413bfc18.mp3",161127,12999],"voces/es/q_1_3.mp3":["es-bbe6413bfc18.mp3",174126,12999],"voces/es/q_1_4.mp3":["es-bbe6413bfc18.mp3",187125,12372],"voces/es/q_2_1.mp3":["es-bbe6413bfc18.mp3",199497,12581],"voces/es/q_2_2.mp3":["es-bbe6413bfc18.mp3",212078,12581],"voces/es/q_2_3.mp3":["es-bbe6413bfc18.mp3",224659,12581],"voces/es/q_3_1.mp3":["es-bbe6413bfc18.mp3",237240,13417],"voces/es/q_3_2.mp3":["es-bbe6413bfc18.mp3",250657,12999],"voces/es/q_4_1.mp3":["es-bbe6413bfc18.mp3",263656,13417],"voces/es/q_5_1.mp3":["es-bbe6413bfc18.mp3",277073,13835],"voces/es/q_5_2.mp3":["es-bbe6413bfc18.mp3",290908,12999],"voces/es/q_5_3.mp3":["es-bbe6413bfc18.mp3",303907,12581],"voces/es/q_5_4.mp3":["es-bbe6413bfc18.mp3",316488,13835],"voces/es/q_5_5.mp3":["es-bbe6413bfc18.mp3",330323,13835],"voces/es/recuento.mp3":["es-bbe6413bfc18.mp3",344158,11954],"voces/es/toca_igual.mp3":["es-bbe6413bfc18.mp3",356112,12372],"voces/es/toca_mas.mp3":["es-bbe6413bfc18.mp3",368484,11536],"voces/es/total.mp3":["es-bbe6413bfc18.mp3",380020,11954],"voces/es/ys_1_1.mp3":["es-bbe6413bfc18.mp3",391974,12372],"voces/es/ys_1_2.mp3":["es-bbe6413bfc18.mp3",404346,11954],"voces/es/ys_1_3.mp3":["es-b20a54eaa776.mp3",0,12581],"voces/es/ys_1_4.mp3":["es-b20a54eaa776.mp3",12581,12999],"voces/es/ys_2_1.mp3":["es-b20a54eaa776.mp3",25580,12372],"voces/es/ys_2_2.mp3":["es-b20a54eaa776.mp3",37952,11954],"voces/es/ys_2_3.mp3":["es-b20a54eaa776.mp3",49906,12581],"voces/es/ys_3_1.mp3":["es-b20a54eaa776.mp3",62487,12999],"voces/es/ys_3_2.mp3":["es-b20a54eaa776.mp3",75486,13835],"voces/es/ys_4_1.mp3":["es-b20a54eaa776.mp3",89321,12581],"voces/es/ys_5_1.mp3":["es-b20a54eaa776.mp3",101902,12581],"voces/es/ys_5_2.mp3":["es-b20a54eaa776.mp3",114483,12999],"voces/es/ys_5_3.mp3":["es-b20a54eaa776.mp3",127482,12581],"voces/es/ys_5_4.mp3":["es-b20a54eaa776.mp3",140063,12581],"voces/es/ys_5_5.mp3":["es-b20a54eaa776.mp3",152644,12581],"voces/en/c10_f.mp3":["en-4a741fcd4a94.mp3",0,23030],"voces/en/c10_i1.mp3":["en-4a741fcd4a94.mp3",23030,25329],"voces/en/c11_f.mp3":["en-4a741fcd4a94.mp3",48359,27210],"voces/en/c11_i1.mp3":["en-4a741fcd4a94.mp3",75569,20105],"voces/en/c1_f.mp3":["en-4a741fcd4a94.mp3",95674,33061],"voces/en/c1_i1.mp3":["en-4a741fcd4a94.mp3",128735,33479],"voces/en/c1_i2.mp3":["en-4a741fcd4a94.mp3",162214,26792],"voces/en/c2_ese.mp3":["en-4a741fcd4a94.mp3",189006,25747],"voces/en/c2_f.mp3":["en-4a741fcd4a94.mp3",214753,25329],"voces/en/c2_i1.mp3":["en-4a741fcd4a94.mp3",240082,35778],"voces/en/c2_i2.mp3":["en-4a741fcd4a94.mp3",275860,25956],"voces/en/c2_pista.mp3":["en-4a741fcd4a94.mp3",301816,27628],"voces/en/c3_f.mp3":["en-4a741fcd4a94.mp3",329444,20105],"voces/en/c3_i1.mp3":["en-4a741fcd4a94.mp3",349549,24911],"voces/en/c3_i2.mp3":["en-4a741fcd4a94.mp3",374460,23030],"voces/en/c4_f.mp3":["en-4a741fcd4a94.mp3",397490,21567],"voces/en/c4_i1.mp3":["en-290eeb638a80.mp3",0,27628],"voces/en/c4_i2.mp3":["en-290eeb638a80.mp3",27628,35987],"voces/en/c5_f.mp3":["en-290eeb638a80.mp3",63615,20523],"voces/en/c5_i1.mp3":["en-290eeb638a80.mp3",84138,38286],"voces/en/c5_i2.mp3":["en-290eeb638a80.mp3",122424,19687],"voces/en/c6_f.mp3":["en-290eeb638a80.mp3",142111,24493],"voces/en/c6_i1.mp3":["en-290eeb638a80.mp3",166604,22403],"voces/en/c6_i2.mp3":["en-290eeb638a80.mp3",189007,27210],"voces/en/c6_i3.mp3":["en-290eeb638a80.mp3",216217,28673],"voces/en/c6_paga.mp3":["en-290eeb638a80.mp3",244890,11118],"voces/en/c6_pasaste.mp3":["en-290eeb638a80.mp3",256008,25956],"voces/en/c6_ya5.mp3":["en-290eeb638a80.mp3",281964,35360],"voces/en/c7_b1.mp3":["en-290eeb638a80.mp3",317324,33061],"voces/en/c7_b2.mp3":["en-290eeb638a80.mp3",350385,23448],"voces/en/c7_f.mp3":["en-290eeb638a80.mp3",373833,21985],"voces/en/c7_i1.mp3":["en-290eeb638a80.mp3",395818,27210],"voces/en/c7_i2.mp3":["en-ef6efaa04494.mp3",0,25747],"voces/en/c7_l1.mp3":["en-ef6efaa04494.mp3",25747,20940],"voces/en/c7_l2.mp3":["en-ef6efaa04494.mp3",46687,39749],"voces/en/c7_n1.mp3":["en-ef6efaa04494.mp3",86436,29718],"voces/en/c8_f.mp3":["en-ef6efaa04494.mp3",116154,24284],"voces/en/c8_i1.mp3":["en-ef6efaa04494.mp3",140438,23866],"voces/en/c9_f.mp3":["en-ef6efaa04494.mp3",164304,21567],"voces/en/c9_i1.mp3":["en-ef6efaa04494.mp3",185871,19687],"voces/en/cam_cual5.mp3":["en-ef6efaa04494.mp3",205558,17179],"voces/en/cam_igual.mp3":["en-ef6efaa04494.mp3",222737,18642],"voces/en/cam_inv.mp3":["en-ef6efaa04494.mp3",241379,21567],"voces/en/cam_mas.mp3":["en-ef6efaa04494.mp3",262946,11118],"voces/en/cam_vale.mp3":["en-ef6efaa04494.mp3",274064,12581],"voces/en/casi1.mp3":["en-ef6efaa04494.mp3",286645,17179],"voces/en/casi2.mp3":["en-ef6efaa04494.mp3",303824,17179],"voces/en/centavos.mp3":["en-ef6efaa04494.mp3",321003,8193],"voces/en/cualbien.mp3":["en-ef6efaa04494.mp3",329196,14462],"voces/en/cualfalta.mp3":["en-ef6efaa04494.mp3",343658,11954],"voces/en/cualvolt.mp3":["en-ef6efaa04494.mp3",355612,12999],"voces/en/cuantas.mp3":["en-ef6efaa04494.mp3",368611,10492],"voces/en/cuantos.mp3":["en-ef6efaa04494.mp3",379103,10909],"voces/en/dia_f.mp3":["en-ef6efaa04494.mp3",390012,30136],"voces/en/dia_i.mp3":["en-bc9309c17b91.mp3",0,35360],"voces/en/donde_mas.mp3":["en-bc9309c17b91.mp3",35360,10492],"voces/en/donde_menos.mp3":["en-bc9309c17b91.mp3",45852,11954],"voces/en/el1.mp3":["en-bc9309c17b91.mp3",57806,16343],"voces/en/el2.mp3":["en-bc9309c17b91.mp3",74149,15298],"voces/en/el3.mp3":["en-bc9309c17b91.mp3",89447,19687],"voces/en/el4.mp3":["en-bc9309c17b91.mp3",109134,9238],"voces/en/es_mas.mp3":["en-bc9309c17b91.mp3",118372,10909],"voces/en/es_menos.mp3":["en-bc9309c17b91.mp3",129281,12372],"voces/en/f_bombilla.mp3":["en-bc9309c17b91.mp3",141653,21567],"voces/en/f_juntas.mp3":["en-bc9309c17b91.mp3",163220,20105],"voces/en/f_mira.mp3":["en-bc9309c17b91.mp3",183325,13417],"voces/en/f_otra.mp3":["en-bc9309c17b91.mp3",196742,15716],"voces/en/f_sola.mp3":["en-bc9309c17b91.mp3",212458,20940],"voces/en/idioma.mp3":["en-bc9309c17b91.mp3",233398,16343],"voces/en/l_cam1.mp3":["en-bc9309c17b91.mp3",249741,29718],"voces/en/l_cam_p.mp3":["en-bc9309c17b91.mp3",279459,33479],"voces/en/l_cin1.mp3":["en-bc9309c17b91.mp3",312938,23030],"voces/en/l_cin2.mp3":["en-bc9309c17b91.mp3",335968,17179],"voces/en/l_cin_c.mp3":["en-bc9309c17b91.mp3",353147,24284],"voces/en/l_com1.mp3":["en-bc9309c17b91.mp3",377431,25329],"voces/en/l_com2.mp3":["en-f4f6acf00324.mp3",0,26374],"voces/en/l_con1.mp3":["en-f4f6acf00324.mp3",26374,24493],"voces/en/l_con2.mp3":["en-f4f6acf00324.mp3",50867,20940],"voces/en/l_con_f.mp3":["en-f4f6acf00324.mp3",71807,20105],"voces/en/l_fal1.mp3":["en-f4f6acf00324.mp3",91912,36405],"voces/en/l_jun1.mp3":["en-f4f6acf00324.mp3",128317,21149],"voces/en/l_jun_d.mp3":["en-f4f6acf00324.mp3",149466,23030],"voces/en/l_mon1.mp3":["en-f4f6acf00324.mp3",172496,17179],"voces/en/l_mon2.mp3":["en-f4f6acf00324.mp3",189675,19060],"voces/en/l_mon3.mp3":["en-f4f6acf00324.mp3",208735,12581],"voces/en/l_mon_c.mp3":["en-f4f6acf00324.mp3",221316,19687],"voces/en/l_sig1.mp3":["en-f4f6acf00324.mp3",241003,29091],"voces/en/l_sig2.mp3":["en-f4f6acf00324.mp3",270094,28673],"voces/en/l_vei1.mp3":["en-f4f6acf00324.mp3",298767,37241],"voces/en/l_vei2.mp3":["en-f4f6acf00324.mp3",336008,13417],"voces/en/l_vol1.mp3":["en-f4f6acf00324.mp3",349425,29300],"voces/en/m_adios.mp3":["en-f4f6acf00324.mp3",378725,20940],"voces/en/m_bloq.mp3":["en-a28d045ea2f7.mp3",0,32434],"voces/en/m_descanso.mp3":["en-a28d045ea2f7.mp3",32434,50616],"voces/en/m_dia.mp3":["en-a28d045ea2f7.mp3",83050,17597],"voces/en/m_hola.mp3":["en-a28d045ea2f7.mp3",100647,26374],"voces/en/m_pronto.mp3":["en-a28d045ea2f7.mp3",127021,27210],"voces/en/m_sig.mp3":["en-a28d045ea2f7.mp3",154231,21985],"voces/en/m_volver.mp3":["en-a28d045ea2f7.mp3",176216,32016],"voces/en/mi_1_1.mp3":["en-a28d045ea2f7.mp3",208232,14462],"voces/en/mi_1_2.mp3":["en-a28d045ea2f7.mp3",222694,14462],"voces/en/mi_1_3.mp3":["en-a28d045ea2f7.mp3",237156,14880],"voces/en/mi_1_4.mp3":["en-a28d045ea2f7.mp3",252036,15716],"voces/en/mi_2_1.mp3":["en-a28d045ea2f7.mp3",267752,14462],"voces/en/mi_2_2.mp3":["en-a28d045ea2f7.mp3",282214,14253],"voces/en/mi_2_3.mp3":["en-a28d045ea2f7.mp3",296467,15298],"voces/en/mi_3_1.mp3":["en-a28d045ea2f7.mp3",311765,14880],"voces/en/mi_3_2.mp3":["en-a28d045ea2f7.mp3",326645,14462],"voces/en/mi_4_1.mp3":["en-a28d045ea2f7.mp3",341107,16761],"voces/en/mi_5_1.mp3":["en-a28d045ea2f7.mp3",357868,14253],"voces/en/mi_5_2.mp3":["en-a28d045ea2f7.mp3",372121,16343],"voces/en/mi_5_3.mp3":["en-a28d045ea2f7.mp3",388464,15298],"voces/en/mi_5_4.mp3":["en-a28d045ea2f7.mp3",403762,14880],"voces/en/mi_5_5.mp3":["en-7432d7c3172e.mp3",0,15716],"voces/en/num0.mp3":["en-7432d7c3172e.mp3",15716,8611],"voces/en/num1.mp3":["en-7432d7c3172e.mp3",24327,6730],"voces/en/num10.mp3":["en-7432d7c3172e.mp3",31057,7775],"voces/en/num11.mp3":["en-7432d7c3172e.mp3",38832,8193],"voces/en/num12.mp3":["en-7432d7c3172e.mp3",47025,7775],"voces/en/num13.mp3":["en-7432d7c3172e.mp3",54800,9238],"voces/en/num14.mp3":["en-7432d7c3172e.mp3",64038,9029],"voces/en/num15.mp3":["en-7432d7c3172e.mp3",73067,9238],"voces/en/num16.mp3":["en-7432d7c3172e.mp3",82305,9238],"voces/en/num17.mp3":["en-7432d7c3172e.mp3",91543,9238],"voces/en/num18.mp3":["en-7432d7c3172e.mp3",100781,9238],"voces/en/num19.mp3":["en-7432d7c3172e.mp3",110019,9238],"voces/en/num2.mp3":["en-7432d7c3172e.mp3",119257,7148],"voces/en/num20.mp3":["en-7432d7c3172e.mp3",126405,7566],"voces/en/num3.mp3":["en-7432d7c3172e.mp3",133971,7148],"voces/en/num4.mp3":["en-7432d7c3172e.mp3",141119,7148],"voces/en/num5.mp3":["en-7432d7c3172e.mp3",148267,7775],"voces/en/num6.mp3":["en-7432d7c3172e.mp3",156042,8193],"voces/en/num7.mp3":["en-7432d7c3172e.mp3",164235,8193],"voces/en/num8.mp3":["en-7432d7c3172e.mp3",172428,7566],"voces/en/num9.mp3":["en-7432d7c3172e.mp3",179994,7566],"voces/en/pr1.mp3":["en-7432d7c3172e.mp3",187560,39331],"voces/en/pr2.mp3":["en-7432d7c3172e.mp3",226891,33479],"voces/en/pr3.mp3":["en-7432d7c3172e.mp3",260370,25329],"voces/en/pr4.mp3":["en-7432d7c3172e.mp3",285699,31598],"voces/en/pr5.mp3":["en-7432d7c3172e.mp3",317297,21985],"voces/en/pr6.mp3":["en-7432d7c3172e.mp3",339282,33479],"voces/en/pr7.mp3":["en-7432d7c3172e.mp3",372761,33061],"voces/en/q_1_1.mp3":["en-7432d7c3172e.mp3",405822,11954],"voces/en/q_1_2.mp3":["en-5b2ea0dcf962.mp3",0,12581],"voces/en/q_1_3.mp3":["en-5b2ea0dcf962.mp3",12581,12372],"voces/en/q_1_4.mp3":["en-5b2ea0dcf962.mp3",24953,12581],"voces/en/q_2_1.mp3":["en-5b2ea0dcf962.mp3",37534,12581],"voces/en/q_2_2.mp3":["en-5b2ea0dcf962.mp3",50115,12581],"voces/en/q_2_3.mp3":["en-5b2ea0dcf962.mp3",62696,12581],"voces/en/q_3_1.mp3":["en-5b2ea0dcf962.mp3",75277,12372],"voces/en/q_3_2.mp3":["en-5b2ea0dcf962.mp3",87649,12372],"voces/en/q_4_1.mp3":["en-5b2ea0dcf962.mp3",100021,12999],"voces/en/q_5_1.mp3":["en-5b2ea0dcf962.mp3",113020,12999],"voces/en/q_5_2.mp3":["en-5b2ea0dcf962.mp3",126019,13417],"voces/en/q_5_3.mp3":["en-5b2ea0dcf962.mp3",139436,12581],"voces/en/q_5_4.mp3":["en-5b2ea0dcf962.mp3",152017,12372],"voces/en/q_5_5.mp3":["en-5b2ea0dcf962.mp3",164389,12999],"voces/en/rd_bat.mp3":["en-5b2ea0dcf962.mp3",177388,9943],"voces/en/rd_bed.mp3":["en-5b2ea0dcf962.mp3",187331,9630],"voces/en/rd_bus.mp3":["en-5b2ea0dcf962.mp3",196961,10414],"voces/en/rd_cat.mp3":["en-5b2ea0dcf962.mp3",207375,9943],"voces/en/rd_chain.mp3":["en-5b2ea0dcf962.mp3",217318,10727],"voces/en/rd_chair.mp3":["en-5b2ea0dcf962.mp3",228045,10257],"voces/en/rd_cheese.mp3":["en-5b2ea0dcf962.mp3",238302,10884],"voces/en/rd_cherry.mp3":["en-5b2ea0dcf962.mp3",249186,10414],"voces/en/rd_chick.mp3":["en-5b2ea0dcf962.mp3",259600,10414],"voces/en/rd_chicken.mp3":["en-5b2ea0dcf962.mp3",270014,11667],"voces/en/rd_dog.mp3":["en-5b2ea0dcf962.mp3",281681,9943],"voces/en/rd_duck.mp3":["en-5b2ea0dcf962.mp3",291624,9943],"voces/en/rd_fan.mp3":["en-5b2ea0dcf962.mp3",301567,10727],"voces/en/rd_fish.mp3":["en-5b2ea0dcf962.mp3",312294,10884],"voces/en/rd_fox.mp3":["en-5b2ea0dcf962.mp3",323178,11511],"voces/en/rd_frog.mp3":["en-5b2ea0dcf962.mp3",334689,11040],"voces/en/rd_moon.mp3":["en-5b2ea0dcf962.mp3",345729,10257],"voces/en/rd_mouse.mp3":["en-5b2ea0dcf962.mp3",355986,10570],"voces/en/rd_seal.mp3":["en-5b2ea0dcf962.mp3",366556,10100],"voces/en/rd_shark.mp3":["en-5b2ea0dcf962.mp3",376656,10570],"voces/en/rd_sheep.mp3":["en-5b2ea0dcf962.mp3",387226,10414],"voces/en/rd_shell.mp3":["en-5b2ea0dcf962.mp3",397640,10257],"voces/en/rd_ship.mp3":["en-5b2ea0dcf962.mp3",407897,10414],"voces/en/rd_shirt.mp3":["en-f44e0012b5f3.mp3",0,10257],"voces/en/rd_shoe.mp3":["en-f44e0012b5f3.mp3",10257,9787],"voces/en/rd_sock.mp3":["en-f44e0012b5f3.mp3",20044,10414],"voces/en/rd_sun.mp3":["en-f44e0012b5f3.mp3",30458,10570],"voces/en/recuento.mp3":["en-f44e0012b5f3.mp3",41028,11954],"voces/en/toca_igual.mp3":["en-f44e0012b5f3.mp3",52982,12581],"voces/en/toca_mas.mp3":["en-f44e0012b5f3.mp3",65563,11536],"voces/en/total.mp3":["en-f44e0012b5f3.mp3",77099,11954],"voces/en/ys_1_1.mp3":["en-f44e0012b5f3.mp3",89053,11118],"voces/en/ys_1_2.mp3":["en-f44e0012b5f3.mp3",100171,11954],"voces/en/ys_1_3.mp3":["en-f44e0012b5f3.mp3",112125,12581],"voces/en/ys_1_4.mp3":["en-f44e0012b5f3.mp3",124706,11118],"voces/en/ys_2_1.mp3":["en-f44e0012b5f3.mp3",135824,12372],"voces/en/ys_2_2.mp3":["en-f44e0012b5f3.mp3",148196,11118],"voces/en/ys_2_3.mp3":["en-f44e0012b5f3.mp3",159314,12999],"voces/en/ys_3_1.mp3":["en-f44e0012b5f3.mp3",172313,12581],"voces/en/ys_3_2.mp3":["en-f44e0012b5f3.mp3",184894,11954],"voces/en/ys_4_1.mp3":["en-f44e0012b5f3.mp3",196848,11954],"voces/en/ys_5_1.mp3":["en-f44e0012b5f3.mp3",208802,11536],"voces/en/ys_5_2.mp3":["en-f44e0012b5f3.mp3",220338,11954],"voces/en/ys_5_3.mp3":["en-f44e0012b5f3.mp3",232292,12581],"voces/en/ys_5_4.mp3":["en-f44e0012b5f3.mp3",244873,13835],"voces/en/ys_5_5.mp3":["en-f44e0012b5f3.mp3",258708,13835]};
// Instalación de la aventura. Se puede interrumpir y reanudar sin tirar la versión anterior.
const descargas = ARCHIVOS.filter(a=>a!=='./');
let pendiente;
async function instalar() {
  const cache=await caches.open(VERSION);
  const disponibles=new Set((await cache.keys()).map(r=>r.url));
  const cola=descargas.filter(a=>!disponibles.has(new URL(a,self.registration.scope).href));
  let cargadas=descargas.length-cola.length;
  if(!cola.length)return;
  const ventanas=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>c.url.startsWith(self.registration.scope));
  const avisar=()=>ventanas.forEach(c=>c.postMessage({tipo:'wildstar-descarga',total:descargas.length,cargadas}));
  avisar();
  async function descargar(){
    while(cola.length){
      const ruta=cola.shift();
      for(let intento=0;;intento++){
        try {
          const r=await fetch(ruta,{cache:'reload'});
          if(!r.ok||(!ruta.endsWith('.html')&&r.headers.get('Content-Type')?.includes('text/html')))throw Error(ruta);
          // No dejar que un paquete truncado se marque como descargado.
          const codigo=/-([a-f0-9]{12})\.mp3$/.exec(ruta);
          if(codigo) {
            const huella=await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer());
            const prefijo=Array.from(new Uint8Array(huella,0,6),b=>b.toString(16).padStart(2,'0')).join('');
            if(prefijo!==codigo[1])throw Error(ruta);
          }
          await cache.put(ruta,r);
          cargadas++;avisar();
          break;
        }catch(error){
          if(intento>=2){cola.length=0;throw error;}
          await new Promise(r=>setTimeout(r,800*(intento+1)));
        }
      }
    }
  }
  await Promise.all(Array.from({length:6},descargar));
}
function preparar(){
  if(!pendiente)pendiente=instalar().finally(()=>{pendiente=null;});
  return pendiente;
}
self.addEventListener('install',e=>e.waitUntil(preparar().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()){
    if(/^aventura-(?:[0-9a-f]{8}|[0-9a-f]{12})$/.test(k)&&k!==VERSION)await caches.delete(k);
  }
  await self.clients.claim();
})()));
// También detecta una caché que el navegador haya vaciado entre dos visitas.
self.addEventListener('message',e=>{
  if(e.data?.tipo!=='wildstar-comprobar'||!e.ports[0])return;
  const informar=ok=>e.ports[0].postMessage({ok,version:VERSION});
  e.waitUntil(preparar().then(()=>informar(true),()=>informar(false)));
});
self.addEventListener('fetch', e => {
  const req=e.request;
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  const ruta=req.url.slice(self.registration.scope.length).split('?')[0]||'index.html';
  const pista=Object.hasOwn(ORIGINALES,ruta)?ORIGINALES[ruta]:null;
  if(!pista&&!ARCHIVOS.includes(ruta))return;
  e.respondWith((async()=>{
    const cache=await caches.open(VERSION);
    const r=await cache.match(pista?'voces/base/'+pista[0]:ruta);
    if(!r)return fetch(req);
    const rango=/^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range'));
    if(!pista&&(!rango||!ruta.endsWith('.mp3')))return r;
    const bloque=await r.blob();
    const audio=pista?bloque.slice(pista[1],pista[1]+pista[2],'audio/mpeg'):bloque;
    const headers={'Content-Type':'audio/mpeg','Accept-Ranges':'bytes'};
    if(!rango||!rango[1]&&!rango[2]){
      return new Response(audio,{headers:{...headers,'Content-Length':audio.size}});
    }
    // Safari pide fragmentos de audio, incluso al reproducir desde el inicio.
    const desde=rango[1]?+rango[1]:Math.max(0,audio.size-Number(rango[2]));
    const hasta=rango[1]&&rango[2]?Math.min(+rango[2],audio.size-1):audio.size-1;
    if(desde>hasta)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+audio.size}});
    return new Response(audio.slice(desde,hasta+1),{status:206,headers:{
      ...headers,'Content-Range':`bytes ${desde}-${hasta}/${audio.size}`,'Content-Length':hasta-desde+1
    }});
  })());
});
