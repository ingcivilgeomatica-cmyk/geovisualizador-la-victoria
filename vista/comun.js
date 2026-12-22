// Funciones y textos comunes del modelo 3D y del mapa
const num = (v, d = 0) => Number(v).toFixed(d).replace('.', ','), I = D.ind, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const LOTE = Object.fromEntries(D.lotes.features.map(f => [f.properties.id_lote, f.properties]));
const PRED = Object.fromEntries(D.parcelas.features.map(f => [f.properties.cod_predio, {...f.properties, ...LOTE[f.properties.cod_predio]}]));
const CLASE = {Alta: 'Alto', Media: 'Medio', Baja: 'Bajo'}, hab = k => I[`Riesgo ${k}: habitantes`], POB = I.poblacion.central, Z = I.zona;
const rango = n => D.pal.hab.find(h => n >= h[0] && n < h[1]), enRango = h => D.lotes.features.filter(f => rango(f.properties.n_habitantes) === h);
const TEMAS = {
  uso: {n: 'Uso del suelo', dato: `${num(I.uso.Residencial[1], 2)} ha`, frase: `de suelo residencial. El suelo vacante ocupa ${num(I.uso['Suelo vacante'][1], 2)} ha más.`, u: 'ha', dec: 2, barras: Object.entries(I.uso).map(([k, v]) => [k, D.pal.uso[k], v[1]])},
  riesgo: {n: 'Anegamiento', dato: `${hab('Media')} de ${POB}`, frase: 'habitantes viven en lotes a 25 m o menos de una zona que se anega o de las calles que inundó el río.', u: 'hab', dec: 0, barras: ['Alta', 'Media', 'Baja'].map(k => [`Riesgo ${CLASE[k].toLowerCase()}`, D.pal.riesgo[k], hab(k), `${I[`Riesgo ${k}: lotes`]} lotes`])},
  poblacion: {n: 'Población', dato: `${POB}`, frase: `habitantes estimados, entre ${I.poblacion.bajo} y ${I.poblacion.alto} según el método.`, u: 'lotes', dec: 0, barras: D.pal.hab.map(h => [h[2] === 'Sin habitantes' ? h[2] : h[2] + ' hab', h[3], enRango(h).length])},
  vias: {n: 'Vías', dato: `${num(I['Vía dentro de zonas de anegamiento'])} m`, frase: `de los ${I.vias_m} m de vías están dentro de zonas de anegamiento.`, u: 'm', dec: 0, barras: Object.entries(D.pal.estado).map(([k, c]) => [k, c, I.estado[k] || 0])},
  relieve: {n: 'Relieve', dato: `${num(I['Cota máxima del terreno'] - I['Cota mínima del terreno'], 1)} m`, frase: `de desnivel. El terreno va de ${num(I['Cota mínima del terreno'], 1)} a ${num(I['Cota máxima del terreno'], 1)} msnm.`, u: 'ha', dec: 2, barras: D.altitud.features.map(f => [f.properties.rango + ' msnm', D.pal.altitud[f.properties.rango], f.properties.area_ha])},
  servicios: {n: 'Servicios', dato: `${num(I['Área verde por habitante, población central'], 1)} m²`, frase: `de área verde por habitante, en dos parques que suman ${num(I['Área verde del sector'])} m².`, u: 'm²', dec: 0, barras: D.verdes.features.map(f => [f.properties.nombre, '#66BB6A', f.properties.area_m2])}
};
const EQ = {salud: 'Salud', educacion: 'Educación', religioso: 'Religioso', comercial: 'Comercio', servicios: 'Servicios básicos'};

// Ficha del predio como pares nombre / valor
const ficha = p => [['Uso', p.uso_suelo], ['Superficie', `${num(p.area_m2)} m²`], ...(p.id_lote ? [['Riesgo', CLASE[p.clase_riesgo]], ['Zona más cercana', p.dist_zona_m > 0 ? `${num(p.dist_zona_m)} m` : 'La toca'], ['Habitantes', p.n_habitantes ? `${p.n_habitantes} (estimado)` : 'Ninguno'], ['Edificios', p.n_edificios]] : [])];
