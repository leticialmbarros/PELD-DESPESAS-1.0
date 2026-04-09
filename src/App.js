import React, { useState, useMemo } from "react";

const C = {
  bg:"#f4f1eb", card:"#ffffff", border:"#e2ddd4", faint:"#ede9e0",
  text:"#1a1f14", sub:"#4a5240", muted:"#7a826a",
  forest:"#2d4a1e", green:"#4a7c35", mid:"#6fa84a", light:"#a8c87a",
  gold:"#b8852a", earth:"#7a4f2a",
  danger:"#7a2020", warn:"#7a5a1a",
  tagbg:"#e4edda", tagt:"#2d4a1e",
};
const F = "'Inter','Segoe UI',system-ui,sans-serif";

const DESPESAS = [
  {data:"19/09/2025",mes:"setembro", mb:"Sandra Cristina Müller",      gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Diária",                              fn:"CNPq",   vl:1140.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"03 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"19/09/2025",mes:"setembro", mb:"Sandra Cristina Müller",      gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Combustível",                         fn:"CNPq",   vl:239.21,   cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"39 L de combustível para ida a campo"},
  {data:"19/09/2025",mes:"setembro", mb:"Kauane Maiara Bordin",        gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Diária",                              fn:"CNPq",   vl:1140.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"03 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"06/11/2025",mes:"novembro", mb:"Guendalina Turcato",          gr:"Vertebrados",  sb:"Anfíbios",             rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:669.00,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Compras de Lactato"},
  {data:"03/12/2025",mes:"dezembro", mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:3747.23,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"Compras de Tecidos e itens para armadilhas"},
  {data:"12/12/2025",mes:"dezembro", mb:"Ismael Franz",                gr:"Vertebrados",  sb:"Répteis Squamata",     rb:"Diária",                              fn:"CNPq",   vl:760.00,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"02 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"12/12/2025",mes:"dezembro", mb:"Arthur Venancio de Santana",  gr:"Vertebrados",  sb:"Mamíferos",            rb:"Diária",                              fn:"CNPq",   vl:1140.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"03 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"12/12/2025",mes:"dezembro", mb:"Cassiana Alves de Aguiar",    gr:"Vertebrados",  sb:"Aves",                 rb:"Diária",                              fn:"CNPq",   vl:380.00,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Diária para ida à Reserva do PRÓ-MATA"},
  {data:"12/12/2025",mes:"dezembro", mb:"Eduardo Eizirik",             gr:"Vertebrados",  sb:"Coordenação Geral",    rb:"Serv. Terceiros – PJ",                fn:"CNPq",   vl:5448.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Recuperação de Dados"},
  {data:"29/12/2025",mes:"dezembro", mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:225.00,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"03 unidades de Refletor de LED – Luz Branca"},
  {data:"29/12/2025",mes:"dezembro", mb:"Arthur Venancio de Santana",  gr:"Vertebrados",  sb:"Mamíferos",            rb:"Serv. Terceiros – PJ",                fn:"CNPq",   vl:2142.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"Revisão/recarga de 7 armadilhas fotográficas"},
  {data:"06/01/2026",mes:"janeiro",  mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:2312.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Cabo pp 2x2 – 300 metros"},
  {data:"06/01/2026",mes:"janeiro",  mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Mat. Permanente",                     fn:"FAPERGS",vl:3999.90,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"Estação de Energia Portátil 1000W"},
  {data:"08/01/2026",mes:"janeiro",  mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:314.97,   cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"Refletor de LED – Luz Negra – 03 unidades"},
  {data:"08/01/2026",mes:"janeiro",  mb:"Kauane Maiara Bordin",        gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Diária",                              fn:"CNPq",   vl:1140.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"03 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"08/01/2026",mes:"janeiro",  mb:"Davi da Cunha Morales",       gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Diária",                              fn:"CNPq",   vl:1140.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"03 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"08/01/2026",mes:"janeiro",  mb:"Arthur Venancio de Santana",  gr:"Vertebrados",  sb:"Mamíferos",            rb:"Mat. Captura de Espécimes",           fn:"CNPq",   vl:1452.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Rede de Neblina – 14 redes"},
  {data:"09/01/2026",mes:"janeiro",  mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:1080.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Paracord 4mm – 300 metros"},
  {data:"09/01/2026",mes:"janeiro",  mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:508.44,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Cabos de Vassoura – 200 unidades"},
  {data:"09/01/2026",mes:"janeiro",  mb:"Arthur Venancio de Santana",  gr:"Vertebrados",  sb:"Mamíferos",            rb:"Diária",                              fn:"CNPq",   vl:2280.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"06 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"09/01/2026",mes:"janeiro",  mb:"Cassiana Alves de Aguiar",    gr:"Vertebrados",  sb:"Aves",                 rb:"Diária",                              fn:"CNPq",   vl:2280.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"06 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"09/01/2026",mes:"janeiro",  mb:"Ismael Franz",                gr:"Vertebrados",  sb:"Répteis Squamata",     rb:"Diária",                              fn:"CNPq",   vl:2280.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"06 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"15/01/2026",mes:"janeiro",  mb:"Suzana de Moura Pereira",     gr:"DNAAmbiental", sb:"eDNA – Big Data",      rb:"Diária",                              fn:"CNPq",   vl:1520.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"04 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"15/01/2026",mes:"janeiro",  mb:"Laura Roberta Pinto Utz",     gr:"DNAAmbiental", sb:"eDNA – Big Data",      rb:"Diária",                              fn:"CNPq",   vl:1520.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"04 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"15/01/2026",mes:"janeiro",  mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:670.50,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Tinta Spray Vermelha – 30 unidades"},
  {data:"19/01/2026",mes:"janeiro",  mb:"Davi da Cunha Morales",       gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Diária",                              fn:"CNPq",   vl:1140.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"03 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"19/01/2026",mes:"janeiro",  mb:"Kauane Maiara Bordin",        gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Diária",                              fn:"CNPq",   vl:1140.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"03 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"22/01/2026",mes:"janeiro",  mb:"Sandra Cristina Müller",      gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Diária",                              fn:"CNPq",   vl:1140.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"03 diárias para idas à Reserva do PRÓ-MATA"},
  {data:"22/01/2026",mes:"janeiro",  mb:"Eduardo Eizirik",             gr:"Vertebrados",  sb:"Coordenação Geral",    rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:694.60,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Material para utilização no laboratório"},
  {data:"18/02/2026",mes:"fevereiro",mb:"Arthur Venancio de Santana",  gr:"Vertebrados",  sb:"Mamíferos",            rb:"Mat. Captura de Espécimes",           fn:"CNPq",   vl:2688.60,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Armadilhas de chapa de alumínio – 16 un."},
  {data:"24/02/2026",mes:"fevereiro",mb:"Fernanda Esteves Pinós",      gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Mat. Diversos",                       fn:"CNPq",   vl:122.00,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Bobina de EVA"},
  {data:"24/02/2026",mes:"fevereiro",mb:"Fernanda Esteves Pinós",      gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:262.95,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Material para Entomologia"},
  {data:"24/02/2026",mes:"fevereiro",mb:"Fernanda Esteves Pinós",      gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:919.00,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Material para Entomologia"},
  {data:"24/02/2026",mes:"fevereiro",mb:"Fernanda Esteves Pinós",      gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:121.89,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Cânfora em pó"},
  {data:"24/02/2026",mes:"fevereiro",mb:"Fernanda Esteves Pinós",      gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Mat. Diversos",                       fn:"CNPq",   vl:245.07,   cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"Materiais de Papelaria"},
  {data:"27/02/2026",mes:"fevereiro",mb:"Miguel Machado da Silva",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:5700.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"15 diárias – Reserva PRÓ-MATA"},
  {data:"27/02/2026",mes:"fevereiro",mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:5700.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"15 diárias – Reserva PRÓ-MATA"},
  {data:"27/02/2026",mes:"fevereiro",mb:"Williams Paredes Munguia",    gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:5700.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"15 diárias – Reserva PRÓ-MATA"},
  {data:"03/03/2026",mes:"março",    mb:"Valentina Brocker Junqueira", gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:5700.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"15 diárias – Reserva PRÓ-MATA"},
  {data:"03/03/2026",mes:"março",    mb:"Arthur Venancio de Santana",  gr:"Vertebrados",  sb:"Mamíferos",            rb:"Diária",                              fn:"CNPq",   vl:2280.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"06 diárias – Reserva PRÓ-MATA"},
  {data:"03/03/2026",mes:"março",    mb:"Cassiana Alves de Aguiar",    gr:"Vertebrados",  sb:"Mamíferos",            rb:"Diária",                              fn:"CNPq",   vl:2280.00,  cc:true,  ext:true,  status:"Pago/Concluído", comp:true,  desc:"06 diárias – Reserva PRÓ-MATA"},
  {data:"13/03/2026",mes:"março",    mb:"Eduardo Eizirik",             gr:"Vertebrados",  sb:"Mamíferos",            rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:1398.10,  cc:false, ext:true,  status:"Em cotação",     comp:true,  desc:"Materiais para utilização em laboratório"},
  {data:"13/03/2026",mes:"março",    mb:"Laura Roberta Pinto Utz",     gr:"DNAAmbiental", sb:"eDNA – Big Data",      rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:1350.00,  cc:false, ext:true,  status:"Em cotação",     comp:true,  desc:"Kit de Purificação de DNA genômico"},
  {data:"14/03/2026",mes:"março",    mb:"Eduardo Eizirik",             gr:"Vertebrados",  sb:"Mamíferos",            rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:8250.00,  cc:false, ext:true,  status:"Em cotação",     comp:true,  desc:"DNEASY Blood&Tissue QIAGEN – 250 extrações"},
  {data:"16/03/2026",mes:"março",    mb:"Fernanda Esteves Pinós",      gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:115.60,   cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"Tubos Falcon para Centrífuga – 50 un."},
  {data:"23/03/2026",mes:"março",    mb:"Miguel Machado da Silva",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:3800.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"10 diárias – Reserva PRÓ-MATA"},
  {data:"23/03/2026",mes:"março",    mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:3800.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"10 diárias – Reserva PRÓ-MATA"},
  {data:"23/03/2026",mes:"março",    mb:"Williams Paredes Munguia",    gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:3800.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"10 diárias – Reserva PRÓ-MATA"},
  {data:"23/03/2026",mes:"março",    mb:"Valentina Brocker Junqueira", gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:3800.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"10 diárias – Reserva PRÓ-MATA"},
  {data:"02/04/2026",mes:"abril",    mb:"Miguel Machado da Silva",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:2280.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"06 diárias – Reserva PRÓ-MATA"},
  {data:"02/04/2026",mes:"abril",    mb:"Renato Augusto Teixeira",     gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:2280.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"06 diárias – Reserva PRÓ-MATA"},
  {data:"02/04/2026",mes:"abril",    mb:"Valentina Brocker Junqueira", gr:"Artropodes",   sb:"Aracnologia",          rb:"Diária",                              fn:"CNPq",   vl:2280.00,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"06 diárias – Reserva PRÓ-MATA"},
  {data:"02/04/2026",mes:"abril",    mb:"Mariana Beal Neves",          gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Diária",                              fn:"CNPq",   vl:1520.00,  cc:false, ext:false, status:"Pago/Concluído", comp:true,  desc:"04 diárias – Reserva PRÓ-MATA"},
  {data:"02/04/2026",mes:"abril",    mb:"Fernanda Esteves Pinós",      gr:"Plantas",      sb:"Parcelas Campestres",  rb:"Diária",                              fn:"CNPq",   vl:1140.00,  cc:false, ext:false, status:"Pago/Concluído", comp:true,  desc:"03 diárias – Reserva PRÓ-MATA"},
  {data:"02/04/2026",mes:"abril",    mb:"Arthur Venancio de Santana",  gr:"Vertebrados",  sb:"Mamíferos",            rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:410.00,   cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"50 Estacas de Madeira"},
  {data:"02/04/2026",mes:"abril",    mb:"Arthur Venancio de Santana",  gr:"Vertebrados",  sb:"Mamíferos",            rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:51.94,    cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"400 metros de barbante"},
  {data:"02/04/2026",mes:"abril",    mb:"Arthur Venancio de Santana",  gr:"Vertebrados",  sb:"Mamíferos",            rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:470.00,   cc:false, ext:false, status:"Pago/Concluído", comp:true,  desc:"150 cabos de madeira"},
  {data:"02/04/2026",mes:"abril",    mb:"Arthur Venancio de Santana",  gr:"Vertebrados",  sb:"Mamíferos",            rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:1100.10,  cc:false, ext:true,  status:"Pago/Concluído", comp:true,  desc:"Cestos de Lixo 50L – 30 un."},
  {data:"06/04/2026",mes:"abril",    mb:"Ruara Mendes",                gr:"Artropodes",   sb:"Aranhas Campestres",   rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:155.69,   cc:false, ext:false, status:"Pago/Concluído", comp:true,  desc:"Lâminas e Lamínulas Microscópicas"},
  {data:"06/04/2026",mes:"abril",    mb:"Ruara Mendes",                gr:"Artropodes",   sb:"Aranhas Campestres",   rb:"Mat. Consumo – Campo",                fn:"CNPq",   vl:1178.33,  cc:false, ext:false, status:"Pago/Concluído", comp:true,  desc:"Redes Puçá Entomológico – 3 un."},
  {data:"06/04/2026",mes:"abril",    mb:"Ruara Mendes",                gr:"Artropodes",   sb:"Aranhas Campestres",   rb:"Mat. Consumo – Laboratório",          fn:"CNPq",   vl:828.00,   cc:false, ext:false, status:"Pago/Concluído", comp:true,  desc:"Materiais de Entomologia"},
];

const MESES_ORD = ["setembro","outubro","novembro","dezembro","janeiro","fevereiro","março","abril"];
const CG = {Plantas:C.forest, Vertebrados:C.green, Artropodes:C.gold, DNAAmbiental:C.earth};
const cg = g => CG[g]||C.muted;
const fmt = v => v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const pct = (v,t) => t>0?Math.min(100,(v/t)*100).toFixed(1):"0.0";

const TABS = ["🏠 Visão Geral","👥 Por Grupo","📋 Lançamentos","🔁 Conciliação","📅 Por Mês"];

export default function App() {
  const [tab, setTab] = useState(0);
  const [grFiltro, setGrFiltro] = useState("Todos");
  const [mesFiltro, setMesFiltro] = useState("Todos");
  const [busca, setBusca] = useState("");

  const total = useMemo(()=>DESPESAS.reduce((s,d)=>s+d.vl,0),[]);
  const totCNPq = useMemo(()=>DESPESAS.filter(d=>d.fn==="CNPq").reduce((s,d)=>s+d.vl,0),[]);
  const totFAP  = useMemo(()=>DESPESAS.filter(d=>d.fn==="FAPERGS").reduce((s,d)=>s+d.vl,0),[]);

  const porGrupo = useMemo(()=>{
    const m={};DESPESAS.forEach(d=>{m[d.gr]=(m[d.gr]||0)+d.vl;});
    return Object.entries(m).sort((a,b)=>b[1]-a[1]);
  },[]);

  const porRubrica = useMemo(()=>{
    const m={};DESPESAS.forEach(d=>{m[d.rb]=(m[d.rb]||0)+d.vl;});
    return Object.entries(m).sort((a,b)=>b[1]-a[1]);
  },[]);

  const porMes = useMemo(()=>{
    const m={};DESPESAS.forEach(d=>{m[d.mes]=(m[d.mes]||0)+d.vl;});
    return MESES_ORD.filter(x=>m[x]).map(x=>({l:x.slice(0,3).charAt(0).toUpperCase()+x.slice(1,3),mes:x,v:m[x]}));
  },[]);

  const porMembro = useMemo(()=>{
    const m={};DESPESAS.forEach(d=>{m[d.mb]=(m[d.mb]||0)+d.vl;});
    return Object.entries(m).sort((a,b)=>b[1]-a[1]);
  },[]);

  const ccSim  = DESPESAS.filter(d=>d.cc),  ccNao  = DESPESAS.filter(d=>!d.cc);
  const extSim = DESPESAS.filter(d=>d.ext), extNao = DESPESAS.filter(d=>!d.ext);
  const vCC    = ccSim.reduce((s,d)=>s+d.vl,0);
  const vCCn   = ccNao.reduce((s,d)=>s+d.vl,0);
  const vExt   = extSim.reduce((s,d)=>s+d.vl,0);
  const vExtn  = extNao.reduce((s,d)=>s+d.vl,0);
  const pendCC = DESPESAS.filter(d=>!d.cc);

  const emCotacao = DESPESAS.filter(d=>d.status==="Em cotação");
  const vCotacao  = emCotacao.reduce((s,d)=>s+d.vl,0);

  const maxBar = Math.max(...porMes.map(m=>m.v),1);
  const maxRub = Math.max(...porRubrica.map(r=>r[1]),1);

  const grupos = ["Todos",...new Set(DESPESAS.map(d=>d.gr))];
  const meses  = ["Todos",...MESES_ORD.filter(x=>DESPESAS.some(d=>d.mes===x))];

  const despFiltradas = useMemo(()=>DESPESAS.filter(d=>{
    if(grFiltro!=="Todos"&&d.gr!==grFiltro) return false;
    if(mesFiltro!=="Todos"&&d.mes!==mesFiltro) return false;
    if(busca&&!`${d.mb} ${d.desc} ${d.rb} ${d.gr}`.toLowerCase().includes(busca.toLowerCase())) return false;
    return true;
  }),[grFiltro,mesFiltro,busca]);

  // helpers UI
  const Bar=({v,max,cor,h=8})=>(
    <div style={{background:C.faint,borderRadius:99,height:h,overflow:"hidden"}}>
      <div style={{width:`${Math.min(100,(v/(max||1))*100)}%`,height:"100%",background:cor,borderRadius:99}}/>
    </div>
  );
  const Chip=({children,bg,color})=>(
    <span style={{background:bg||C.tagbg,color:color||C.tagt,fontSize:10,padding:"2px 8px",borderRadius:3,fontWeight:600,letterSpacing:.3,textTransform:"uppercase"}}>{children}</span>
  );
  const ST=({children})=>(
    <div style={{fontSize:10,fontWeight:700,color:C.muted,letterSpacing:1,textTransform:"uppercase",marginBottom:12,paddingBottom:6,borderBottom:`1px solid ${C.border}`}}>{children}</div>
  );
  const MetricCard=({label,val,cor,icon,sub})=>(
    <div style={{background:C.card,borderRadius:8,padding:"14px 16px",borderTop:`3px solid ${cor}`,boxShadow:"0 1px 3px #0000000a"}}>
      <div style={{fontSize:16}}>{icon}</div>
      <div style={{fontSize:17,fontWeight:700,color:cor,margin:"5px 0 2px",lineHeight:1}}>{val}</div>
      {sub&&<div style={{fontSize:11,color:C.muted,marginBottom:2}}>{sub}</div>}
      <div style={{fontSize:10,color:C.muted,fontWeight:600,letterSpacing:.3,textTransform:"uppercase"}}>{label}</div>
    </div>
  );

  return (
    <div style={{fontFamily:F,background:C.bg,minHeight:"100vh",color:C.text,paddingBottom:60}}>
      {/* HEADER */}
      <div style={{background:C.forest}}>
        <div style={{display:"flex",gap:14,alignItems:"center",flexWrap:"wrap",padding:"16px 24px 12px"}}>
          <div style={{background:"rgba(255,255,255,.12)",borderRadius:8,width:42,height:42,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>🌿</div>
          <div style={{flex:1}}>
            <div style={{fontSize:14,fontWeight:700,color:"#fff"}}>PELD — Sítio RPPN Pró-Mata</div>
            <div style={{fontSize:11,color:"#a8c880"}}>Gestão de Despesas · CNPq + FAPERGS · Eduardo Eizirik · PUCRS</div>
          </div>
          <div style={{display:"flex",gap:20,flexWrap:"wrap",alignItems:"center"}}>
            {[["CNPq",totCNPq,C.light],["FAPERGS",totFAP,"#d4a870"],["Total Exec.",total,"#fff"]].map(([l,v,cor])=>(
              <div key={l} style={{textAlign:"right"}}>
                <div style={{fontSize:9,color:cor=="#fff"?"#a8c880":cor,fontWeight:700,letterSpacing:.5,textTransform:"uppercase"}}>{l}</div>
                <div style={{fontSize:cor==="#fff"?18:15,fontWeight:700,color:cor}}>{fmt(v)}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{display:"flex",flexWrap:"wrap",borderTop:"1px solid rgba(255,255,255,.1)",padding:"0 24px"}}>
          {TABS.map((t,i)=>(
            <button key={i} onClick={()=>setTab(i)} style={{background:tab===i?C.gold:"transparent",color:tab===i?C.text:"#a8c880",border:"none",padding:"9px 13px",fontSize:11,fontWeight:tab===i?700:400,cursor:"pointer",fontFamily:F,whiteSpace:"nowrap"}}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{padding:"20px 24px",maxWidth:1200,margin:"0 auto"}}>

        {/* ══ 0 VISÃO GERAL ══ */}
        {tab===0&&<div>
          {/* alertas */}
          {(pendCC.length>0||emCotacao.length>0)&&<div style={{marginBottom:14}}>
            {pendCC.length>0&&<div style={{background:`${C.warn}14`,border:`1px solid ${C.warn}`,borderRadius:7,padding:"9px 14px",marginBottom:6,display:"flex",gap:10,alignItems:"center"}}>
              <span>⚠️</span><span style={{fontSize:12}}><strong>{pendCC.length} despesas ({fmt(vCCn)})</strong> pendentes de lançamento no Carlos Chagas.</span>
            </div>}
            {emCotacao.length>0&&<div style={{background:`${C.gold}14`,border:`1px solid ${C.gold}`,borderRadius:7,padding:"9px 14px",display:"flex",gap:10,alignItems:"center"}}>
              <span>🔄</span><span style={{fontSize:12}}><strong>{emCotacao.length} despesas ({fmt(vCotacao)})</strong> com status "Em cotação" — aguardando conclusão.</span>
            </div>}
          </div>}

          {/* cards métricas */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12,marginBottom:16}}>
            <MetricCard label="Total executado" val={fmt(total)}           cor={C.forest} icon="💰" sub={`${DESPESAS.length} lançamentos`}/>
            <MetricCard label="CNPq"             val={fmt(totCNPq)}        cor={C.green}  icon="📋" sub={`${DESPESAS.filter(d=>d.fn==="CNPq").length} itens`}/>
            <MetricCard label="FAPERGS"          val={fmt(totFAP)}         cor={C.earth}  icon="📋" sub={`${DESPESAS.filter(d=>d.fn==="FAPERGS").length} itens`}/>
            <MetricCard label="Carlos Chagas ✓"  val={fmt(vCC)}            cor={C.forest} icon="✅" sub={`${ccSim.length} itens`}/>
            <MetricCard label="CC Pendente"      val={fmt(vCCn)}           cor={C.danger} icon="⏳" sub={`${ccNao.length} itens`}/>
            <MetricCard label="Em cotação"       val={emCotacao.length}    cor={C.gold}   icon="🔄" sub={fmt(vCotacao)}/>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
            {/* por grupo */}
            <div style={{background:C.card,borderRadius:8,padding:"16px 20px",boxShadow:"0 1px 3px #0000000a"}}>
              <ST>Execução por Grupo</ST>
              {porGrupo.map(([g,v],i)=>(
                <div key={i} style={{marginBottom:14}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:5}}>
                    <span style={{fontWeight:600,color:cg(g)}}>{g}</span>
                    <div style={{display:"flex",gap:10}}><span style={{color:cg(g),fontWeight:700}}>{fmt(v)}</span><span style={{color:C.muted}}>{pct(v,total)}%</span></div>
                  </div>
                  <Bar v={v} max={total} cor={cg(g)} h={9}/>
                </div>
              ))}
            </div>

            {/* gráfico mensal */}
            <div style={{background:C.card,borderRadius:8,padding:"16px 20px",boxShadow:"0 1px 3px #0000000a"}}>
              <ST>Evolução Mensal</ST>
              <div style={{display:"flex",alignItems:"flex-end",gap:6,height:130,marginBottom:8}}>
                {porMes.map((m,i)=>{
                  const h=Math.max(6,(m.v/maxBar)*120);
                  const mesD=DESPESAS.filter(d=>d.mes===m.mes);
                  const cFn=mesD.some(d=>d.fn==="FAPERGS")?C.earth:C.forest;
                  return(<div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                    <div style={{fontSize:8,color:C.muted,fontWeight:600,textAlign:"center"}}>{fmt(m.v).replace("R$\u00a0","")}</div>
                    <div style={{width:"100%",height:h,background:cFn,borderRadius:"3px 3px 0 0",opacity:.85}}/>
                    <div style={{fontSize:9,color:C.muted}}>{m.l}</div>
                  </div>);
                })}
              </div>
              <ST>Por Rubrica (Top)</ST>
              {porRubrica.slice(0,5).map(([rb,v],i)=>(
                <div key={i} style={{marginBottom:10}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:3}}>
                    <span style={{color:C.sub}}>{rb}</span>
                    <span style={{fontWeight:600,color:C.forest}}>{fmt(v)}</span>
                  </div>
                  <Bar v={v} max={maxRub} cor={C.forest} h={6}/>
                </div>
              ))}
            </div>
          </div>

          {/* ranking membros */}
          <div style={{background:C.card,borderRadius:8,padding:"16px 20px",boxShadow:"0 1px 3px #0000000a"}}>
            <ST>Ranking por Membro</ST>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:10}}>
              {porMembro.map(([mb,v],i)=>{
                const gr=DESPESAS.find(d=>d.mb===mb)?.gr||"";
                return(<div key={i} style={{display:"flex",gap:9,alignItems:"center"}}>
                  <div style={{width:22,height:22,borderRadius:"50%",background:cg(gr),display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:"#fff",flexShrink:0}}>{i+1}</div>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}>
                      <span style={{fontWeight:600}}>{mb.split(" ").slice(0,2).join(" ")}</span>
                      <div style={{display:"flex",gap:8}}><span style={{color:cg(gr),fontWeight:700,fontSize:11}}>{fmt(v)}</span><span style={{color:C.muted,fontSize:10}}>{pct(v,total)}%</span></div>
                    </div>
                    <Bar v={v} max={total} cor={cg(gr)} h={5}/>
                  </div>
                </div>);
              })}
            </div>
          </div>
        </div>}

        {/* ══ 1 POR GRUPO ══ */}
        {tab===1&&<div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>
            {grupos.map(g=>(
              <button key={g} onClick={()=>setGrFiltro(g)} style={{background:grFiltro===g?(g==="Todos"?C.forest:cg(g)):C.card,color:grFiltro===g?"#fff":C.sub,border:`1px solid ${grFiltro===g?(g==="Todos"?C.forest:cg(g)):C.border}`,borderRadius:6,padding:"6px 14px",fontSize:12,cursor:"pointer",fontWeight:grFiltro===g?700:400,fontFamily:F}}>{g}</button>
            ))}
          </div>
          {(()=>{
            const gd=grFiltro==="Todos"?DESPESAS:DESPESAS.filter(d=>d.gr===grFiltro);
            const gt=gd.reduce((s,d)=>s+d.vl,0);
            const rb={};gd.forEach(d=>{rb[d.rb]=(rb[d.rb]||0)+d.vl;});
            const rbL=Object.entries(rb).sort((a,b)=>b[1]-a[1]);
            const maxR=Math.max(...rbL.map(r=>r[1]),1);
            const pm={};gd.forEach(d=>{pm[d.mb]=(pm[d.mb]||0)+d.vl;});
            const pmL=Object.entries(pm).sort((a,b)=>b[1]-a[1]);
            const cor=grFiltro==="Todos"?C.forest:cg(grFiltro);
            return(<div>
              <div style={{background:cor,borderRadius:8,padding:"14px 20px",marginBottom:14,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
                <div><div style={{fontSize:10,color:"rgba(255,255,255,.7)",fontWeight:700,textTransform:"uppercase"}}>Grupo</div>
                  <div style={{fontSize:20,fontWeight:700,color:"#fff"}}>{grFiltro}</div></div>
                <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>
                  {[["Total",fmt(gt)],["% do projeto",`${pct(gt,total)}%`],["Lançamentos",gd.length],["Membros",pmL.length]].map(([l,v])=>(
                    <div key={l} style={{textAlign:"right"}}><div style={{fontSize:9,color:"rgba(255,255,255,.7)",textTransform:"uppercase"}}>{l}</div><div style={{fontSize:15,fontWeight:700,color:"#fff"}}>{v}</div></div>
                  ))}
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
                <div style={{background:C.card,borderRadius:8,padding:"16px 18px",boxShadow:"0 1px 3px #0000000a"}}>
                  <ST>Por Rubrica</ST>
                  {rbL.map(([rb,v],i)=>(
                    <div key={i} style={{marginBottom:12}}>
                      <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                        <span style={{fontWeight:600,color:C.sub}}>{rb}</span>
                        <div style={{display:"flex",gap:8}}><span style={{color:cor,fontWeight:700}}>{fmt(v)}</span><span style={{color:C.muted,fontSize:11}}>{pct(v,gt)}%</span></div>
                      </div>
                      <Bar v={v} max={maxR} cor={cor} h={8}/>
                    </div>
                  ))}
                </div>
                <div style={{background:C.card,borderRadius:8,padding:"16px 18px",boxShadow:"0 1px 3px #0000000a"}}>
                  <ST>Por Membro</ST>
                  {pmL.map(([mb,v],i)=>(
                    <div key={i} style={{display:"flex",gap:9,alignItems:"center",marginBottom:11}}>
                      <div style={{width:22,height:22,borderRadius:"50%",background:cor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:"#fff",flexShrink:0}}>{i+1}</div>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}>
                          <span style={{fontWeight:600}}>{mb.split(" ").slice(0,2).join(" ")}</span>
                          <div style={{display:"flex",gap:7}}><span style={{color:cor,fontWeight:700}}>{fmt(v)}</span><span style={{color:C.muted,fontSize:11}}>{pct(v,gt)}%</span></div>
                        </div>
                        <Bar v={v} max={gt} cor={cor} h={5}/>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>);
          })()}
        </div>}

        {/* ══ 2 LANÇAMENTOS ══ */}
        {tab===2&&<div>
          {/* filtros */}
          <div style={{background:C.card,borderRadius:8,padding:"14px 18px",marginBottom:14,boxShadow:"0 1px 3px #0000000a",display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}}>
            <input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="🔍 Buscar membro, descrição..." style={{border:`1px solid ${C.border}`,borderRadius:6,padding:"6px 12px",fontSize:12,fontFamily:F,flex:1,minWidth:200,background:C.bg,color:C.text}}/>
            <select value={grFiltro} onChange={e=>setGrFiltro(e.target.value)} style={{border:`1px solid ${C.border}`,borderRadius:6,padding:"6px 10px",fontSize:12,fontFamily:F,background:C.bg,color:C.text}}>
              {grupos.map(g=><option key={g}>{g}</option>)}
            </select>
            <select value={mesFiltro} onChange={e=>setMesFiltro(e.target.value)} style={{border:`1px solid ${C.border}`,borderRadius:6,padding:"6px 10px",fontSize:12,fontFamily:F,background:C.bg,color:C.text}}>
              {meses.map(m=><option key={m}>{m}</option>)}
            </select>
            <div style={{fontSize:12,color:C.muted,whiteSpace:"nowrap"}}>{despFiltradas.length} itens · <strong style={{color:C.forest}}>{fmt(despFiltradas.reduce((s,d)=>s+d.vl,0))}</strong></div>
          </div>

          <div style={{overflowX:"auto",background:C.card,borderRadius:8,boxShadow:"0 1px 3px #0000000a"}}>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead>
                <tr style={{background:C.faint}}>
                  {["Data","Membro","Grupo","Rubrica","Descrição","Fonte","CC","Extrato","Status","Valor"].map(h=>(
                    <th key={h} style={{padding:"8px 10px",fontSize:10,fontWeight:700,color:C.muted,letterSpacing:.8,textTransform:"uppercase",borderBottom:`2px solid ${C.border}`,textAlign:"left",whiteSpace:"nowrap"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {despFiltradas.map((d,i)=>(
                  <tr key={i} style={{background:i%2?C.bg:C.card}}>
                    <td style={{padding:"6px 10px",fontSize:11,color:C.muted,whiteSpace:"nowrap",borderBottom:`1px solid ${C.faint}`}}>{d.data}</td>
                    <td style={{padding:"6px 10px",fontSize:12,fontWeight:600,color:C.text,borderBottom:`1px solid ${C.faint}`,whiteSpace:"nowrap"}}>{d.mb.split(" ").slice(0,2).join(" ")}</td>
                    <td style={{padding:"6px 10px",borderBottom:`1px solid ${C.faint}`}}><Chip bg={cg(d.gr)+"18"} color={cg(d.gr)}>{d.gr}</Chip></td>
                    <td style={{padding:"6px 10px",fontSize:11,color:C.muted,borderBottom:`1px solid ${C.faint}`}}>{d.rb}</td>
                    <td style={{padding:"6px 10px",fontSize:11,color:C.sub,borderBottom:`1px solid ${C.faint}`,maxWidth:200}}>{d.desc}</td>
                    <td style={{padding:"6px 10px",borderBottom:`1px solid ${C.faint}`}}><Chip bg={d.fn==="CNPq"?C.tagbg:"#ede5d5"} color={d.fn==="CNPq"?C.tagt:C.earth}>{d.fn}</Chip></td>
                    <td style={{padding:"6px 10px",textAlign:"center",fontSize:13,borderBottom:`1px solid ${C.faint}`}}>{d.cc?"✅":"⏳"}</td>
                    <td style={{padding:"6px 10px",textAlign:"center",fontSize:13,borderBottom:`1px solid ${C.faint}`}}>{d.ext?"✅":"⏳"}</td>
                    <td style={{padding:"6px 10px",borderBottom:`1px solid ${C.faint}`}}>
                      <Chip bg={d.status==="Pago/Concluído"?C.forest+"18":C.gold+"18"} color={d.status==="Pago/Concluído"?C.forest:C.gold}>{d.status}</Chip>
                    </td>
                    <td style={{padding:"6px 10px",fontSize:12,fontWeight:700,color:d.fn==="FAPERGS"?C.earth:C.forest,whiteSpace:"nowrap",borderBottom:`1px solid ${C.faint}`,textAlign:"right"}}>{fmt(d.vl)}</td>
                  </tr>
                ))}
                <tr style={{background:C.faint}}>
                  <td colSpan={9} style={{padding:"8px 10px",fontWeight:700,fontSize:11,color:C.muted}}>TOTAL FILTRADO</td>
                  <td style={{padding:"8px 10px",fontWeight:700,fontSize:13,color:C.forest,textAlign:"right"}}>{fmt(despFiltradas.reduce((s,d)=>s+d.vl,0))}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>}

        {/* ══ 3 CONCILIAÇÃO ══ */}
        {tab===3&&<div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12,marginBottom:14}}>
            {[
              {l:"Lançado CC",   v:fmt(vCC),  n:ccSim.length,  cor:C.forest},
              {l:"Pendente CC",  v:fmt(vCCn), n:ccNao.length,  cor:C.danger},
              {l:"No extrato",   v:fmt(vExt), n:extSim.length, cor:C.green},
              {l:"Fora extrato", v:fmt(vExtn),n:extNao.length, cor:C.warn},
              {l:"100% ok",      v:fmt(DESPESAS.filter(d=>d.cc&&d.ext).reduce((s,d)=>s+d.vl,0)), n:DESPESAS.filter(d=>d.cc&&d.ext).length, cor:C.gold},
            ].map((c,i)=>(
              <div key={i} style={{background:C.card,borderRadius:8,padding:"13px 15px",borderTop:`3px solid ${c.cor}`,boxShadow:"0 1px 3px #0000000a"}}>
                <div style={{fontSize:16,fontWeight:700,color:c.cor}}>{c.v}</div>
                <div style={{fontSize:10,color:C.muted,margin:"3px 0 1px",textTransform:"uppercase",letterSpacing:.3,fontWeight:600}}>{c.l}</div>
                <div style={{fontSize:11,color:C.muted}}>{c.n} item{c.n!==1?"s":""}</div>
              </div>
            ))}
          </div>

          <div style={{background:C.card,borderRadius:8,padding:"16px 20px",marginBottom:14,boxShadow:"0 1px 3px #0000000a"}}>
            <ST>Carlos Chagas vs. Extrato — Total {fmt(total)}</ST>
            {[["Carlos Chagas",vCC,vCCn],["Extrato Bancário",vExt,vExtn]].map(([l,sim,nao])=>(
              <div key={l} style={{marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:5}}>
                  <span style={{fontWeight:600}}>{l}</span>
                  <div style={{display:"flex",gap:12}}>
                    <span style={{color:C.forest,fontWeight:600}}>✓ {fmt(sim)}</span>
                    <span style={{color:C.danger,fontWeight:600}}>✗ {fmt(nao)}</span>
                  </div>
                </div>
                <div style={{display:"flex",height:10,borderRadius:99,overflow:"hidden",gap:2}}>
                  <div style={{width:`${(sim/total)*100}%`,background:C.forest}}/>
                  <div style={{width:`${(nao/total)*100}%`,background:C.danger}}/>
                </div>
              </div>
            ))}
          </div>

          {pendCC.length>0&&<div style={{background:C.card,borderRadius:8,padding:"16px 20px",boxShadow:"0 1px 3px #0000000a"}}>
            <ST>⚠️ Pendentes Carlos Chagas — {pendCC.length} itens · {fmt(vCCn)}</ST>
            <div style={{overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse"}}>
                <thead><tr style={{background:C.faint}}>
                  {["Data","Membro","Grupo","Rubrica","Descrição","Valor"].map(h=>(
                    <th key={h} style={{padding:"7px 9px",fontSize:10,fontWeight:700,color:C.muted,letterSpacing:.8,textTransform:"uppercase",borderBottom:`2px solid ${C.border}`,textAlign:"left"}}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {pendCC.map((d,i)=>(
                    <tr key={i} style={{background:i%2?C.bg:C.card}}>
                      <td style={{padding:"6px 9px",fontSize:11,color:C.muted,borderBottom:`1px solid ${C.faint}`,whiteSpace:"nowrap"}}>{d.data}</td>
                      <td style={{padding:"6px 9px",fontSize:12,fontWeight:600,color:C.text,borderBottom:`1px solid ${C.faint}`}}>{d.mb.split(" ").slice(0,2).join(" ")}</td>
                      <td style={{padding:"6px 9px",borderBottom:`1px solid ${C.faint}`}}><Chip bg={cg(d.gr)+"18"} color={cg(d.gr)}>{d.gr}</Chip></td>
                      <td style={{padding:"6px 9px",fontSize:11,color:C.muted,borderBottom:`1px solid ${C.faint}`}}>{d.rb}</td>
                      <td style={{padding:"6px 9px",fontSize:11,color:C.sub,borderBottom:`1px solid ${C.faint}`,maxWidth:200}}>{d.desc}</td>
                      <td style={{padding:"6px 9px",fontSize:12,fontWeight:700,color:C.danger,textAlign:"right",borderBottom:`1px solid ${C.faint}`,whiteSpace:"nowrap"}}>{fmt(d.vl)}</td>
                    </tr>
                  ))}
                  <tr style={{background:C.faint}}>
                    <td colSpan={5} style={{padding:"7px 9px",fontWeight:700,fontSize:11,color:C.muted}}>TOTAL PENDENTE</td>
                    <td style={{padding:"7px 9px",fontWeight:700,fontSize:13,color:C.danger,textAlign:"right"}}>{fmt(vCCn)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>}
        </div>}

        {/* ══ 4 POR MÊS ══ */}
        {tab===4&&<div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>
            {meses.map(m=>(
              <button key={m} onClick={()=>setMesFiltro(m)} style={{background:mesFiltro===m?C.forest:C.card,color:mesFiltro===m?"#fff":C.sub,border:`1px solid ${mesFiltro===m?C.forest:C.border}`,borderRadius:6,padding:"6px 14px",fontSize:12,cursor:"pointer",fontWeight:mesFiltro===m?700:400,fontFamily:F,textTransform:"capitalize"}}>{m}</button>
            ))}
          </div>
          {(()=>{
            const md=mesFiltro==="Todos"?DESPESAS:DESPESAS.filter(d=>d.mes===mesFiltro);
            const mt=md.reduce((s,d)=>s+d.vl,0);
            const gr={};md.forEach(d=>{gr[d.gr]=(gr[d.gr]||0)+d.vl;});
            const grL=Object.entries(gr).sort((a,b)=>b[1]-a[1]);
            return(<div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:12,marginBottom:14}}>
                <MetricCard label={mesFiltro==="Todos"?"Total geral":"Total do mês"} val={fmt(mt)} cor={C.forest} icon="💰" sub={`${md.length} lançamentos`}/>
                {grL.map(([g,v])=><MetricCard key={g} label={g} val={fmt(v)} cor={cg(g)} icon="📊" sub={`${pct(v,mt)}%`}/>)}
              </div>
              <div style={{background:C.card,borderRadius:8,padding:"16px 20px",boxShadow:"0 1px 3px #0000000a"}}>
                <ST>{mesFiltro==="Todos"?"Todos os lançamentos":`Lançamentos — ${mesFiltro}`}</ST>
                <div style={{overflowX:"auto"}}>
                  <table style={{width:"100%",borderCollapse:"collapse"}}>
                    <thead><tr style={{background:C.faint}}>
                      {["Data","Membro","Grupo","Subgrupo","Rubrica","Descrição","Fonte","CC","Valor"].map(h=>(
                        <th key={h} style={{padding:"7px 9px",fontSize:10,fontWeight:700,color:C.muted,letterSpacing:.8,textTransform:"uppercase",borderBottom:`2px solid ${C.border}`,textAlign:"left",whiteSpace:"nowrap"}}>{h}</th>
                      ))}
                    </tr></thead>
                    <tbody>
                      {md.map((d,i)=>(
                        <tr key={i} style={{background:i%2?C.bg:C.card}}>
                          <td style={{padding:"6px 9px",fontSize:11,color:C.muted,borderBottom:`1px solid ${C.faint}`,whiteSpace:"nowrap"}}>{d.data}</td>
                          <td style={{padding:"6px 9px",fontSize:12,fontWeight:600,color:C.text,borderBottom:`1px solid ${C.faint}`,whiteSpace:"nowrap"}}>{d.mb.split(" ").slice(0,2).join(" ")}</td>
                          <td style={{padding:"6px 9px",borderBottom:`1px solid ${C.faint}`}}><Chip bg={cg(d.gr)+"18"} color={cg(d.gr)}>{d.gr}</Chip></td>
                          <td style={{padding:"6px 9px",fontSize:11,color:C.muted,borderBottom:`1px solid ${C.faint}`}}>{d.sb}</td>
                          <td style={{padding:"6px 9px",fontSize:11,color:C.muted,borderBottom:`1px solid ${C.faint}`}}>{d.rb}</td>
                          <td style={{padding:"6px 9px",fontSize:11,color:C.sub,borderBottom:`1px solid ${C.faint}`,maxWidth:180}}>{d.desc}</td>
                          <td style={{padding:"6px 9px",borderBottom:`1px solid ${C.faint}`}}><Chip bg={d.fn==="CNPq"?C.tagbg:"#ede5d5"} color={d.fn==="CNPq"?C.tagt:C.earth}>{d.fn}</Chip></td>
                          <td style={{padding:"6px 9px",textAlign:"center",fontSize:13,borderBottom:`1px solid ${C.faint}`}}>{d.cc?"✅":"⏳"}</td>
                          <td style={{padding:"6px 9px",fontSize:12,fontWeight:700,color:d.fn==="FAPERGS"?C.earth:C.forest,textAlign:"right",borderBottom:`1px solid ${C.faint}`,whiteSpace:"nowrap"}}>{fmt(d.vl)}</td>
                        </tr>
                      ))}
                      <tr style={{background:C.faint}}>
                        <td colSpan={8} style={{padding:"7px 9px",fontWeight:700,fontSize:11,color:C.muted}}>TOTAL</td>
                        <td style={{padding:"7px 9px",fontWeight:700,fontSize:13,color:C.forest,textAlign:"right"}}>{fmt(mt)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>);
          })()}
        </div>}

      </div>
    </div>
  );
}