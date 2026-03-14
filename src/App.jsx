import { useState, useMemo, useCallback, useEffect } from "react";

const AppStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    /* ── LIGHT THEME (default) ── */
    :root, [data-theme="light"] {
      --sidebar-w: 192px; --topbar-h: 56px;
      --font: 'Inter', sans-serif; --mono: 'JetBrains Mono', monospace;
      --radius: 8px; --radius-lg: 12px;
      --bg:#f0f2f5; --bg-card:#ffffff; --bg-input:#ffffff; --bg-hover:#f8fafc; --bg-thead:#f1f5f9;
      --border:#e2e8f0; --border2:#cbd5e1; --text:#1e293b; --text2:#475569; --text3:#94a3b8;
      --sidebar-bg:#1e293b; --sidebar-text:#94a3b8;
      --sidebar-active-bg:#3b82f6; --sidebar-active-text:#ffffff;
      --accent:#3b82f6; --accent2:#2563eb; --topbar-bg:#ffffff;
      --green:#16a34a; --green-bg:#dcfce7; --green-text:#15803d;
      --yellow:#d97706; --yellow-bg:#fef9c3; --yellow-text:#92400e;
      --red:#dc2626; --red-bg:#fee2e2; --red-text:#991b1b;
      --blue:#2563eb; --blue-bg:#dbeafe; --blue-text:#1d4ed8;
      --purple:#7c3aed; --purple-bg:#ede9fe; --purple-text:#5b21b6;
      --orange:#ea580c; --orange-bg:#ffedd5;
    }

    /* ── DARK THEME ── */
    [data-theme="dark"] {
      --bg:#0f1623; --bg-card:#162032; --bg-input:#1a2840; --bg-hover:#1e2f48; --bg-thead:#1a2840;
      --border:#243450; --border2:#2d4060; --text:#e2e8f0; --text2:#94a3b8; --text3:#64748b;
      --sidebar-bg:#0c1420; --sidebar-text:#94a3b8;
      --sidebar-active-bg:#1e3a5f; --sidebar-active-text:#60a5fa;
      --accent:#3b82f6; --accent2:#2563eb; --topbar-bg:#0c1420;
      --green:#22c55e; --green-bg:rgba(34,197,94,0.15); --green-text:#4ade80;
      --yellow:#eab308; --yellow-bg:rgba(234,179,8,0.15); --yellow-text:#facc15;
      --red:#ef4444; --red-bg:rgba(239,68,68,0.15); --red-text:#f87171;
      --blue:#3b82f6; --blue-bg:rgba(59,130,246,0.15); --blue-text:#60a5fa;
      --purple:#a855f7; --purple-bg:rgba(168,85,247,0.15); --purple-text:#c084fc;
      --orange:#f97316; --orange-bg:rgba(249,115,22,0.15);
    }
    html,body{height:100%;background:var(--bg);color:var(--text);font-family:var(--font);font-size:14px;line-height:1.5;}
    #root{height:100%;}
    ::-webkit-scrollbar{width:5px;height:5px;}
    ::-webkit-scrollbar-thumb{background:var(--border2);border-radius:3px;}
    
    .app{
  display:flex;
  height:100vh;
  width:100%;
  overflow:hidden;
}

.sidebar{
  width:var(--sidebar-w);
  background:var(--sidebar-bg);
  display:flex;
  flex-direction:column;
  flex-shrink:0;
  overflow-y:auto;
}

.main{
  flex:1;
  min-width:0;
  display:flex;
  flex-direction:column;
  overflow:hidden;
}

.topbar{
  height:var(--topbar-h);
  width:100%;
  background:var(--topbar-bg);
  border-bottom:1px solid var(--border);
  display:flex;
  align-items:center;
  padding:0 22px;
  gap:12px;
  flex-shrink:0;
  box-shadow:0 1px 3px rgba(0,0,0,0.06);
}

.page{
  flex:1;
  min-width:0;
  width:100%;
  overflow-y:auto;
  overflow-x:hidden;
  padding:22px;
}

.page > *{
  width:100%;
}

.card{
  width:100%;
  background:var(--bg-card);
  border:1px solid var(--border);
  border-radius:var(--radius-lg);
  padding:20px;
}

.stat-row{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:14px;
  margin-bottom:20px;
  width:100%;
}

.tbl-wrap{
  width:100%;
  background:var(--bg-card);
  border:1px solid var(--border);
  border-radius:var(--radius-lg);
  overflow:hidden;
}

.dem-wrap{
  width:100%;
  border:1px solid var(--border);
  border-radius:var(--radius-lg);
  overflow-x:auto;
  margin-bottom:13px;
}

.row2{
  display:flex;
  gap:14px;
  flex-wrap:wrap;
  width:100%;
}

.col{
  flex:1 1 0;
  min-width:0;
}
   
    .sidebar-brand{padding:16px 14px 12px;border-bottom:1px solid rgba(255,255,255,0.07);display:flex;align-items:center;gap:10px;}
    .brand-icon{width:28px;height:28px;background:#f97316;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;}
    .brand-name{color:#fff;font-weight:700;font-size:14px;}
    .brand-sub{color:rgba(255,255,255,0.35);font-size:10px;}
    .sidebar-nav{padding:8px 8px;flex:1;}
    .si{display:flex;align-items:center;gap:9px;padding:8px 11px;border-radius:6px;cursor:pointer;color:var(--sidebar-text);font-size:13px;font-weight:500;transition:all 0.12s;border:none;background:none;width:100%;text-align:left;margin-bottom:1px;}
    .si:hover{background:rgba(255,255,255,0.07);color:#fff;}
    .si.active{background:var(--sidebar-active-bg);color:var(--sidebar-active-text);font-weight:600;}
    .si .ico{width:15px;text-align:center;font-size:13px;flex-shrink:0;}
    .si .sbadge{margin-left:auto;background:#ef4444;color:#fff;font-size:10px;font-weight:700;padding:1px 5px;border-radius:8px;}
    .sidebar-foot{padding:8px;border-top:1px solid rgba(255,255,255,0.07);}
   
   
    .topbar-title{font-size:16px;font-weight:600;flex:1;}
    .topbar-right{display:flex;align-items:center;gap:10px;}
    .t-avatar{width:32px;height:32px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff;}
    .t-name{font-size:13px;font-weight:600;text-align:right;}
    .t-role{font-size:11px;color:var(--text2);text-align:right;}
    .theme-btn{background:var(--bg-hover);border:1px solid var(--border2);border-radius:6px;padding:5px 9px;cursor:pointer;font-size:13px;color:var(--text2);font-family:var(--font);}
    
   
   
    .stat-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:18px 20px;display:flex;align-items:center;gap:14px;}
    .s-icon{font-size:26px;flex-shrink:0;}
    .s-num{font-size:26px;font-weight:700;line-height:1;letter-spacing:-0.5px;}
    .s-lbl{font-size:12px;color:var(--text2);margin-top:2px;}
   
    .tbl-wrap table{width:100%;border-collapse:collapse;font-size:13px;}
    .tbl-wrap thead tr{background:var(--bg-thead);}
    .tbl-wrap th{padding:10px 15px;text-align:left;font-weight:600;color:var(--text2);font-size:12px;border-bottom:1px solid var(--border);white-space:nowrap;}
    .tbl-wrap td{padding:10px 15px;border-top:1px solid var(--border);color:var(--text);}
    .tbl-wrap tbody tr:hover{background:var(--bg-hover);}
    .tbl-head{padding:14px 18px;font-weight:700;font-size:14px;border-bottom:1px solid var(--border);}
    .badge{display:inline-block;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:600;}
    .bg{background:var(--green-bg);color:var(--green-text);}
    .by{background:var(--yellow-bg);color:var(--yellow-text);}
    .br{background:var(--red-bg);color:var(--red-text);}
    .bb{background:var(--blue-bg);color:var(--blue-text);}
    .bp{background:var(--purple-bg);color:var(--purple-text);}
    .bgr{background:var(--bg-thead);color:var(--text2);}
    .pill{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:var(--blue-bg);color:var(--blue-text);font-size:11px;font-weight:700;}
    .btn{display:inline-flex;align-items:center;gap:5px;padding:6px 13px;border-radius:6px;font-size:13px;font-weight:500;cursor:pointer;border:1px solid transparent;transition:all 0.12s;font-family:var(--font);white-space:nowrap;}
    .btn-p{background:var(--accent);color:#fff;border-color:var(--accent);}
    .btn-p:hover{background:var(--accent2);}
    .btn-s{background:var(--bg-card);color:var(--text);border-color:var(--border2);}
    .btn-s:hover{background:var(--bg-hover);}
    .btn-ok{background:var(--green-bg);color:var(--green-text);}
    .btn-ok:hover{opacity:.85;}
    .btn-del{background:var(--red-bg);color:var(--red-text);}
    .btn-del:hover{opacity:.85;}
    .btn-ol{background:transparent;color:var(--blue-text);border-color:var(--blue-text);}
    .btn-sm{padding:4px 9px;font-size:12px;}
    .btn:disabled{opacity:.5;cursor:not-allowed;}
    .fg{margin-bottom:13px;}
    .flbl{font-size:12px;font-weight:500;color:var(--text2);margin-bottom:4px;display:block;}
    .fc{width:100%;background:var(--bg-input);border:1px solid var(--border2);border-radius:6px;padding:7px 11px;color:var(--text);font-size:13px;font-family:var(--font);outline:none;transition:border-color .15s;}
    .fc:focus{border-color:var(--accent);}
    .fc option{background:var(--bg-input);}
    .ferr{font-size:11px;color:var(--red-text);margin-top:3px;}
    .f2{display:grid;grid-template-columns:1fr 1fr;gap:13px;}
    .srch{position:relative;display:inline-block;}
    .srch input{padding-left:32px !important;}
    .srch .sico{position:absolute;left:9px;top:50%;transform:translateY(-50%);color:var(--text3);font-size:13px;pointer-events:none;}
    .ftabs{display:flex;gap:5px;margin-bottom:14px;flex-wrap:wrap;align-items:center;}
    .ftab{padding:5px 14px;border-radius:20px;font-size:13px;font-weight:500;cursor:pointer;border:1px solid var(--border2);background:var(--bg-card);color:var(--text2);transition:all .12s;font-family:var(--font);}
    .ftab:hover{border-color:var(--accent);color:var(--accent);}
    .ftab.on{background:var(--accent);color:#fff;border-color:var(--accent);}
    .modal-ov{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:1000;padding:20px;backdrop-filter:blur(2px);animation:fi .15s ease;}
    .modal{background:var(--bg-card);border:1px solid var(--border2);border-radius:var(--radius-lg);width:100%;max-width:520px;max-height:90vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.25);animation:su .18s ease;}
    .modal-lg{max-width:800px;}
    .modal-hd{padding:15px 18px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-shrink:0;}
    .modal-ttl{font-size:15px;font-weight:700;}
    .modal-bd{padding:18px;overflow-y:auto;flex:1;}
    .modal-ft{padding:13px 18px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;gap:8px;}
    .modal-x{background:none;border:none;color:var(--text3);cursor:pointer;font-size:20px;line-height:1;padding:2px;}
    .modal-x:hover{color:var(--text);}
    .toasts{position:fixed;bottom:18px;right:18px;display:flex;flex-direction:column;gap:7px;z-index:2000;}
    .toast{background:var(--bg-card);border:1px solid var(--border2);border-radius:8px;padding:10px 14px;display:flex;align-items:center;gap:9px;min-width:250px;max-width:340px;font-size:13px;font-weight:500;box-shadow:0 4px 20px rgba(0,0,0,.15);animation:si .2s ease;}
    .t-ok{border-left:3px solid var(--green);}
    .t-er{border-left:3px solid var(--red);}
    .t-wa{border-left:3px solid var(--yellow);}
    .t-in{border-left:3px solid var(--accent);}
    .sh{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;flex-wrap:wrap;gap:10px;}
    .empty{text-align:center;padding:44px 20px;color:var(--text3);}
    .empty-ico{font-size:34px;margin-bottom:9px;opacity:.35;}
   
    .dem-tbl{width:100%;min-width:940px;border-collapse:collapse;font-size:13px;}
    .dem-tbl thead tr{background:var(--bg-thead);}
    .dem-tbl th{padding:9px 9px;font-size:11px;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:.4px;border-bottom:2px solid var(--border2);text-align:left;white-space:nowrap;}
    .dem-tbl td{padding:6px 7px;border-top:1px solid var(--border);vertical-align:middle;}
    .ci{width:100%;background:var(--bg-input);border:1px solid var(--border);border-radius:5px;padding:5px 7px;color:var(--text);font-size:12px;font-family:var(--font);outline:none;}
    .ci:focus{border-color:var(--accent);}
    .ci[readonly]{background:var(--bg-hover);color:var(--text2);cursor:default;}
    .cs{width:100%;background:var(--bg-input);border:1px solid var(--border2);border-radius:5px;padding:5px 7px;color:var(--text);font-size:12px;font-family:var(--font);outline:none;cursor:pointer;}
    .cs:focus{border-color:var(--accent);}
    .login-pg{min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--bg);}
    .login-card{background:var(--bg-card);border:1px solid var(--border2);border-radius:var(--radius-lg);padding:34px;width:100%;max-width:370px;box-shadow:0 8px 30px rgba(0,0,0,.1);}
    .login-logo{text-align:center;margin-bottom:26px;}
    .login-ico{width:46px;height:46px;background:#f97316;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:22px;margin:0 auto 10px;}
    .login-ttl{font-size:19px;font-weight:700;}
    .login-sub{font-size:13px;color:var(--text2);margin-top:2px;}
   
   
    @keyframes fi{from{opacity:0}to{opacity:1}}
    @keyframes su{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    @keyframes si{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:translateX(0)}}
    @media(max-width:1100px){
  .stat-row{grid-template-columns:repeat(2,1fr);}
  .row2{flex-direction:column;}
  .col{min-width:100%;}
  .topbar{padding:0 14px;}
  .page{padding:14px;}
}

@media(max-width:820px){
  :root,[data-theme="light"],[data-theme="dark"]{
    --sidebar-w:74px;
  }

  .brand-name,
  .brand-sub,
  .si .txt,
  .t-name,
  .t-role{
    display:none;
  }

  .sidebar-brand{
    justify-content:center;
    padding:14px 8px;
  }

  .si{
    justify-content:center;
    padding:10px 8px;
    position:relative;
  }

  .si .ico{
    width:auto;
    font-size:15px;
  }

  .si .sbadge{
    position:absolute;
    top:4px;
    right:4px;
    margin-left:0;
  }

  .sidebar-foot .si{
    justify-content:center;
  }

  .topbar-title{
    font-size:14px;
  }

  .tbl-wrap,
  .dem-wrap{
    overflow-x:auto;
  }
}

@media(max-width:640px){
  .stat-row{grid-template-columns:1fr;}
  .f2{grid-template-columns:1fr;}
  .page{padding:10px;}
  .card,
  .stat-card,
  .login-card{padding:14px;}
  .topbar{
    height:auto;
    min-height:56px;
    padding:10px 12px;
  }
  .btn{
    font-size:12px;
    padding:6px 10px;
  }
  .tbl-wrap table,
  .dem-tbl{
    min-width:700px;
  }
}
html, body, #root{
  width:100%;
  height:100%;
  max-width:none !important;
}

.app,
.main,
.page{
  width:100%;
  max-width:none !important;
}

.page > *{
  width:100% !important;
  max-width:none !important;
}

.card,
.tbl-wrap,
.dem-wrap,
.stat-row,
.row2,
.col{
  width:100%;
  max-width:none !important;
}

.main{
  flex:1;
  min-width:0;
}

.page{
  flex:1;
  min-width:0;
  overflow-x:auto;
}


@media print{
  .sidebar,.topbar,.no-print{display:none !important;}
  .page{padding:0;}
}
    
  `}</style>
);

// ── DATA ──────────────────────────────────────
const CATS=[{id:"CAT1",label:"Catégorie 1"},{id:"CAT2",label:"Catégorie 2"},{id:"CAT3",label:"Catégorie 3"},{id:"CAT4",label:"Catégorie 4"}];
const CLASSES=["FOURNITURES DE BUREAU","PRODUITS D'ENTRETIEN","MATERIELS DIVERS","INFORMATIQUE"];
const INIT_USERS=[
  {id:"u1",nom:"Système",prenom:"Admin", email:"admin@societe.com",fonction:"Administrateur",ref:"EMP001",role:"admin",categories:["CAT1","CAT2","CAT3","CAT4"],actif:true,password:"admin123"},
  {id:"u2",nom:"Marie",  prenom:"Dupont",email:"marie@societe.com", fonction:"Secrétaire",   ref:"EMP002",role:"user", categories:["CAT1","CAT2"],             actif:true,password:"user123"},
  {id:"u3",nom:"Jean",   prenom:"Martin",email:"jean@societe.com",  fonction:"Comptable",    ref:"EMP003",role:"user", categories:["CAT3"],                    actif:true,password:"user123"},
  {id:"u4",nom:"Paul",   prenom:"Robert",email:"paul@societe.com",  fonction:"Magasinier",   ref:"EMP004",role:"admin",categories:["CAT1","CAT2","CAT3","CAT4"],actif:true,password:"admin123"},
  {id:"u5",nom:"MANANJARA",prenom:"SAMY",email:"samy@pic.mg",       fonction:"info",         ref:"EMP005",role:"user", categories:["CAT1","CAT2"],             actif:true,password:"user123"},
];
const INIT_ARTS=[
  {id:"a1", ref:"AGRAB01",designation:"Agrafeuse",           classe:"FOURNITURES DE BUREAU",categorie:"CAT2",unite:"Pièce", seuil:5, actif:true},
  {id:"a2", ref:"CAHI01", designation:"Cahier 100 pages",    classe:"FOURNITURES DE BUREAU",categorie:"CAT1",unite:"Pièce", seuil:20,actif:true},
  {id:"a3", ref:"CALC01", designation:"Machine à calculer",  classe:"FOURNITURES DE BUREAU",categorie:"CAT2",unite:"Pièce", seuil:3, actif:true},
  {id:"a4", ref:"CRAY01", designation:"Crayon HB",           classe:"FOURNITURES DE BUREAU",categorie:"CAT1",unite:"Boite",seuil:12,actif:true},
  {id:"a5", ref:"ENCR01", designation:"Encreur spécial",     classe:"MATERIELS DIVERS",     categorie:"CAT4",unite:"Pièce", seuil:2, actif:true},
  {id:"a6", ref:"HYG01",  designation:"Papier hygiénique",   classe:"PRODUITS D'ENTRETIEN", categorie:"CAT3",unite:"Paquet",seuil:20,actif:true},
  {id:"a7", ref:"POUB01", designation:"Poubelle de bureau",  classe:"MATERIELS DIVERS",     categorie:"CAT2",unite:"Pièce", seuil:3, actif:true},
  {id:"a8", ref:"POUS01", designation:"Poudre de savon",     classe:"PRODUITS D'ENTRETIEN", categorie:"CAT3",unite:"Sachet",seuil:8, actif:true},
  {id:"a9", ref:"SAV01",  designation:"Savon",               classe:"PRODUITS D'ENTRETIEN", categorie:"CAT3",unite:"Pièce", seuil:10,actif:true},
  {id:"a10",ref:"STYL01", designation:"Stylo bille bleu BIC",classe:"FOURNITURES DE BUREAU",categorie:"CAT1",unite:"Boite",seuil:10,actif:true},
  {id:"a11",ref:"STYL02", designation:"Stylo bille rouge BIC",classe:"FOURNITURES DE BUREAU",categorie:"CAT1",unite:"Boite",seuil:6,actif:true},
  {id:"a12",ref:"TAMB01", designation:"Tampon date",         classe:"MATERIELS DIVERS",     categorie:"CAT4",unite:"Pièce", seuil:2, actif:true},
  {id:"a13",ref:"CART01", designation:"Cartouche encre HP",  classe:"INFORMATIQUE",         categorie:"CAT2",unite:"Pièce", seuil:3, actif:true},
  {id:"a14",ref:"SOUR01", designation:"Souris optique USB",  classe:"INFORMATIQUE",         categorie:"CAT2",unite:"Pièce", seuil:2, actif:true},
];
const INIT_STOCK=[
  {articleId:"a1",dispo:0,mini:5},{articleId:"a2",dispo:0,mini:20},{articleId:"a3",dispo:0,mini:3},
  {articleId:"a4",dispo:0,mini:12},{articleId:"a5",dispo:0,mini:2},{articleId:"a6",dispo:0,mini:20},
  {articleId:"a7",dispo:0,mini:3},{articleId:"a8",dispo:0,mini:8},{articleId:"a9",dispo:0,mini:10},
  {articleId:"a10",dispo:12,mini:10},{articleId:"a11",dispo:8,mini:6},{articleId:"a12",dispo:3,mini:2},
  {articleId:"a13",dispo:4,mini:3},{articleId:"a14",dispo:6,mini:2},
];
const INIT_MVT=[
  {id:"m1",articleId:"a2", type:"entree",qte:50,obs:"Stock initial",      date:"2026-01-05",demRef:null},
  {id:"m2",articleId:"a10",type:"entree",qte:30,obs:"Réapprovisionnement",date:"2026-01-10",demRef:null},
  {id:"m3",articleId:"a10",type:"sortie",qte:2, obs:"001/2026",           date:"2026-03-11",demRef:"001/2026"},
  {id:"m4",articleId:"a6", type:"entree",qte:25,obs:"Stock initial",      date:"2026-02-01",demRef:null},
];
const INIT_DEM=[
  {id:"d1",numero:"001/2026",date:"2026-03-11",userId:"u2",creePar:"user",statut:"validee",
    lignes:[
      {articleId:"a10",ref:"STYL01",designation:"Stylo bille bleu BIC",unite:"Boite",qte:2,qteRecue:2,obs:"",classe:"FOURNITURES DE BUREAU",categorieId:"CAT1",exc:false},
      {articleId:"a2", ref:"CAHI01",designation:"Cahier 100 pages",    unite:"Pièce",qte:5,qteRecue:5,obs:"",classe:"FOURNITURES DE BUREAU",categorieId:"CAT1",exc:false},
    ]},
  {id:"d2",numero:"002/2026",date:"2026-03-11",userId:"u3",creePar:"user",statut:"en_attente",
    lignes:[
      {articleId:"a6",ref:"HYG01",designation:"Papier hygiénique",unite:"Paquet",qte:4,qteRecue:0,obs:"",    classe:"PRODUITS D'ENTRETIEN",categorieId:"CAT3",exc:false},
      {articleId:"a9",ref:"SAV01",designation:"Savon",             unite:"Pièce", qte:3,qteRecue:0,obs:"urgent",classe:"PRODUITS D'ENTRETIEN",categorieId:"CAT3",exc:false},
    ]},
  {id:"d3",numero:"003/2026",date:"2026-03-12",userId:"u1",creePar:"admin",statut:"en_attente",
    lignes:[
      {articleId:"a4",ref:"CRAY01",designation:"Crayon HB",      unite:"Boite",qte:5,qteRecue:0,obs:"",    classe:"FOURNITURES DE BUREAU",categorieId:"CAT1",exc:false},
      {articleId:"a5",ref:"ENCR01",designation:"Encreur spécial",unite:"Pièce",qte:2,qteRecue:0,obs:"",    classe:"MATERIELS DIVERS",     categorieId:"CAT4",exc:true},
    ]},
];

// ── UTILS ─────────────────────────────────────
const genId=()=>Math.random().toString(36).slice(2,9);



const today=()=>new Date().toISOString().slice(0,10);

//code vaovao noforonina
const PRINT_LOGO = "/logo-pic.png";

const escHtml = (value) => {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
};

const buildPrintableDemandeHtml = ({ demande, demandeur }) => {
  const lignes = demande?.lignes || [];
  const minRows = 5;
  const emptyRows = Math.max(0, minRows - lignes.length);

  return `
  <html>
    <head>
      <title>Demande ${escHtml(demande.numero || "")}</title>
      <style>
        @page {
          size: A4 portrait;
          margin: 10mm;
        }

        * {
          box-sizing: border-box;
        }

        html, body {
          margin: 0;
          padding: 0;
          background: #ffffff;
          color: #000;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
        }

        body {
          padding: 8mm 10mm 10mm 10mm;
        }

        .sheet {
          width: 100%;
        }

        .top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 18px;
        }

        .logo-box {
          width: 165px;
          flex-shrink: 0;
        }

        .logo-box img {
          width: 110px;
          height: auto;
          display: block;
          object-fit: contain;
        }

        .title-box {
          flex: 1;
          text-align: center;
          padding-top: 10px;
        }

        .title-box h1 {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .title-box .num {
          margin-top: 4px;
          font-size: 17px;
          font-weight: 700;
        }

        .meta {
          width: 100%;
          margin-bottom: 18px;
        }

        .meta-row {
          display: flex;
          align-items: center;
          margin-bottom: 8px;
          gap: 8px;
        }

        .meta-label {
          width: 145px;
          font-size: 14px;
        }

        .meta-sep {
          width: 10px;
          text-align: center;
        }

        .meta-line {
          flex: 1;
          border-bottom: 1px dotted #444;
          min-height: 18px;
        }

        .meta-value {
          display: inline-block;
          padding: 0 4px 2px 4px;
          background: #fff;
          font-size: 13px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          table-layout: fixed;
        }

        .main-table th,
        .main-table td {
          border: 1px solid #444;
          padding: 7px 6px;
          font-size: 12px;
        }

        .main-table thead th {
          background: #dbe5f1;
          font-weight: 700;
          text-align: center;
          vertical-align: middle;
        }

        .main-table tbody td {
          height: 40px;
          vertical-align: middle;
        }

        .center {
          text-align: center;
        }

        .signatures {
          width: 100%;
          margin-top: 34px;
        }

        .signatures td {
          width: 33.33%;
          text-align: center;
          vertical-align: top;
          padding-top: 0;
          font-size: 13px;
        }

        .sign-space {
          height: 62px;
        }

        @media print {
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      </style>
    </head>
    <body>
      <div class="sheet">
        <div class="top">
          <div class="logo-box">
            <img src="${PRINT_LOGO}" alt="PIC" />
          </div>

          <div class="title-box">
            <h1>DEMANDE DE FOURNITURES</h1>
           <div class="num">N° ${escHtml(demande?.numero || "")}</div>
          </div>

          <div style="width:165px;"></div>
        </div>

        <div class="meta">
          <div class="meta-row">
            <div class="meta-label">Date</div>
            <div class="meta-sep">:</div>
            <div class="meta-line"><span class="meta-value">${escHtml(fmtDate(demande.date) || "")}</span></div>
          </div>

          <div class="meta-row">
            <div class="meta-label">Demandeur</div>
            <div class="meta-sep">:</div>
            <div class="meta-line"><span class="meta-value">${escHtml(
              demandeur ? `${demandeur.prenom || ""} ${demandeur.nom || ""}`.trim() : ""
            )}</span></div>
          </div>

          <div class="meta-row">
            <div class="meta-label">Fonction</div>
            <div class="meta-sep">:</div>
            <div class="meta-line"><span class="meta-value">${escHtml(demandeur?.fonction || "")}</span></div>
          </div>
        </div>

        <table class="main-table">
          <thead>
            <tr>
              <th rowspan="2" style="width:8%;">N°</th>
              <th rowspan="2" style="width:40%;">Désignations</th>
              <th rowspan="2" style="width:11%;">Unité</th>
              <th colspan="2" style="width:24%;">Quantité</th>
              <th rowspan="2" style="width:17%;">Observations</th>
            </tr>
            <tr>
              <th style="width:12%;">Demande</th>
              <th style="width:12%;">Réception</th>
            </tr>
          </thead>
          <tbody>
            ${lignes.map((l, i) => `
              <tr>
                <td class="center">${i + 1}</td>
                <td>${escHtml(l.designation || "")}</td>
                <td class="center">${escHtml(l.unite || "")}</td>
                <td class="center">${escHtml(l.qte ?? "")}</td>
                <td class="center">${l?.qteRecue > 0 ? escHtml(l.qteRecue) : ""}</td>
                <td>${escHtml(l.obs || "")}</td>
              </tr>
            `).join("")}

            ${Array.from({ length: emptyRows }).map((_, i) => `
              <tr>
                <td class="center">${lignes.length + i + 1}</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        <table class="signatures">
          <tr>
            <td>Le demandeur,</td>
            <td>Le magasinier,</td>
            <td>Le Responsable Administratif et Financier,</td>
          </tr>
          <tr>
            <td class="sign-space"></td>
            <td class="sign-space"></td>
            <td class="sign-space"></td>
          </tr>
        </table>
      </div>
    </body>
  </html>
  `;
};
//Tapitra



const fmtDate=d=>d?new Date(d).toLocaleDateString("fr-FR"):"—";
const ini=u=>`${u.prenom?.[0]||""}${u.nom?.[0]||""}`.toUpperCase();
const catLbl=ids=>CATS.filter(c=>ids.includes(c.id)).map(c=>c.label).join(", ");
function stBadge(s){
  if(s==="validee")  return <span className="badge bg">Validée</span>;
  if(s==="rejetee")  return <span className="badge br">Rejetée</span>;
  return <span className="badge by">En attente</span>;
}
function stLevel(dispo,mini){
  if(dispo===0)      return{lbl:"Rupture",   cls:"br"};
  if(dispo<=mini)    return{lbl:"Stock faible",cls:"by"};
  return                   {lbl:"Normal",    cls:"bg"};
}

// ── TOAST ──────────────────────────────────────
function useToast(){
  const [ts,setTs]=useState([]);
  const add=useCallback((msg,type="info")=>{
    const id=genId();
    setTs(p=>[...p,{id,msg,type}]);
    setTimeout(()=>setTs(p=>p.filter(t=>t.id!==id)),4000);
  },[]);
  const rm=useCallback(id=>setTs(p=>p.filter(t=>t.id!==id)),[]);
  return{ts,add,rm};
}
function Toasts({ts,rm}){
  const map={success:"t-ok",error:"t-er",warning:"t-wa",info:"t-in"};
  const ico={success:"✅",error:"❌",warning:"⚠️",info:"ℹ️"};
  return <div className="toasts">{ts.map(t=>(
    <div key={t.id} className={`toast ${map[t.type]||"t-in"}`}>
      <span>{ico[t.type]||"ℹ️"}</span>
      <span style={{flex:1}}>{t.msg}</span>
      <button onClick={()=>rm(t.id)} style={{background:"none",border:"none",cursor:"pointer",color:"var(--text3)",fontSize:"16px"}}>×</button>
    </div>
  ))}</div>;
}

// ── MODAL ──────────────────────────────────────
function Modal({open,onClose,title,children,footer,lg}){
  if(!open) return null;
  return <div className="modal-ov" onClick={e=>e.target===e.currentTarget&&onClose()}>
    <div className={`modal${lg?" modal-lg":""}`}>
      <div className="modal-hd"><span className="modal-ttl">{title}</span><button className="modal-x" onClick={onClose}>×</button></div>
      <div className="modal-bd">{children}</div>
      {footer&&<div className="modal-ft">{footer}</div>}
    </div>
  </div>;
}

// ── LOGIN ──────────────────────────────────────
function Login({onLogin,dark}){
  const[email,setEmail]=useState(""),  [pwd,setPwd]=useState(""), [err,setErr]=useState("");
  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);
  const go=()=>{
    const u=INIT_USERS.find(u=>u.email===email&&u.password===pwd&&u.actif);
    if(u)onLogin(u); else setErr("Email ou mot de passe incorrect.");
  };
  return <div className="login-pg">
    <div className="login-card">
      <div className="login-logo">
        <div className="login-ico">🍊</div>
        <div className="login-ttl">Fournitures</div>
        <div className="login-sub">Gestion des fournitures et du stock</div>
      </div>
      <div className="fg"><label className="flbl">Email</label>
        <input className="fc" type="email" value={email} placeholder="votre@email.com"
          onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()}/>
      </div>
      <div className="fg"><label className="flbl">Mot de passe</label>
        <input className="fc" type="password" value={pwd} placeholder="••••••••"
          onChange={e=>setPwd(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()}/>
      </div>
      {err&&<div style={{color:"var(--red-text)",background:"var(--red-bg)",padding:"8px 10px",borderRadius:6,fontSize:13,marginBottom:10}}>{err}</div>}
      <button className="btn btn-p" style={{width:"100%",justifyContent:"center",padding:"9px"}} onClick={go}>Connexion</button>
      <div style={{marginTop:14,padding:12,background:"var(--bg-hover)",borderRadius:6,fontSize:12,color:"var(--text2)"}}>
        <b>Comptes test :</b><br/>Admin: admin@societe.com / admin123<br/>User: marie@societe.com / user123
      </div>
    </div>
  </div>;
}

// ── SIDEBAR ────────────────────────────────────
function Sidebar({user,page,setPage,pending,onLogout}){
  const isA=user.role==="admin";
  const mA=[
    {id:"accueil",ico:"🏠",lbl:"Accueil"},
    {id:"dashboard",ico:"📊",lbl:"Tableau de bord"},
    {id:"demandes",ico:"📋",lbl:"Gestion demandes",badge:pending||null},
    {id:"nouvelle-demande",ico:"➕",lbl:"Ajouter demande"},
    {id:"articles",ico:"🗂️",lbl:"Gestion articles"},
    {id:"stock",ico:"📦",lbl:"Stock"},
    {id:"utilisateurs",ico:"👥",lbl:"Utilisateurs"},
    {id:"export",ico:"📤",lbl:"Export"},
    {id:"password",ico:"🔑",lbl:"Mot de passe"},
  ];
  const mU=[
    {id:"accueil",ico:"🏠",lbl:"Accueil"},
    {id:"demandes",ico:"📋",lbl:"Mes demandes"},
    {id:"nouvelle-demande",ico:"➕",lbl:"Ajouter demande"},
    {id:"password",ico:"🔑",lbl:"Mot de passe"},
  ];
  return <nav className="sidebar">
    <div className="sidebar-brand">
      <div className="brand-icon">🍊</div>
      <div><div className="brand-name">Fournitures</div><div className="brand-sub">Supabase + local</div></div>
    </div>
    <div className="sidebar-nav">
      {(isA?mA:mU).map(m=>(
        <button key={m.id} className={`si ${page===m.id?"active":""}`} onClick={()=>setPage(m.id)}>
         
          <span className="ico">{m.ico}</span>
          <span className="txt">{m.lbl}</span>
          {m.badge&&<span className="sbadge">{m.badge}</span>}
        </button>
      ))}
    </div>
    <div className="sidebar-foot">
      <button className="si" onClick={onLogout} style={{color:"#ef4444"}}>
  <span className="ico">🚪</span>
  <span className="txt">Déconnexion</span>
</button>
    </div>
  </nav>;
}

// ── TOPBAR ─────────────────────────────────────
function Topbar({user,title}){
  return <header className="topbar">
    <div className="topbar-title">{title}</div>
    <div className="topbar-right">
      <div style={{textAlign:"right"}}>
        <div className="t-name">{user.prenom} {user.nom}</div>
        <div className="t-role">{user.role==="admin"?"Administrateur":"Utilisateur"}</div>
      </div>
      <div className="t-avatar">{ini(user)}</div>
    </div>
  </header>;
}

// ── PAGE ACCUEIL ───────────────────────────────
function PAccueil({user,demandes,users,setPage}){
  const isA=user.role==="admin";
  const my=isA?demandes:demandes.filter(d=>d.userId===user.id);
  const total=my.length, pend=my.filter(d=>d.statut==="en_attente").length;
  const val=my.filter(d=>d.statut==="validee").length, rej=my.filter(d=>d.statut==="rejetee").length;
  return <div>
    <div className="stat-row">
      <div className="stat-card"><span className="s-icon">📋</span><div><div className="s-num">{total}</div><div className="s-lbl">Total demandes</div></div></div>
      <div className="stat-card"><span className="s-icon">⏳</span><div><div className="s-num" style={{color:"var(--yellow)"}}>{pend}</div><div className="s-lbl">En attente</div></div></div>
      <div className="stat-card"><span className="s-icon">✅</span><div><div className="s-num" style={{color:"var(--green)"}}>{val}</div><div className="s-lbl">Validées</div></div></div>
      <div className="stat-card"><span className="s-icon">❌</span><div><div className="s-num" style={{color:"var(--red)"}}>{rej}</div><div className="s-lbl">Rejetées</div></div></div>
    </div>
    <div className="tbl-wrap">
      <div className="tbl-head">Dernières demandes</div>
      <table><thead><tr><th>N° Demande</th><th>Date</th><th>Demandeur</th><th>Articles</th><th>Statut</th></tr></thead>
        <tbody>{[...my].reverse().slice(0,8).map(d=>{
          const u=users.find(x=>x.id===d.userId);
          return <tr key={d.id}>
            <td className="mono" style={{fontWeight:600,color:"var(--accent)"}}>{d.numero}</td>
            <td>{fmtDate(d.date)}</td>
            <td>{u?`${u.prenom} ${u.nom}`:"—"}</td>
            <td><span className="pill">{d.lignes.length}</span></td>
            <td>{stBadge(d.statut)}</td>
          </tr>;
        })}</tbody>
      </table>
      {my.length===0&&<div className="empty"><div className="empty-ico">📋</div>Aucune demande</div>}
    </div>
  </div>;
}

// ── PAGE DASHBOARD ─────────────────────────────
function PDashboard({demandes,articles,stock,mouvements,users}){
  const[fc,setFc]=useState("all"),[fm,setFm]=useState("all"),[fa,setFa]=useState("all");
  const mvtF=useMemo(()=>mouvements.filter(m=>{
    const d=new Date(m.date);
    if(fa!=="all"&&d.getFullYear()!==+fa) return false;
    if(fm!=="all"&&d.getMonth()+1!==+fm) return false;
    if(fc!=="all"){const a=articles.find(x=>x.id===m.articleId);if(!a||a.classe!==fc)return false;}
    return true;
  }),[mouvements,fc,fm,fa,articles]);
  const stockTot=stock.reduce((s,x)=>s+x.dispo,0);
  const ent=mvtF.filter(m=>m.type==="entree").reduce((s,m)=>s+m.qte,0);
  const sor=mvtF.filter(m=>m.type==="sortie").reduce((s,m)=>s+m.qte,0);
  const rup=stock.filter(s=>s.dispo===0).length;
  const ac={};demandes.forEach(d=>d.lignes.forEach(l=>{ac[l.designation]=(ac[l.designation]||0)+l.qte;}));
  const topA=Object.entries(ac).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const uc={};demandes.forEach(d=>{uc[d.userId]=(uc[d.userId]||0)+1;});
  const topU=Object.entries(uc).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([uid,cnt])=>{
    const u=users.find(x=>x.id===uid);return{name:u?`${u.prenom} ${u.nom}`:uid,cnt};
  });
  const moisOpts=[{v:"all",l:"Tous"},...Array.from({length:12},(_,i)=>({v:String(i+1),l:new Date(0,i).toLocaleString("fr-FR",{month:"long"})}))]
  return <div>
    <div className="card" style={{marginBottom:18,display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
      <div className="fg" style={{marginBottom:0}}><label className="flbl">Classe</label>
        <select className="fc" value={fc} onChange={e=>setFc(e.target.value)}>
          <option value="all">Toutes les classes</option>
          {CLASSES.map(c=><option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="fg" style={{marginBottom:0}}><label className="flbl">Mois</label>
        <select className="fc" value={fm} onChange={e=>setFm(e.target.value)}>
          {moisOpts.map(m=><option key={m.v} value={m.v}>{m.l}</option>)}
        </select>
      </div>
      <div className="fg" style={{marginBottom:0}}><label className="flbl">Année</label>
        <select className="fc" value={fa} onChange={e=>setFa(e.target.value)}>
          <option value="all">Toutes</option>
          <option value="2025">2025</option><option value="2026">2026</option>
        </select>
      </div>
    </div>
    <div className="stat-row" style={{marginBottom:18}}>
      <div className="stat-card"><span className="s-icon">📦</span><div><div className="s-num">{stockTot}</div><div className="s-lbl">Stock total</div></div></div>
      <div className="stat-card"><span className="s-icon">📥</span><div><div className="s-num" style={{color:"var(--green)"}}>{ent}</div><div className="s-lbl">Total entrées</div></div></div>
      <div className="stat-card"><span className="s-icon">📤</span><div><div className="s-num" style={{color:"var(--blue)"}}>{sor}</div><div className="s-lbl">Total sorties</div></div></div>
      <div className="stat-card"><span className="s-icon">⚠️</span><div><div className="s-num" style={{color:"var(--red)"}}>{rup}</div><div className="s-lbl">{rup} rupture(s)</div></div></div>
    </div>
    <div className="row2" style={{marginBottom:18}}>
      <div className="col tbl-wrap">
        <div className="tbl-head">Top 10 articles demandés</div>
        <table><tbody>
          {topA.map(([n,c])=><tr key={n}><td>{n}</td><td style={{textAlign:"right",fontWeight:700,color:"var(--accent)"}}>{c}</td></tr>)}
          {!topA.length&&<tr><td><div className="empty" style={{padding:20}}>Aucune donnée</div></td></tr>}
        </tbody></table>
      </div>
      <div className="col tbl-wrap">
        <div className="tbl-head">Top 10 demandeurs</div>
        <table><tbody>
          {topU.map(({name,cnt})=><tr key={name}><td>{name}</td><td style={{textAlign:"right",fontWeight:700,color:"var(--accent)"}}>{cnt}</td></tr>)}
        </tbody></table>
      </div>
    </div>
    <div className="tbl-wrap">
      <div className="tbl-head">Dernières demandes</div>
      <table><thead><tr><th>N°</th><th>Date</th><th>Demandeur</th><th>Lignes</th><th>Statut</th></tr></thead>
        <tbody>{[...demandes].reverse().slice(0,8).map(d=>{
          const u=users.find(x=>x.id===d.userId);
          return <tr key={d.id}>
            <td className="mono" style={{fontWeight:600,color:"var(--accent)"}}>{d.numero}</td>
            <td>{fmtDate(d.date)}</td><td>{u?`${u.prenom} ${u.nom}`:"—"}</td>
            <td><span className="pill">{d.lignes.length}</span></td>
            <td>{stBadge(d.statut)}</td>
          </tr>;
        })}</tbody>
      </table>
    </div>
  </div>;
}

// ── PAGE DEMANDES ──────────────────────────────

function PDemandes({
  user,
  demandes,
  users,
  setDemandes,
  stock,
  setStock,
  mouvements,
  setMouvements,
  add,
  setPage,
  setEditId
}){
  const isA=user.role==="admin";
  const[search,setSearch]=useState(""),[fst,setFst]=useState("all"),[vd,setVd]=useState(null),[cfR,setCfR]=useState(null),[qm,setQm]=useState(null);
  const list=useMemo(()=>{
    let it=isA?demandes:demandes.filter(d=>d.userId===user.id);
    if(fst!=="all")it=it.filter(d=>d.statut===fst);
    if(search)it=it.filter(d=>d.numero.toLowerCase().includes(search.toLowerCase())||d.lignes.some(l=>l.designation.toLowerCase().includes(search.toLowerCase())));
    return[...it].reverse();
  },[demandes,isA,user.id,fst,search]);
  
  
const validate = (d) => {
  if (d.statut === "validee") {
    add(`La demande ${d.numero} est déjà validée.`, "warning");
    return;
  }

  // 1) Changer le statut
  setDemandes((prev) =>
    prev.map((x) => (x.id === d.id ? { ...x, statut: "validee" } : x))
  );

  // 2) Diminuer le stock selon les lignes validées
  setStock((prevStock) =>
    prevStock.map((s) => {
      const ligne = d.lignes.find((l) => l.articleId === s.articleId);
      if (!ligne) return s;

      return {
        ...s,
        dispo: Math.max(0, s.dispo - Number(ligne.qte || 0)),
      };
    })
  );

  // 3) Ajouter les mouvements de sortie
  const newMouvements = d.lignes
    .filter((l) => l.articleId)
    .map((l) => ({
      id: genId(),
      articleId: l.articleId,
      type: "sortie",
      qte: Number(l.qte || 0),
      obs: d.numero,
      date: today(),
      demRef: d.numero,
    }));

  setMouvements((prev) => [...prev, ...newMouvements]);

  add(`Demande ${d.numero} validée et stock mis à jour.`, "success");
};
  const reject=d=>{setDemandes(p=>p.map(x=>x.id===d.id?{...x,statut:"rejetee"}:x));add(`Demande ${d.numero} rejetée.`,"warning");setCfR(null);};
  
  // code vaovao vao nosoloina
 const printD = (d) => {
  const u = users.find((x) => x.id === d.userId);

  const w = window.open("", "_blank", "width=1000,height=800");
  if (!w) {
    add("Impossible d'ouvrir la fenêtre d'impression.", "error");
    return;
  }

  const html = buildPrintableDemandeHtml({
    demande: d,
    demandeur: u,
  });

  w.document.open();
  w.document.write(html);
  w.document.close();

  const launchPrint = () => {
    w.focus();
    setTimeout(() => {
      w.print();
    }, 300);
  };

  if (w.document.readyState === "complete") {
    launchPrint();
  } else {
    w.onload = launchPrint;
  }
};
//Tapitra eto

  return <div>
    <div className="ftabs">
      <div className="srch"><span className="sico">🔍</span>
        <input className="fc" style={{width:200}} placeholder="Rechercher..." value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>
      {["all","en_attente","validee","rejetee"].map(s=>(
        <button key={s} className={`ftab${fst===s?" on":""}`} onClick={()=>setFst(s)}>
          {s==="all"?"Toutes":s==="en_attente"?"En attente":s==="validee"?"Validées":"Rejetées"}
        </button>
      ))}
    </div>
    <div className="tbl-wrap">
      <table><thead><tr><th>N°</th><th>Date</th>{isA&&<th>Demandeur</th>}<th>Articles</th><th>Statut</th><th>Actions</th></tr></thead>
        <tbody>{list.map(d=>{
          const u=users.find(x=>x.id===d.userId);
          return <tr key={d.id}>
            <td className="mono" style={{fontWeight:600,color:"var(--accent)"}}>{d.numero}</td>
            <td>{fmtDate(d.date)}</td>
            {isA&&<td>{u?`${u.prenom} ${u.nom}`:"—"}</td>}
            <td><span className="pill">{d.lignes.length}</span></td>
            <td>{stBadge(d.statut)}</td>
            <td><div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
              <button className="btn btn-ol btn-sm" onClick={()=>setVd(d)}>Voir</button>
              {isA&&d.statut==="en_attente"&&<>
                <button className="btn btn-ok btn-sm" onClick={()=>validate(d)}>Valider</button>
                <button className="btn btn-del btn-sm" onClick={()=>setCfR(d)}>Rejeter</button>
              </>}
              {d.statut!=="validee"&&(isA||d.userId===user.id)&&
                <button className="btn btn-s btn-sm" onClick={()=>{setEditId(d.id);setPage("nouvelle-demande");}}>Modifier</button>}
              {isA&&d.statut==="validee"&&<button className="btn btn-s btn-sm" onClick={()=>setQm(d)}>Qté reçues</button>}
              <button className="btn btn-s btn-sm" onClick={()=>printD(d)}>🖨️</button>
            </div></td>
          </tr>;
        })}</tbody>
      </table>
      {list.length===0&&<div className="empty"><div className="empty-ico">📋</div>Aucune demande</div>}
    </div>
    {/* VIEW */}
    <Modal open={!!vd} onClose={()=>setVd(null)} title={`Demande ${vd?.numero}`} lg
      footer={<><button className="btn btn-s" onClick={()=>printD(vd)}>🖨️ Imprimer</button><button className="btn btn-p" onClick={()=>setVd(null)}>Fermer</button></>}>
      {vd&&(()=>{const u=users.find(x=>x.id===vd.userId);return <>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
          <div style={{background:"var(--bg-hover)",borderRadius:7,padding:12}}>
            <div style={{fontSize:11,color:"var(--text3)",marginBottom:3}}>DEMANDEUR</div>
            <div style={{fontWeight:600}}>{u?.prenom} {u?.nom}</div>
            <div style={{fontSize:12,color:"var(--text2)"}}>{u?.fonction} · {u?.ref}</div>
          </div>
          <div style={{background:"var(--bg-hover)",borderRadius:7,padding:12}}>
            <div style={{fontSize:11,color:"var(--text3)",marginBottom:3}}>INFORMATIONS</div>
            <div className="mono" style={{fontWeight:600,color:"var(--accent)"}}>{vd.numero}</div>
            <div style={{fontSize:12,color:"var(--text2)"}}>{fmtDate(vd.date)} · {stBadge(vd.statut)}</div>
          </div>
        </div>
        <div className="tbl-wrap">
          <table><thead><tr><th>Réf.</th><th>Désignation</th><th>Unité</th><th style={{textAlign:"center"}}>Qté</th><th style={{textAlign:"center"}}>Reçu</th><th>Obs.</th></tr></thead>
            <tbody>{vd.lignes.map((l,i)=><tr key={i}>
              <td className="mono">{l.ref}</td>
              <td>{l.designation}{l.exc&&<span className="badge bp" style={{marginLeft:5}}>⭐</span>}</td>
              <td>{l.unite}</td>
              <td style={{textAlign:"center",fontWeight:700}}>{l.qte}</td>
              <td style={{textAlign:"center",color:l.qteRecue>0?"var(--green)":"var(--text3)"}}>{l.qteRecue??0}</td>
              <td style={{color:"var(--text2)"}}>{l.obs||"—"}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </>})()}
    </Modal>
    <Modal open={!!cfR} onClose={()=>setCfR(null)} title="Confirmer le rejet"
      footer={<><button className="btn btn-s" onClick={()=>setCfR(null)}>Annuler</button><button className="btn btn-del" onClick={()=>reject(cfR)}>Confirmer</button></>}>
      <p>Rejeter la demande <b style={{color:"var(--accent)"}}>{cfR?.numero}</b> ?</p>
    </Modal>
    {qm&&<QteM demande={qm} onSave={(id,i,v)=>{setDemandes(p=>p.map(d=>{if(d.id!==id)return d;const l=[...d.lignes];l[i]={...l[i],qteRecue:v};return{...d,lignes:l};}));add("Qtés mises à jour.","success");setQm(null);}} onClose={()=>setQm(null)}/>}
  </div>;
}
function QteM({demande,onSave,onClose}){
  const[qtes,setQtes]=useState(demande.lignes.map(l=>l.qteRecue??0));
  return <Modal open onClose={onClose} title={`Quantités reçues — ${demande.numero}`}
    footer={<><button className="btn btn-s" onClick={onClose}>Annuler</button><button className="btn btn-p" onClick={()=>{qtes.forEach((q,i)=>onSave(demande.id,i,q));onClose();}}>Enregistrer</button></>}>
    <div className="tbl-wrap"><table><thead><tr><th>Article</th><th>Qté dem.</th><th>Qté reçue</th></tr></thead>
      <tbody>{demande.lignes.map((l,i)=><tr key={i}><td>{l.designation}</td><td style={{textAlign:"center"}}>{l.qte}</td>
        <td><input type="number" min={0} max={l.qte} className="fc" style={{width:80}} value={qtes[i]} onChange={e=>setQtes(q=>{const n=[...q];n[i]=+e.target.value;return n;})}/></td>
      </tr>)}</tbody>
    </table></div>
  </Modal>;
}

// ── PAGE NOUVELLE DEMANDE ──────────────────────
function PNouvelleDemande({user,users,articles,demandes,setDemandes,add,setPage,editId,setEditId}){
  const isA=user.role==="admin";
  const editD=editId?demandes.find(d=>d.id===editId):null;
  const[uid,setUid]=useState(editD?.userId||user.id);
  const[date,setDate]=useState(editD?.date||today());
  const[lignes,setLignes]=useState(editD?.lignes?.length?editD.lignes:
    [{articleId:"",ref:"",designation:"",unite:"",qte:1,qteRecue:0,obs:"",classe:"",categorieId:"",exc:false}]);
  const[errors,setErrors]=useState({});
  const tgt=users.find(u=>u.id===uid)||user;
  const allowed=isA?["CAT1","CAT2","CAT3","CAT4"]:tgt.categories||[];
  const pool=articles.filter(a=>a.actif&&allowed.includes(a.categorie));
  const allA=articles.filter(a=>a.actif);
  const addL=()=>setLignes(p=>[...p,{articleId:"",ref:"",designation:"",unite:"",qte:1,qteRecue:0,obs:"",classe:"",categorieId:"",exc:false}]);
  const addExc=()=>setLignes(p=>[...p,{articleId:"",ref:"",designation:"",unite:"",qte:1,qteRecue:0,obs:"",classe:"",categorieId:"",exc:true}]);
  const rmL=i=>setLignes(p=>p.filter((_,idx)=>idx!==i));
  const updL=(i,f,v)=>setLignes(p=>{
    const n=[...p];
    if(f==="articleId"){const src=n[i].exc?allA:pool;const a=src.find(x=>x.id===v);
      n[i]=a?{...n[i],articleId:a.id,ref:a.ref,designation:a.designation,unite:a.unite,classe:a.classe,categorieId:a.categorie}:{...n[i],articleId:v,ref:"",designation:"",unite:"",classe:"",categorieId:""};
    }else n[i]={...n[i],[f]:v};return n;
  });
  const nextNum=()=>{const yr=new Date().getFullYear();const max=demandes.filter(d=>d.numero.endsWith(`/${yr}`)).reduce((m,d)=>{const n=parseInt(d.numero.split("/")[0],10);return n>m?n:m;},0);return `${String(max+1).padStart(3,"0")}/${yr}`;};
  const submit=()=>{
    const e={};if(!date)e.date="Requis";
    const vl=lignes.filter(l=>l.articleId&&l.qte>0);if(!vl.length)e.lignes="Au moins une ligne valide requise.";
    setErrors(e);if(Object.keys(e).length)return;
    if(editD){setDemandes(p=>p.map(d=>d.id===editD.id?{...d,date,lignes:vl}:d));add(`Demande ${editD.numero} modifiée.`,"success");}
    else{const nd={id:genId(),numero:nextNum(),date,userId:uid,creePar:isA?"admin":"user",statut:"en_attente",lignes:vl};setDemandes(p=>[...p,nd]);add(`Demande ${nd.numero} créée.`,"success");}
    setEditId(null);setPage("demandes");
  };
  return <div>
    <div className="card">
      <div style={{fontWeight:700,fontSize:15,marginBottom:16}}>Nouvelle demande</div>
      <div style={{display:"grid",gridTemplateColumns:isA?"2fr 1fr 2fr":"1fr 1fr",gap:14,marginBottom:16}}>
        {isA&&<div className="fg" style={{marginBottom:0}}><label className="flbl">Demandeur</label>
          <select className="fc" value={uid} onChange={e=>setUid(e.target.value)}>
            {users.filter(u=>u.actif).map(u=><option key={u.id} value={u.id}>{u.prenom} {u.nom}</option>)}
          </select>
        </div>}
        <div className="fg" style={{marginBottom:0}}><label className="flbl">Date</label>
          <input type="date" className="fc" value={date} onChange={e=>setDate(e.target.value)}/>
          {errors.date&&<div className="ferr">{errors.date}</div>}
        </div>
        <div className="fg" style={{marginBottom:0}}><label className="flbl">Catégories autorisées</label>
          <input className="fc" readOnly value={isA?"Catégorie 1, Catégorie 2, Catégorie 3, Catégorie 4":catLbl(tgt.categories)} style={{color:"var(--text2)",cursor:"default"}}/>
        </div>
      </div>
      {errors.lignes&&<div style={{color:"var(--red-text)",background:"var(--red-bg)",padding:"7px 11px",borderRadius:6,marginBottom:10,fontSize:13}}>{errors.lignes}</div>}
      <div className="dem-wrap">
        <table className="dem-tbl">
          <colgroup><col style={{width:42}}/><col style={{width:220}}/><col style={{width:190}}/><col style={{width:155}}/><col style={{width:120}}/><col style={{width:75}}/><col style={{width:75}}/><col style={{width:150}}/><col style={{width:40}}/></colgroup>
          <thead><tr>
            <th style={{textAlign:"center"}}>N°</th>
            <th>RÉFÉRENCE</th><th>DÉSIGNATION</th><th>CLASSE</th>
            <th>CATÉGORIE</th><th>UNITÉ</th><th>QTÉ</th><th>OBSERVATION</th><th></th>
          </tr></thead>
          <tbody>{lignes.map((l,i)=>{
            const src=l.exc?allA:pool;
            return <tr key={i} style={{background:l.exc?"var(--purple-bg)":""}}>
              <td style={{textAlign:"center",color:"var(--text2)",fontWeight:600,fontSize:12}}>
                {i+1}{l.exc&&<div style={{fontSize:9,color:"var(--purple-text)",lineHeight:1}}>★EXC</div>}
              </td>
              <td><select className="cs" value={l.articleId} onChange={e=>updL(i,"articleId",e.target.value)}>
                <option value="">— Choisir —</option>
                {src.map(a=><option key={a.id} value={a.id}>{a.ref} — {a.designation}</option>)}
              </select></td>
              <td><input className="ci" readOnly value={l.designation} placeholder="Auto-rempli"/></td>
              <td><input className="ci" readOnly value={l.classe} placeholder="—"/></td>
              <td><input className="ci" readOnly value={l.categorieId} placeholder="—" style={{color:l.categorieId?"var(--accent)":"var(--text3)",fontWeight:l.categorieId?600:400,textAlign:"center"}}/></td>
              <td><input className="ci" readOnly value={l.unite} placeholder="—" style={{textAlign:"center"}}/></td>
              <td><input type="number" min={1} className="ci" value={l.qte} onChange={e=>updL(i,"qte",Math.max(1,+e.target.value))} style={{textAlign:"center",fontWeight:700}}/></td>
              <td><input className="ci" value={l.obs} onChange={e=>updL(i,"obs",e.target.value)} placeholder="Facultatif"/></td>
              <td><button onClick={()=>rmL(i)} style={{background:"var(--red-bg)",border:"1px solid rgba(220,38,38,.2)",color:"var(--red-text)",borderRadius:5,width:27,height:27,cursor:"pointer",fontSize:15,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button></td>
            </tr>;
          })}</tbody>
        </table>
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
        <div style={{display:"flex",gap:9}}>
          {isA&&<button className="btn btn-s btn-sm" onClick={addExc} style={{color:"var(--purple-text)",borderColor:"var(--purple-text)"}}>+ Ajouter un article exceptionnel</button>}
          <button className="btn btn-s btn-sm" onClick={addL} style={{borderStyle:"dashed"}}>+ Ajouter ligne</button>
        </div>
        <div style={{display:"flex",gap:9}}>
          <button className="btn btn-s" onClick={()=>{setEditId(null);setPage("demandes");}}>Annuler</button>
          <button className="btn btn-p" onClick={submit}>{editD?"Enregistrer":"Soumettre"}</button>
        </div>
      </div>
    </div>
  </div>;
}

// ── PAGE ARTICLES ──────────────────────────────
function PArticles({articles,setArticles,add}){
  const[search,setSearch]=useState(""),[sm,setSm]=useState(false),[ea,setEa]=useState(null);
  const[form,setForm]=useState({ref:"",designation:"",classe:CLASSES[0],categorie:"CAT1",unite:"Pièce",seuil:5,actif:true});
  const list=useMemo(()=>[...articles].filter(a=>!search||a.designation.toLowerCase().includes(search.toLowerCase())||a.ref.toLowerCase().includes(search.toLowerCase())).sort((a,b)=>a.ref.localeCompare(b.ref)),[articles,search]);
  const openN=()=>{setEa(null);setForm({ref:"",designation:"",classe:CLASSES[0],categorie:"CAT1",unite:"Pièce",seuil:5,actif:true});setSm(true);};
  const openE=a=>{setEa(a);setForm({...a});setSm(true);};
  const save=()=>{if(!form.ref||!form.designation){add("Réf. et désignation requis.","error");return;}
    if(ea)setArticles(p=>p.map(a=>a.id===ea.id?{...a,...form}:a));else setArticles(p=>[...p,{...form,id:genId()}]);
    add(ea?"Article modifié.":"Article créé.","success");setSm(false);};
  const tog=id=>{setArticles(p=>p.map(a=>a.id===id?{...a,actif:!a.actif}:a));add("Statut mis à jour.","info");};
  return <div>
    <div className="sh">
      <div className="srch"><span className="sico">🔍</span><input className="fc" style={{width:230}} placeholder="Rechercher..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
      <button className="btn btn-p" onClick={openN}>+ Ajouter article</button>
    </div>
    <div className="tbl-wrap"><table>
      <thead><tr><th>Référence</th><th>Désignation</th><th>Classe</th><th>Catégorie</th><th>Unité</th><th>Seuil</th><th>Statut</th><th>Actions</th></tr></thead>
      <tbody>{list.map(a=><tr key={a.id}>
        <td className="mono" style={{fontWeight:600}}>{a.ref}</td>
        <td>{a.designation}</td><td>{a.classe}</td>
        <td>{CATS.find(c=>c.id===a.categorie)?.label||a.categorie}</td>
        <td>{a.unite}</td><td>{a.seuil}</td>
        <td><span className={`badge ${a.actif?"bg":"br"}`}>{a.actif?"Actif":"Inactif"}</span></td>
        <td><div style={{display:"flex",gap:5}}>
          <button className="btn btn-ol btn-sm" onClick={()=>openE(a)}>Modifier</button>
          <button className={`btn btn-sm ${a.actif?"btn-del":"btn-ok"}`} onClick={()=>tog(a.id)}>{a.actif?"Désactiver":"Activer"}</button>
        </div></td>
      </tr>)}</tbody>
    </table>
    {list.length===0&&<div className="empty"><div className="empty-ico">🗂️</div>Aucun article</div>}
    </div>
    <Modal open={sm} onClose={()=>setSm(false)} title={ea?"Modifier l'article":"Nouvel article"}
      footer={<><button className="btn btn-s" onClick={()=>setSm(false)}>Annuler</button><button className="btn btn-p" onClick={save}>Enregistrer</button></>}>
      <div className="f2">
        <div className="fg"><label className="flbl">Référence *</label><input className="fc" value={form.ref} onChange={e=>setForm(p=>({...p,ref:e.target.value}))}/></div>
        <div className="fg"><label className="flbl">Unité</label><input className="fc" value={form.unite} onChange={e=>setForm(p=>({...p,unite:e.target.value}))}/></div>
      </div>
      <div className="fg"><label className="flbl">Désignation *</label><input className="fc" value={form.designation} onChange={e=>setForm(p=>({...p,designation:e.target.value}))}/></div>
      <div className="f2">
        <div className="fg"><label className="flbl">Classe</label><select className="fc" value={form.classe} onChange={e=>setForm(p=>({...p,classe:e.target.value}))}>{CLASSES.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
        <div className="fg"><label className="flbl">Catégorie</label><select className="fc" value={form.categorie} onChange={e=>setForm(p=>({...p,categorie:e.target.value}))}>{CATS.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></div>
      </div>
      <div className="fg"><label className="flbl">Seuil d'alerte</label><input type="number" min={0} className="fc" value={form.seuil} onChange={e=>setForm(p=>({...p,seuil:+e.target.value}))}/></div>
    </Modal>
  </div>;
}

// ── PAGE STOCK ─────────────────────────────────
function PStock({articles,stock,setStock,mouvements,setMouvements,add}){
  const[tab,setTab]=useState("alertes"),[form,setForm]=useState({articleId:"",type:"entree",qte:1,obs:""});
  const save=()=>{
    if(!form.articleId||form.qte<=0){add("Article et quantité requis.","error");return;}
    const qte=+form.qte;
    setMouvements(p=>[...p,{id:genId(),...form,qte,date:today(),demRef:null}]);
    setStock(p=>p.map(s=>{if(s.articleId!==form.articleId)return s;const d=form.type==="entree"?qte:form.type==="sortie"?-qte:0;return{...s,dispo:Math.max(0,s.dispo+d)};}));
    add("Mouvement enregistré.","success");setForm({articleId:"",type:"entree",qte:1,obs:""});
  };
  const swa=stock.map(s=>({...s,art:articles.find(a=>a.id===s.articleId)})).filter(s=>s.art);
  const alerts=swa.filter(s=>s.dispo<=s.mini);
  return <div>
    <div className="card" style={{marginBottom:18}}>
      <div style={{fontWeight:700,fontSize:14,marginBottom:14}}>Nouveau mouvement de stock</div>
      <div className="f2">
        <div className="fg"><label className="flbl">Article</label>
          <select className="fc" value={form.articleId} onChange={e=>setForm(p=>({...p,articleId:e.target.value}))}>
            <option value="">— Choisir —</option>
            {articles.filter(a=>a.actif).map(a=><option key={a.id} value={a.id}>{a.ref} — {a.designation}</option>)}
          </select>
        </div>
        <div className="fg"><label className="flbl">Type</label>
          <select className="fc" value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value}))}>
            <option value="entree">Entrée</option><option value="sortie">Sortie</option><option value="ajustement">Ajustement</option>
          </select>
        </div>
        <div className="fg"><label className="flbl">Quantité</label><input type="number" min={1} className="fc" value={form.qte} onChange={e=>setForm(p=>({...p,qte:e.target.value}))}/></div>
        <div className="fg"><label className="flbl">Observation</label><input className="fc" value={form.obs} onChange={e=>setForm(p=>({...p,obs:e.target.value}))}/></div>
      </div>
      <button className="btn btn-p" onClick={save}>Enregistrer le mouvement</button>
    </div>
    <div className="ftabs">
      {[["alertes","Alertes stock"],["etat","État du stock"],["historique","Historique"]].map(([id,lbl])=>(
        <button key={id} className={`ftab${tab===id?" on":""}`} onClick={()=>setTab(id)}>{lbl}</button>
      ))}
    </div>
    {tab==="alertes"&&<>
      <div style={{fontWeight:700,fontSize:14,marginBottom:12}}>Alertes stock</div>
      <div className="tbl-wrap"><table>
        <thead><tr><th>Réf.</th><th>Désignation</th><th>Stock dispo</th><th>Stock mini</th><th>Niveau</th></tr></thead>
        <tbody>{alerts.map(s=>{const lv=stLevel(s.dispo,s.mini);return<tr key={s.articleId}>
          <td className="mono">{s.art.ref}</td><td>{s.art.designation}</td>
          <td style={{fontWeight:700}}>{s.dispo}</td><td>{s.mini}</td>
          <td><span className={`badge ${lv.cls}`}>{lv.lbl}</span></td>
        </tr>;})}
        </tbody>
      </table>
      {alerts.length===0&&<div className="empty"><div className="empty-ico">✅</div>Aucune alerte</div>}
      </div>
    </>}
    {tab==="etat"&&<div className="tbl-wrap"><table>
      <thead><tr><th>Réf.</th><th>Désignation</th><th>Classe</th><th>Disponible</th><th>Minimum</th><th>Niveau</th></tr></thead>
      <tbody>{swa.map(s=>{const lv=stLevel(s.dispo,s.mini);return<tr key={s.articleId}>
        <td className="mono">{s.art.ref}</td><td>{s.art.designation}</td>
        <td><span className="badge bgr">{s.art.classe}</span></td>
        <td style={{fontWeight:700,color:s.dispo===0?"var(--red-text)":s.dispo<=s.mini?"var(--yellow-text)":"var(--green-text)"}}>{s.dispo}</td>
        <td>{s.mini}</td>
        <td><span className={`badge ${lv.cls}`}>{lv.lbl}</span></td>
      </tr>;})}
      </tbody></table>
    </div>}
    {tab==="historique"&&<div className="tbl-wrap"><table>
      <thead><tr><th>Date</th><th>Article</th><th>Type</th><th>Qté</th><th>Observation</th><th>Réf. dem.</th></tr></thead>
      <tbody>{[...mouvements].reverse().map(m=>{const a=articles.find(x=>x.id===m.articleId);return<tr key={m.id}>
        <td>{fmtDate(m.date)}</td><td>{a?.designation||m.articleId}</td>
        <td>{m.type==="entree"?<span className="badge bg">↑ Entrée</span>:m.type==="sortie"?<span className="badge br">↓ Sortie</span>:<span className="badge bb">⟳ Ajust.</span>}</td>
        <td style={{fontWeight:700}}>{m.qte}</td>
        <td style={{color:"var(--text2)"}}>{m.obs||"—"}</td>
        <td>{m.demRef?<span className="mono" style={{color:"var(--accent)"}}>{m.demRef}</span>:"—"}</td>
      </tr>;})}
      </tbody></table>
      {mouvements.length===0&&<div className="empty"><div className="empty-ico">📈</div>Aucun mouvement</div>}
    </div>}
  </div>;
}

// ── PAGE UTILISATEURS ──────────────────────────
function PUtilisateurs({currentUser,users,setUsers,add}){
  const[sm,setSm]=useState(false),[eu,setEu]=useState(null);
  const[form,setForm]=useState({nom:"",prenom:"",email:"",fonction:"",ref:"",role:"user",categories:[],actif:true,password:""});
  const[errors,setErrors]=useState({});
  const openN=()=>{setEu(null);setForm({nom:"",prenom:"",email:"",fonction:"",ref:"",role:"user",categories:[],actif:true,password:""});setErrors({});setSm(true);};
  const openE=u=>{setEu(u);setForm({...u,password:""});setErrors({});setSm(true);};
  const save=()=>{
    const e={};if(!form.prenom)e.prenom="Requis";if(!form.nom)e.nom="Requis";
    if(!form.email)e.email="Requis";else if(users.find(u=>u.email===form.email&&u.id!==eu?.id))e.email="Email utilisé";
    if(!eu&&!form.password)e.password="Requis";setErrors(e);if(Object.keys(e).length)return;
    const cats=form.role==="admin"?["CAT1","CAT2","CAT3","CAT4"]:form.categories;
    if(eu)setUsers(p=>p.map(u=>u.id===eu.id?{...u,...form,categories:cats,password:form.password||u.password}:u));
    else setUsers(p=>[...p,{...form,id:genId(),categories:cats}]);
    add(eu?"Utilisateur modifié.":"Utilisateur créé.","success");setSm(false);
  };
  const togC=c=>setForm(p=>({...p,categories:p.categories.includes(c)?p.categories.filter(x=>x!==c):[...p.categories,c]}));
  const tog=id=>{if(id===currentUser.id){add("Impossible de désactiver votre compte.","error");return;}setUsers(p=>p.map(u=>u.id===id?{...u,actif:!u.actif}:u));};
  const rPwd=u=>{setUsers(p=>p.map(x=>x.id===u.id?{...x,password:"password123"}:x));add(`MDP de ${u.prenom} ${u.nom} → "password123"`,"info");};
  return <div>
    <div className="sh"><div/><button className="btn btn-p" onClick={openN}>+ Ajouter utilisateur</button></div>
    <div className="tbl-wrap"><table>
      <thead><tr><th>Nom</th><th>Email</th><th>Fonction</th><th>Rôle</th><th>Catégories</th><th>Statut</th><th>Actions</th></tr></thead>
      <tbody>{users.map(u=><tr key={u.id}>
        <td style={{fontWeight:500}}>{u.prenom} {u.nom}</td>
        <td style={{color:"var(--text2)"}}>{u.email}</td>
        <td style={{color:"var(--text2)"}}>{u.fonction}</td>
        <td><span className={`badge ${u.role==="admin"?"bp":"bb"}`}>{u.role==="admin"?"Admin":"Utilisateur"}</span></td>
        <td><div style={{display:"flex",gap:3,flexWrap:"wrap"}}>{u.categories.map(c=><span key={c} className="badge bgr" style={{fontSize:10}}>{CATS.find(x=>x.id===c)?.label||c}</span>)}</div></td>
        <td><span className={`badge ${u.actif?"bg":"br"}`}>{u.actif?"Actif":"Inactif"}</span></td>
        <td><div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
          <button className="btn btn-ol btn-sm" onClick={()=>openE(u)}>Modifier</button>
          <button className="btn btn-del btn-sm" onClick={()=>tog(u.id)}>{u.actif?"Désactiver":"Activer"}</button>
          <button className="btn btn-s btn-sm" onClick={()=>rPwd(u)}>Réinit. MDP</button>
        </div></td>
      </tr>)}</tbody>
    </table></div>
    <Modal open={sm} onClose={()=>setSm(false)} title={eu?"Modifier utilisateur":"Nouvel utilisateur"}
      footer={<><button className="btn btn-s" onClick={()=>setSm(false)}>Annuler</button><button className="btn btn-p" onClick={save}>Enregistrer</button></>}>
      <div className="f2">
        <div className="fg"><label className="flbl">Prénom *</label><input className="fc" value={form.prenom} onChange={e=>setForm(p=>({...p,prenom:e.target.value}))}/>{errors.prenom&&<div className="ferr">{errors.prenom}</div>}</div>
        <div className="fg"><label className="flbl">Nom *</label><input className="fc" value={form.nom} onChange={e=>setForm(p=>({...p,nom:e.target.value}))}/>{errors.nom&&<div className="ferr">{errors.nom}</div>}</div>
      </div>
      <div className="fg"><label className="flbl">Email *</label><input type="email" className="fc" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))}/>{errors.email&&<div className="ferr">{errors.email}</div>}</div>
      <div className="f2">
        <div className="fg"><label className="flbl">Fonction</label><input className="fc" value={form.fonction} onChange={e=>setForm(p=>({...p,fonction:e.target.value}))}/></div>
        <div className="fg"><label className="flbl">Réf. employé</label><input className="fc" value={form.ref} onChange={e=>setForm(p=>({...p,ref:e.target.value}))}/></div>
      </div>
      <div className="f2">
        <div className="fg"><label className="flbl">Rôle</label><select className="fc" value={form.role} onChange={e=>setForm(p=>({...p,role:e.target.value}))}><option value="user">Utilisateur</option><option value="admin">Admin</option></select></div>
        <div className="fg"><label className="flbl">{eu?"Nouveau MDP (optionnel)":"Mot de passe *"}</label><input type="password" className="fc" value={form.password} onChange={e=>setForm(p=>({...p,password:e.target.value}))}/>{errors.password&&<div className="ferr">{errors.password}</div>}</div>
      </div>
      {form.role==="user"&&<div className="fg"><label className="flbl">Catégories autorisées</label>
        <div style={{display:"flex",gap:7,flexWrap:"wrap",marginTop:4}}>
          {CATS.map(c=><button key={c.id} type="button" className={`btn btn-sm ${form.categories.includes(c.id)?"btn-p":"btn-s"}`} onClick={()=>togC(c.id)}>{c.label}</button>)}
        </div>
      </div>}
    </Modal>
  </div>;
}

// ── PAGE EXPORT ────────────────────────────────
function PExport({demandes,users,articles,mouvements}){
  const[dD,setDD]=useState(""),[dF,setDF]=useState(""),[fu,setFu]=useState("all"),[fa,setFa]=useState("all");
  const expDemandes = () => {
    const rows=[];
    demandes.forEach(d=>{
      if(dD&&d.date<dD)return;if(dF&&d.date>dF)return;if(fu!=="all"&&d.userId!==fu)return;
      const u=users.find(x=>x.id===d.userId);
      d.lignes.forEach(l=>{if(fa!=="all"&&l.articleId!==fa)return;
        rows.push([d.numero,fmtDate(d.date),u?`${u.prenom} ${u.nom}`:"",u?.fonction||"",l.ref,l.designation,l.classe,l.categorieId,l.unite,l.qte,l.qteRecue??0,l.obs||"",d.statut]);
      });
    });
    if(!rows.length){alert("Aucune donnée.");return;}
    const h=["N° Demande","Date","Demandeur","Fonction","Réf.","Désignation","Classe","Catégorie","Unité","Qté dem.","Qté reçue","Observation","Statut"];
    const csv=[h,...rows].map(r=>r.map(v=>`"${v}"`).join(",")).join("\n");
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"}));a.download=`export_${today()}.csv`;a.click();
  };

  //code vaovao Export
    const expEntrees = () => {
  const rows = [];

  mouvements.forEach((m) => {
    if (m.type !== "entree") return;
    if (dD && m.date < dD) return;
    if (dF && m.date > dF) return;
    if (fa !== "all" && m.articleId !== fa) return;

    const a = articles.find((x) => x.id === m.articleId);

    rows.push([
      fmtDate(m.date),
      a?.ref || "",
      a?.designation || "",
      a?.classe || "",
      a?.categorie || "",
      a?.unite || "",
      m.qte ?? 0,
      m.obs || "",
      m.demRef || "",
      "Entrée"
    ]);
  });

  if (!rows.length) {
    alert("Aucune entrée à exporter.");
    return;
  }

  const h = [
    "Date",
    "Réf.",
    "Désignation",
    "Classe",
    "Catégorie",
    "Unité",
    "Quantité",
    "Observation",
    "Réf. demande",
    "Type"
  ];

  const csv = [h, ...rows]
    .map((r) => r.map((v) => `"${v}"`).join(","))
    .join("\n");

  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })
  );
  a.download = `export_entrees_${today()}.csv`;
  a.click();
};

  return <div>
    <div className="card">
      <div style={{fontWeight:700,fontSize:14,marginBottom:14}}>Filtres d'export</div>
      <div className="f2">
        <div className="fg"><label className="flbl">Date début</label><input type="date" className="fc" value={dD} onChange={e=>setDD(e.target.value)}/></div>
        <div className="fg"><label className="flbl">Date fin</label><input type="date" className="fc" value={dF} onChange={e=>setDF(e.target.value)}/></div>
        <div className="fg"><label className="flbl">Utilisateur</label><select className="fc" value={fu} onChange={e=>setFu(e.target.value)}><option value="all">Tous</option>{users.map(u=><option key={u.id} value={u.id}>{u.prenom} {u.nom}</option>)}</select></div>
        <div className="fg"><label className="flbl">Article</label><select className="fc" value={fa} onChange={e=>setFa(e.target.value)}><option value="all">Tous</option>{articles.map(a=><option key={a.id} value={a.id}>{a.ref} — {a.designation}</option>)}</select></div>
      </div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
  <button className="btn btn-ok" onClick={expDemandes}>
    Exporter demandes / sorties
  </button>

  <button className="btn btn-s" onClick={expEntrees}>
    Exporter entrées
  </button>
</div>
    </div>
  </div>;
}

// ── PAGE PASSWORD ──────────────────────────────
function PPassword({user,users,setUsers,add}){
  const[form,setForm]=useState({old:"",n1:"",n2:""}),[errors,setErrors]=useState({});
  const save=()=>{
    const e={},cur=users.find(u=>u.id===user.id);
    if(!form.old)e.old="Requis";else if(form.old!==cur.password)e.old="Mot de passe actuel incorrect";
    if(!form.n1)e.n1="Requis";else if(form.n1.length<6)e.n1="Minimum 6 caractères";
    if(form.n1!==form.n2)e.n2="Ne correspond pas";setErrors(e);if(Object.keys(e).length)return;
    setUsers(p=>p.map(u=>u.id===user.id?{...u,password:form.n1}:u));user.password=form.n1;
    setForm({old:"",n1:"",n2:""});add("Mot de passe modifié.","success");
  };
  return <div style={{maxWidth:440}}>
    <div className="card">
      <div style={{fontWeight:700,fontSize:14,marginBottom:16}}>Changer le mot de passe</div>
      <div className="fg"><label className="flbl">Ancien mot de passe</label><input type="password" className="fc" value={form.old} onChange={e=>setForm(p=>({...p,old:e.target.value}))}/>{errors.old&&<div className="ferr">{errors.old}</div>}</div>
      <div className="fg"><label className="flbl">Nouveau mot de passe</label><input type="password" className="fc" value={form.n1} onChange={e=>setForm(p=>({...p,n1:e.target.value}))}/>{errors.n1&&<div className="ferr">{errors.n1}</div>}</div>
      <div className="fg"><label className="flbl">Confirmation</label><input type="password" className="fc" value={form.n2} onChange={e=>setForm(p=>({...p,n2:e.target.value}))}/>{errors.n2&&<div className="ferr">{errors.n2}</div>}</div>
      <button className="btn btn-p" style={{width:"100%",justifyContent:"center"}} onClick={save}>Modifier le mot de passe</button>
    </div>
  </div>;
}

// ── APP ROOT ───────────────────────────────────
const TITLES={accueil:"Accueil",dashboard:"Tableau de bord",demandes:"Gestion des demandes","nouvelle-demande":"Ajouter une demande",articles:"Gestion des articles",stock:"Gestion du stock",utilisateurs:"Gestion des utilisateurs",export:"Export des données",password:"Changer le mot de passe"};

export default function App(){
  const[dark,setDark]=useState(false),[user,setUser]=useState(null),[page,setPage]=useState("accueil"),[editId,setEditId]=useState(null);
  const{ts,add,rm}=useToast();
  const[users,setUsers]=useState(INIT_USERS),[articles,setArticles]=useState(INIT_ARTS);
  const[demandes,setDemandes]=useState(INIT_DEM),[stock,setStock]=useState(INIT_STOCK),[mouvements,setMouvements]=useState(INIT_MVT);
  const cu=user?users.find(u=>u.id===user.id)||user:null;
  const pending=demandes.filter(d=>d.statut==="en_attente").length;
  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);
  const goPage=p=>{setPage(p);if(p!=="nouvelle-demande")setEditId(null);};
  if(!user)return<><AppStyles/><Login onLogin={u=>{setUser(u);setPage("accueil");}} dark={dark}/><Toasts ts={ts} rm={rm}/></>;
  const P={user:cu,users,articles,demandes,stock,mouvements,setUsers,setArticles,setDemandes,setStock,setMouvements,add,setPage:goPage,editId,setEditId,currentUser:cu};
  const render=()=>{switch(page){
    case"accueil":return<PAccueil {...P}/>;case"dashboard":return<PDashboard {...P}/>;
    case"demandes":return<PDemandes {...P}/>;case"nouvelle-demande":return<PNouvelleDemande {...P}/>;
    case"articles":return<PArticles {...P}/>;case"stock":return<PStock {...P}/>;
    case"utilisateurs":return<PUtilisateurs {...P}/>;case"export":return<PExport {...P}/>;
    case"password":return<PPassword {...P}/>;default:return<PAccueil {...P}/>;
  }};
  return<>
    <AppStyles/>
    <div className="app">
      <Sidebar user={cu} page={page} setPage={goPage} pending={pending} onLogout={()=>{setUser(null);setPage("accueil");}}/>
      <div className="main">
        <Topbar user={cu} title={TITLES[page]||""}/>
        <div className="page">{render()}</div>
      </div>
    </div>
    <Toasts ts={ts} rm={rm}/>
  </>;
}
