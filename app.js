const SURL='https://gffzskbxjzgewztjhncz.supabase.co';
const SKEY='sb_publishable_agTW0NWNmrewQJZuOGV6Lw_llciY6Yw';
let _DB=null;


const $=id=>document.getElementById(id);
const M=[{id:1,n:'Sophie',i:1200,p:8},{id:2,n:'Mohammed',i:1800,p:9},{id:3,n:'Lisa',i:2100,p:9},{id:4,n:'Ravi',i:2300,p:10},{id:5,n:'Emma',i:2800,p:10},{id:6,n:'Pieter',i:3400,p:11},{id:7,n:'Yasmine',i:4200,p:11},{id:8,n:'Jan',i:5800,p:12}];
const SH_DATA=[
{n:'Ekoplaza',c:'voeding',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,w:'https://www.ekoplaza.nl'},
{n:'Odin',c:'voeding',t:'cooperative',s:'hybrid',bio:5,fair:4,sust:4,lo:4,w:'https://www.odin.nl'},
{n:'Marqt',c:'voeding',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:5,w:'https://www.marqt.com'},
{n:'Pieter Pot',c:'voeding',t:'steward',s:'online',bio:4,fair:4,sust:5,lo:3,w:'https://www.pieterpot.nl'},
{n:"Tony's Chocolonely",c:'voeding',t:'steward',s:'online',bio:3,fair:5,sust:4,lo:1,w:'https://www.tonyschocolonely.com'},
{n:'De Vegetarische Slager',c:'voeding',t:'steward',s:'hybrid',bio:4,fair:4,sust:5,lo:3,w:'https://www.devegetarischeslager.nl'},
{n:'Moyee Coffee',c:'voeding',t:'steward',s:'online',bio:4,fair:5,sust:4,lo:2,w:'https://www.moyeecoffee.com'},
{n:'Rechtstreex',c:'voeding',t:'steward',s:'hybrid',bio:4,fair:5,sust:5,lo:5,w:'https://www.rechtstreex.nl'},
{n:'Boerschappen',c:'voeding',t:'steward',s:'online',bio:4,fair:5,sust:5,lo:5,w:'https://www.boerschappen.nl'},
{n:'Bioplanet',c:'voeding',t:'retailer',s:'hybrid',bio:5,fair:4,sust:4,lo:3,w:'https://www.bioplanet.nl'},
{n:'Udea/Ekomarkt',c:'voeding',t:'cooperative',s:'hybrid',bio:5,fair:4,sust:5,lo:4,w:'https://www.udea.nl'},
{n:'Zonnatura',c:'voeding',t:'steward',s:'hybrid',bio:5,fair:4,sust:4,lo:3,w:'https://www.zonnatura.nl'},
{n:'Mud Jeans',c:'kleding',t:'steward',s:'online',bio:4,fair:5,sust:5,lo:2,w:'https://www.mudjeans.eu'},
{n:'Nudie Jeans',c:'kleding',t:'steward',s:'hybrid',bio:4,fair:5,sust:5,lo:2,w:'https://www.nudiejeans.com'},
{n:'Kuyichi',c:'kleding',t:'steward',s:'online',bio:4,fair:5,sust:5,lo:2,w:'https://www.kuyichi.com'},
{n:'Patagonia',c:'kleding',t:'steward',s:'hybrid',bio:4,fair:4,sust:5,lo:1,w:'https://eu.patagonia.com/nl'},
{n:'Organic Basics',c:'kleding',t:'steward',s:'online',bio:5,fair:5,sust:5,lo:1,w:'https://www.organicbasics.com'},
{n:'Armed Angels',c:'kleding',t:'steward',s:'online',bio:5,fair:5,sust:5,lo:1,w:'https://www.armedangels.com'},
{n:'Fairphone',c:'tech',t:'steward',s:'online',bio:null,fair:5,sust:5,lo:2,w:'https://www.fairphone.com'},
{n:'Leapp',c:'tech',t:'retailer',s:'hybrid',bio:null,fair:3,sust:5,lo:3,w:'https://www.leapp.nl'},
{n:'Back Market',c:'tech',t:'retailer',s:'online',bio:null,fair:3,sust:5,lo:1,w:'https://www.backmarket.nl'},
{n:'Renew Electronics',c:'witgoed',t:'retailer',s:'online',bio:null,fair:3,sust:5,lo:3,w:'https://www.renewelectronics.nl'},
{n:'Repair Café NL',c:'witgoed',t:'steward',s:'physical',bio:null,fair:5,sust:5,lo:5,w:'https://repaircafe.org/nl'},
{n:'Seepje',c:'verzorging',t:'steward',s:'online',bio:5,fair:4,sust:5,lo:2,w:'https://www.seepje.com'},
{n:'Weleda',c:'verzorging',t:'steward',s:'hybrid',bio:5,fair:4,sust:5,lo:2,w:'https://www.weleda.nl'},
{n:"Dr. Bronner's",c:'verzorging',t:'steward',s:'online',bio:5,fair:5,sust:5,lo:1,w:'https://www.drbronner.nl'},
{n:'Landwinkel.nl',c:'markt',t:'steward',s:'hybrid',bio:4,fair:5,sust:5,lo:5,w:'https://www.landwinkel.nl'},
{n:'Boerenmarkt.nl',c:'markt',t:'steward',s:'physical',bio:4,fair:5,sust:5,lo:5,w:'https://www.boerenmarkt.nl'},
{n:'Herenboeren',c:'markt',t:'cooperative',s:'physical',bio:5,fair:5,sust:5,lo:5,w:'https://www.herenboeren.nl'},
{n:'Triodos Bank',c:'financien',t:'steward',s:'online',bio:null,fair:5,sust:5,lo:4,w:'https://www.triodos.nl'},
{n:'ASN Bank',c:'financien',t:'steward',s:'online',bio:null,fair:5,sust:5,lo:4,w:'https://www.asnbank.nl'},
{n:'Swapfiets',c:'mobiliteit',t:'steward',s:'physical',bio:null,fair:4,sust:4,lo:5,w:'https://www.swapfiets.nl'},
{n:'Vandebron',c:'energie',t:'steward',s:'online',bio:null,fair:5,sust:5,lo:4,w:'https://www.vandebron.nl'},
{n:'Buurtzorg',c:'zorg',t:'steward',s:'physical',bio:null,fair:5,sust:5,lo:5,w:'https://www.buurtzorg.com'},
{n:'Tony\'s Chocolonely',c:'voeding',t:'steward',s:'online',bio:3,fair:5,sust:4,lo:1,w:'https://www.tonyschocolonely.com'},
{n:'De Groene Weg',c:'voeding',t:'cooperative',s:'physical',bio:5,fair:4,sust:4,lo:4,w:'https://www.degroeneweg.nl'},
{n:'Rewear',c:'kleding',t:'retailer',s:'physical',bio:null,fair:3,sust:5,lo:4,w:'https://www.rewear.nl'},
{n:'Sympany',c:'kleding',t:'steward',s:'physical',bio:null,fair:4,sust:5,lo:4,w:'https://www.sympany.nl'},
{n:'Refurbed',c:'tech',t:'retailer',s:'online',bio:null,fair:3,sust:5,lo:2,w:'https://www.refurbed.nl'},
{n:'Closing the Loop',c:'tech',t:'steward',s:'online',bio:null,fair:5,sust:5,lo:2,w:'https://www.closingtheloop.eu'},
{n:'De Witgoedboer',c:'witgoed',t:'retailer',s:'physical',bio:null,fair:3,sust:4,lo:5,w:'https://www.dewitgoedboer.nl'},
{n:'Plukk',c:'verzorging',t:'steward',s:'online',bio:4,fair:4,sust:5,lo:3,w:'https://www.plukk.nl'},
{n:'Dr. Bronner\'s',c:'verzorging',t:'steward',s:'online',bio:5,fair:5,sust:5,lo:1,w:'https://www.drbronner.nl'},
{n:'Bioboerderijen.nl',c:'markt',t:'steward',s:'hybrid',bio:5,fair:5,sust:5,lo:5,w:'https://www.bioboerderijen.nl'},
{n:'Oikocredit',c:'financien',t:'cooperative',s:'online',bio:null,fair:5,sust:5,lo:2,w:'https://www.oikocredit.nl'},
{n:'Greenwheels',c:'mobiliteit',t:'steward',s:'physical',bio:null,fair:4,sust:5,lo:5,w:'https://www.greenwheels.com'},
{n:'Greenchoice',c:'energie',t:'steward',s:'online',bio:null,fair:4,sust:5,lo:3,w:'https://www.greenchoice.nl'},
{n:'Powerpeers',c:'energie',t:'steward',s:'online',bio:null,fair:5,sust:5,lo:5,w:'https://www.powerpeers.nl'},
{n:'Urgenda',c:'vrije_tijd',t:'steward',s:'online',bio:null,fair:5,sust:5,lo:5,w:'https://www.urgenda.nl'},
{n:'Natuurmonumenten',c:'vrije_tijd',t:'cooperative',s:'physical',bio:null,fair:5,sust:5,lo:5,w:'https://www.natuurmonumenten.nl'},
{n:'Peerby',c:'wonen',t:'steward',s:'online',bio:null,fair:5,sust:5,lo:5,w:'https://www.peerby.com'},
{n:'Weaver Green',c:'wonen',t:'steward',s:'online',bio:null,fair:4,sust:5,lo:1,w:'https://www.weavergreen.com'},
{n:'Naiff Care',c:'verzorging',t:'steward',s:'hybrid',bio:4,fair:4,sust:4,lo:4,w:'https://www.naif.nl'},
{n:'Faith in Nature',c:'verzorging',t:'steward',s:'online',bio:5,fair:4,sust:5,lo:1,w:'https://www.faithinnature.co.uk'}
// BIO
,{n:'DOYY',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Eindhoven',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/eindhoven/doyy'}
,{n:'Brasserie de Lantaern',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Maassluis',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/maassluis/brasserie-de-lantaern'}
,{n:'Sfeerlijk',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Sprang Capelle',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/sprang-capelle/sfeerlijk'}
,{n:'Sjmaak',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Geleen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/geleen/sjmaak'}
,{n:'Het Graauwe Paard',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Oudebildtzijl',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/oudebildtzijl/het-graauwe-paard'}
,{n:'Martha-Zaras',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Zandvoort',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/zandvoort/martha-zaras'}
,{n:'Ten Cate',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Emmen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/emmen/ten-cate'}
,{n:'Bistro in den Koning',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Waterlandkerkje',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/waterlandkerkje/bistro-in-den-koning'}
,{n:'De Drie Turven',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Drachten',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/drachten/de-drie-turven'}
,{n:'Downeys',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Amersfoort',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/amersfoort/downey-s'}
,{n:'De Arend',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Winssen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/winssen/de-arend'}
,{n:'Queen of Sheba',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Amsterdam',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/amsterdam/queen-of-sheba'}
,{n:'The Booster',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Beilen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/beilen/the-booster'}
,{n:'GUIDOS | De Burg',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Noord Scharwoude',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/noord-scharwoude/guido-s-de-burg'}
,{n:'Brasserie UIT',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Rijssen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/rijssen/brasserie-uit'}
,{n:'Op de Boom',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Koningsbosch',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/koningsbosch/op-de-boom'}
,{n:'Hugos Bistrobar',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Sint Oedenrode',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/sint-oedenrode/hugo-s-bistrobar'}
,{n:'Vinck',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Geesteren Ov',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/geesteren-ov/vinck'}
,{n:'Alles met Liefde',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Middenbeemster',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/middenbeemster/alles-met-liefde'}
,{n:'Lo Stivale',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Groningen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/groningen/lo-stivale'}
,{n:'Danyel',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Maastricht',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/maastricht/danyel-maastricht'}
,{n:'Lovely Local',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Enschede',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/enschede/lovely-local'}
,{n:'Kale & de Bril',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Goes',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/goes/kale-de-bril'}
,{n:'t KoaikersHuus',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Buren Fr',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/buren-fr/t-koaikershuus'}
,{n:'De Eerste Aanleg',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Nieuwkoop',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/nieuwkoop/de-eerste-aanleg'}
,{n:'Restaurant RED',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Heythuysen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/heythuysen/restaurant-red'}
,{n:'Picknickers',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Terherne',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/terherne/picknickers'}
,{n:'Wijnbar Vino',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Oud Beijerland',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/oud-beijerland/wijnbar-vino'}
,{n:'@Zeetra de Molenhoek',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Kamperland',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/kamperland/zeetra-de-molenhoek'}
,{n:'De Zwarte Haan',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Sint Jacobiparochie',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/sint-jacobiparochie/de-zwarte-haan'}
,{n:'Pomerol',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Landgraaf',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/landgraaf/pomerol'}
,{n:'Hof van Herstal',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Echt',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/echt/hof-van-herstal'}
,{n:'Unia 12',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Leeuwarden',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/leeuwarden/unia-12'}
,{n:'Sjefs Table',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Rijen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/rijen/sjef-s-table'}
,{n:'Uijttewaal',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Breda',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/breda/uijttewaal'}
,{n:'De Provenier',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Schiedam',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/schiedam/de-provenier'}
,{n:'Lokate',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Wijhe',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/wijhe/lokate'}
,{n:'Noderstraun',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Schiermonnikoog',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/schiermonnikoog/noderstraun'}
,{n:'Infini',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Wahlwiller',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/wahlwiller/infini'}
,{n:'Taboe',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Zwolle',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/zwolle/taboe'}
,{n:'Bib GourmandLe Vieux Jean',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Delft',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/delft/le-vieux-jean'}
,{n:'The Old Bakery',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Bergen Op Zoom',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/bergen-op-zoom/the-old-bakery'}
,{n:'Caspar',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Arnhem',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/arnhem/caspar'}
,{n:'één MichelinsterLatour1653',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Noordwijk Aan Zee',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/noordwijk-aan-zee/latour'}
,{n:'Ritos',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Den Haag',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/den-haag/ritos'}
,{n:'De Hooghei',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Berlicum Nb',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/berlicum-nb/de-hooghei'}
,{n:'Colori',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Grave',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/grave/colori'}
,{n:'één MichelinsterDa Vinci16,524',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Maasbracht',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/maasbracht/da-vinci'}
,{n:'Gasterij Zuidbarge',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Emmen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/emmen/gasterij-zuidbarge'}
,{n:'The Bourbon Room',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Bergen Noord Holland',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/bergen-noord-holland/the-bourbon-room'}
,{n:'Os en Peper',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Zwolle',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/zwolle/os-en-peper'}
,{n:'Enya',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Maarssen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/maarssen/enya'}
,{n:'één MichelinsterFletcher | De Kromme Dissel52',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Heelsum',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/heelsum/fletcher-de-kromme-dissel'}
,{n:'Tante Blanche',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Brummen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/brummen/tante-blanche'}
,{n:'Bib GourmandDe Schans',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Montfoort',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/montfoort/de-schans'}
,{n:'Hafiza',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Nijmegen',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/nijmegen/hafiza'}
,{n:'één MichelinsterApicius',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Castricum',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/castricum/apicius'}
,{n:'Anas Lams Dis',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Utrecht',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/utrecht/ana-s-lams-dis'}
,{n:'Barrevoets',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Leeuwarden',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/leeuwarden/barrevoets'}
,{n:'De Heerlijke Huiskamer',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Ambt Delden',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/ambt-delden/de-heerlijke-huiskamer'}
,{n:'Stadscafé de Tapperij',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Elburg',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/elburg/stadscafe-de-tapperij'}
,{n:'De Molenaar',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Onderdendam',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/onderdendam/de-molenaar'}
,{n:'Brasserie AanDeel',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Emmeloord',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/emmeloord/brasserie-aandeel'}
,{n:'Bib GourmandDe Watergeus',c:'horeca',t:'retailer',s:'physical',bio:5,fair:4,sust:4,lo:4,p:'Noorden',d:'biologisch restaurant eten',certs:['biologisch'],w:'https://www.eet.nu/noorden/de-watergeus'}
// VEGAN
,{n:'Neighbours kitchen',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Almere',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'The black cockatoo',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Almere',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Bindi Café',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amersfoort',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Rozey',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amersfoort',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Abu Amr Koshari',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Bloem eten & drinken',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Bonboon',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Café de Ceuvel',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Flower burger',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Café Gilde',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Have a roll',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Hearth',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Kitchen Impossible',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Koffie ende koeck',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Lait de Choco',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Little Plant Pantry',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Lowlander',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Luminair',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Madre',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Margo’s',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Meatless District',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'The Meets',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Mediamatic',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Men impossible',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'MKZ',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Morris & Bella',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Mr Watson',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'The Old Soul',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Oliver Green',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Robin Food',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Rose & Vanilla',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Saint-Jean',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Soil',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Spirit',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Sue',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'TerraZen Centre',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Trevi’s',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Vegan Junk Food Bar',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Vegan sushi bar',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Veganees',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Wrap Lab',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Amsterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'FLFL',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Arnhem',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Konijnenvoer',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Arnhem',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Puur Sahn',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Berg en Dal',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Loff',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Breda',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Black & White kafe',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Breda',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Den Bosch',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Breda',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'FRET',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Breda',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Pollevie',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Breda',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'FOAM',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Den Haag',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Hagedis',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Den Haag',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'PLENTY',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Den Haag',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Vegane glorie',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Den Haag',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Veggies on fire',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Den Haag',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Hotel Gaia',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Deventer',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Rebel Rebel',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Dordrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Jungle',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Eindhoven',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Foodbar RAUW',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Enschede',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Miss Nice Banana',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Gouda',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Curcuma',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Gouda',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Achterwerk',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Groningen',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Blabla',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Groningen',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Fankaasoo',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Groningen',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Mahalo',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Groningen',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Smaakaron',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Groningen',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'SLA (I Love Sla)',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Groningen',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'New Vegas',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Haarlem',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Mama Gaia',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Haarlem',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Klein Geluk',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Heemskerk',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Hoek van Holland',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Heemskerk',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Pele Surf Shack',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Heemskerk',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Leeuwarden',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Heemskerk',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Dr. Plant',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Heemskerk',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Lab071',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Leiden',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Logica',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Leiden',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Maastricht',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Leiden',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Avantgarde',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Leiden',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Soup Bros',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Leiden',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Bar Verde',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Leiden',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Bhalu',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Nijmegen',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Tati',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Nijmegen',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Aloha bar',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Rotterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Backyard',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Rotterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Copperbranch',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Rotterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Dumbo',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Rotterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Gare du Nord',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Rotterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Happy food and health',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Rotterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Heavenly Cupcakes',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Rotterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Leaf',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Rotterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Sharp Sharp',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Rotterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Vegan pizzabar',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Rotterdam',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Groenten van Roos',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Sittard',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Sint Geertruid',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Sittard',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Breakaway',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Sittard',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Texel, Den Burg',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Sittard',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Wit-lof Foodbar',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Sittard',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Broei',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Gys',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Kasvio',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Koffiebar en vegan bakkerij Kluts',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Last Vegas',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Le Jardin',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Life’s a peach',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Oproer',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Syr',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Vegitalian',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Warmoes',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Werkendam',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Utrecht',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
,{n:'Ministerie van geluk',c:'horeca',t:'retailer',s:'physical',bio:4,fair:4,sust:5,lo:5,p:'Zoetermeer',d:'vegan restaurant eten',certs:['vegan'],w:'https://www.eet.nu'}
// STEWARD
,{n:'Amada Zorgcollectief',c:'zorg',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned zorg'}
,{n:'BuurtzorgT',c:'zorg',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned zorg'}
,{n:'Careibu',c:'zorg',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned zorg'}
,{n:'LTP Psychologen',c:'zorg',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned zorg'}
,{n:'De Biesterhof',c:'markt',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned markt'}
,{n:'De Patrijs',c:'markt',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned markt'}
,{n:'Lenteland',c:'markt',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned markt'}
,{n:'Albron',c:'horeca',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned horeca'}
,{n:'Blooming',c:'horeca',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned horeca'}
,{n:'Brownies & Downies',c:'horeca',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned horeca'}
,{n:'Coffeecompany',c:'horeca',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned horeca'}
,{n:'Hotel Casa',c:'horeca',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned horeca'}
,{n:'Hutten',c:'horeca',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned horeca'}
,{n:'VDR Bouwgroep',c:'bouw',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned bouw'}
,{n:'TBI',c:'bouw',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned bouw'}
,{n:'Nederhout',c:'bouw',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned bouw'}
,{n:'ECOBLOQ',c:'bouw',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned bouw'}
,{n:'Biosphere Solar',c:'energie',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned energie'}
,{n:'Alkemio',c:'tech',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned tech'}
,{n:'Voys',c:'tech',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned tech'}
,{n:'Enviu',c:'diensten',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned diensten'}
,{n:'Generous Minds',c:'diensten',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned diensten'}
,{n:'Berenschot',c:'diensten',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned diensten'}
,{n:'Monuta',c:'diensten',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned diensten'}
,{n:'De Groene Amsterdammer',c:'media',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned media'}
,{n:'Novamedia',c:'media',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned media'}
,{n:'Vrij Nederland',c:'media',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned media'}
,{n:'Flynth',c:'financien',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned financien'}
,{n:'Efteling',c:'vrije_tijd',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned vrije_tijd'}
,{n:'BOOT Koffie',c:'voeding',t:'steward',s:'physical',bio:3,fair:4,sust:5,lo:4,certs:['steward'],d:'steward-owned voeding'}
];
const TX={wasmachine:{c:['witgoed']},droger:{c:['witgoed']},koelkast:{c:['witgoed']},ijskast:{c:['witgoed']},laptop:{c:['tech']},telefoon:{c:['tech']},smartphone:{c:['tech']},jeans:{c:['kleding']},kleding:{c:['kleding']},shampoo:{c:['verzorging']},zeep:{c:['verzorging']},wasmiddel:{c:['verzorging']},energie:{c:['energie']},fiets:{c:['mobiliteit']},bank:{c:['financien']},bouw:{c:['bouw']},zorg:{c:['zorg']},eieren:{c:['voeding','markt']},groente:{c:['voeding','markt']},spinazie:{c:['voeding','markt']},tomaat:{c:['voeding','markt']},aardappel:{c:['voeding','markt']},fruit:{c:['voeding','markt']},melk:{c:['voeding','markt']},kaas:{c:['voeding','markt']},vlees:{c:['voeding','markt']},vis:{c:['voeding','markt']},brood:{c:['voeding','markt']},pasta:{c:['voeding']},bonen:{c:['voeding','markt']},chocolade:{c:['voeding']},koffie:{c:['voeding','horeca']},wijn:{c:['voeding','horeca']},supermarkt:{c:['voeding']},boodschappen:{c:['voeding','markt']},biologisch:{c:['voeding','markt','horeca']},restaurant:{c:['horeca']},eten:{c:['horeca','voeding']},vegan:{c:['horeca']},horeca:{c:['horeca']}};
const OSC=[
['netwerk','🌐 Netwerk','#2d5a27','Contacten?','Wie ken je?'],
['wetenschap','🔬 Kennis','#1a7a6e','Kennis?','Welke kennis?'],
['vaardigheid','🎯 Talent','#5b4fa8','Vaardigheden?','Welk talent?'],
['tijd','⏳ Tijd','#c45e00','Tijd?','Hoeveel tijd?'],
['middelen','💰 Middelen','#c17f24','Middelen?','Welke middelen?'],
['xfactor','✨ X-factor','#b85450','Uniek?','Jouw bijdrage?']
];

const SC=[{id:'voeding',l:'Voeding & Drinken',e:'🥦',c:'#2d5a27'},{id:'kleding',l:'Kleding & Mode',e:'👕',c:'#1a7a6e'},{id:'tech',l:'Technologie',e:'💻',c:'#5b4fa8'},{id:'witgoed',l:'Witgoed & Elektronica',e:'🔌',c:'#c45e00'},{id:'wonen',l:'Wonen & Interieur',e:'🛋️',c:'#c17f24'},{id:'verzorging',l:'Lichaam & Verzorging',e:'🌿',c:'#2d5a27'},{id:'markt',l:'Boerenmarkt & Landwinkel',e:'🌾',c:'#c45e00'},{id:'financien',l:'Financiën',e:'💰',c:'#1a7a6e'},{id:'mobiliteit',l:'Mobiliteit',e:'🚲',c:'#5b4fa8'},{id:'energie',l:'Energie & Klimaat',e:'⚡',c:'#c17f24'},{id:'zorg',l:'Zorg & Welzijn',e:'🏥',c:'#b85450'},{id:'vrije_tijd',l:'Natuur & Vrije Tijd',e:'🎭',c:'#2d5a27'},{id:'horeca',l:'Horeca & restaurants',e:'R',c:'#c45e00'},{id:'bouw',l:'Bouw & renovatie',e:'B',c:'#888'},{id:'diensten',l:'Diensten',e:'D',c:'#5b4fa8'},{id:'media',l:'Media & educatie',e:'M',c:'#1a7a6e'}];
const CERT_BADGES={bcorp:{l:'B Corp',e:'B',c:'#2d5a27'},steward:{l:'Steward-owned',e:'S',c:'#1a7a6e'},biologisch:{l:'Biologisch',e:'Bio',c:'#2d5a27'},vegan:{l:'Vegan',e:'V',c:'#1a7a6e'},great:{l:'Uitstekend',e:'+++',c:'#2d5a27'},good:{l:'Goed',e:'++',c:'#1a7a6e'}};

const QD={invest:{c:'#2d5a27',l:'Investeren',d:'Renteloze lening aan een initiatief.',di:['Initiatief starten of versterken','Renteloze lening verstrekken','Deelnemen als betrokken geldschieter'],fi:['Geld vloeit terug naar de pot','Geen rente, wel verantwoordelijkheid']},support:{c:'#1a7a6e',l:'Ondersteunen',d:'Persoonlijk betrokken zonder voorwaarden.',di:['Persoonlijke voordracht of aanbeveling','Groei van het initiatief ondersteunen','Geen formele criteria of terugbetaling'],fi:['Gift, geen lening','Vertrouwen als basis voor de relatie']},crowd:{c:'#5b4fa8',l:'Crowdfunding',d:'Collectief een initiatief mogelijk maken.',di:['Selectie op basis van criteria','Gelijke stem voor alle bijdragers','Consent-besluitvorming over besteding'],fi:['Geld komt vrij bij haalbaarheid','Collectief beheer van de middelen']},give:{c:'#c17f24',l:'Weggeven',d:'Zuivere gift zonder verwachting.',di:['Geen verwachtingen of terugbetaling','Onpersoonlijk en breed inzetbaar','Trickledown: versterkt het systeem'],fi:['Pure gift, niets gevraagd','Versterkt het bredere ecosysteem']}};
const PS=['Idee','Actief','Afgerond'],STC={Idee:'#c17f24',Actief:'#2d5a27',Afgerond:'#6b7260'};
var currentUser=null;var projs=[];var supporters=[];var fundpot=0;var fund=[];var realMembers=[];var savedPct=null;var savedInc=null;var savedMax=null;var _mxCol=false;var _editSuppId=null;let mbrs=[...M],shops=[...SH_DATA];
var hf='Alle';let fx=false,nid=200,cws=0,cwa={},cwr=null,ks=0,ka={},km=[];

function G(p){
 ['home','sharing','caring','shopping','helping'].forEach(x=>{const s=$('p-'+x);if(s)s.classList.remove('show');const n=$('nb-'+x);if(n){n.classList.remove('on');n.style.background='';}});
 const s=$('p-'+p);if(s)s.classList.add('show');
  const C={sharing:'#2d5a27',caring:'#1a7a6e',shopping:'#c17f24',helping:'#b85450'};
  if(C[p]){const n=$('nb-'+p);if(n){n.classList.add('on');n.style.background=C[p];}}
  if(p==='sharing')CS();if(p==='helping')RH();if(p==='shopping')SH();
  $('st-s').textContent=shops.length;
}

function FS_SOLVE(L){
  // L: [{i:inkomen, f:factor 0..1, M:maximum netto bijdrage of null}]
  // Stappen 0 t/m 4 van het algoritme. Geeft {fe:[Fi], W, ok, capped:[bool]}
  const n=L.length;
  const X=L.map(function(x){return{I:Math.max(0,+x.i||0),f:Math.min(1,Math.max(0,+x.f||0)),M:(x.M===null||x.M===undefined||x.M===''||isNaN(+x.M))?null:Math.max(0,+x.M)};});
  const plain=function(ok){return{fe:X.map(function(x){return x.f;}),W:null,ok:ok,capped:X.map(function(){return false;})};};
  if(!n)return plain(true);
  const A=X.filter(function(x){return x.f>0;});
  if(!A.some(function(x){return x.M!==null;}))return plain(true);
  const maxI=Math.max.apply(null,X.map(function(x){return x.I;}));
  A.forEach(function(x){if(x.M===null)x.M=maxI;});
  const T=function(w){let s=0;for(let k=0;k<A.length;k++){s+=Math.min(A[k].f*(A[k].I-w),A[k].M);}return s;};
  const scale=1+A.reduce(function(s,x){return s+x.I+x.M;},0);
  const eps=1e-9*scale;
  const ws=A.map(function(x){return x.I-x.M/x.f;}).sort(function(a,b){return a-b;});
  const tw=ws.map(T);
  let W;
  if(tw.every(function(t){return t>=-eps;})){
    let sf=0,sfi=0;for(let k=0;k<A.length;k++){sf+=A[k].f;sfi+=A[k].f*A[k].I;}
    W=sfi/sf;
  }else{
    let p=-1;for(let k=0;k<ws.length;k++){if(tw[k]>eps)p=k;}
    if(p<0||p>=ws.length-1)return plain(false);
    const wp=ws[p],wn=ws[p+1],tp=tw[p],tn=tw[p+1];
    W=(Math.abs(tn)<=eps)?wn:(tp*wn-tn*wp)/(tp-tn);
  }
  if(!isFinite(W)||Math.abs(T(W))>1e-6*scale)return plain(false);
  const capped=[];
  const fe=X.map(function(x,j){
    if(!(x.f>0)||x.I<=W){capped[j]=false;return x.f;}
    const Mi=(x.M===null)?maxI:x.M;const v=Math.min(x.f,Mi/(x.I-W));capped[j]=v<x.f*(1-1e-12);return v;});
  return{fe:fe,W:W,ok:true,capped:capped};
}
function CS(){
  if(currentUser&&mI&&mI.value)try{localStorage.setItem('fs_inc_'+currentUser,mI.value);}catch(e){}
  const inc=+(mI&&mI.value)||0,pct=fx?(inc>0?(+(fa&&fa.value)||0)/inc:0):(+(ps&&ps.value)||0)/100;
  const mc=fx?(+(fa.value)||0):Math.round(inc*pct);
  if(!fx&&$('pl'))$('pl').textContent=(ps?ps.value:10)+'% = €'+mc.toLocaleString('nl-NL')+'/mnd';
    const myInc=savedInc!==null?savedInc:inc;const myPct=savedPct!==null?savedPct:pct;const mxe=$('mx');const liveMax=(mxe&&mxe.value!=='')?+mxe.value:null;const myMax=savedInc!==null?savedMax:liveMax;const realMbrs=realMembers.filter(function(m){return m.name&&m.name.toLowerCase()!==currentUser.toLowerCase();}).map(function(m,i){return{id:1000+i,dbId:m.id,n:m.name,i:m.income||0,p:(m.pct===null||m.pct===undefined)?10:+m.pct,mx:(m.max_bijdrage===null||m.max_bijdrage===undefined||m.max_bijdrage==='')?null:+m.max_bijdrage};});const demoMbrs=realMbrs.length>0?[]:mbrs;const all=[...demoMbrs,...realMbrs,{id:0,n:currentUser||'Jij',i:myInc,p:Number((myPct*100).toFixed(12)),me:true,mx:myMax}];const fOf=m=>m.me?myPct:(m.p!==undefined?m.p/100:0.10);const sol=FS_SOLVE(all.map(m=>({i:m.i,f:fOf(m),M:(m.mx===undefined?null:m.mx)})));const fe=sol.fe;const pool=all.reduce((s,m,k)=>s+(m.i*fe[k]),0);
  const totpct=fe.reduce((s,x)=>s+x,0);
  const wsh=totpct>0?pool/totpct:0;
  const comp=all.map((m,k)=>{const mpct=fe[k];const cn=m.i*mpct;const rc=totpct>0?mpct/totpct*pool:0;return{...m,cn,rc,nt:rc-cn,fo:fOf(m),fe:mpct,capped:sol.capped[k],nofit:!sol.ok};});
  const me=comp.find(m=>m.me)||{cn:0,rc:0,nt:0};if(!myInc){if($('tab0'))$('tab0').innerHTML='<div class="card" style="text-align:center;padding:20px;color:var(--mu);"><div style="font-size:28px;margin-bottom:8px;">💰</div><p style="font-size:13px;">Vul je inkomen in om te zien wat jij bijdraagt en ontvangt.</p><p style="font-size:12px;margin-top:6px;">Bij €0 inkomen wordt €0 ingevuld.</p></div>';return;}
  const avg=all.length?Math.round(all.reduce((s,m)=>s+m.i,0)/all.length):0;
  $('st-l').textContent=mbrs.length+1;
  $('pst').innerHTML=[{l:'Leden',v:comp.length,c:'#5b4fa8'},{l:'Totale inleg',v:'€'+pool.toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2}),c:'#1a7a6e'},{l:'Waarde 1 share (100%)',v:'€'+wsh.toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2}),c:'#2d5a27'},{l:'Gemiddeld inkomen',v:'€'+avg.toLocaleString('nl-NL'),c:'#c17f24'}].map(s=>`<div class="card" style="text-align:center;padding:8px 5px;"><div style="font-family:'Lora',serif;font-size:14px;font-weight:700;color:${s.c};">${s.v}</div><div style="font-size:9px;color:var(--mu);">${s.l}</div></div>`).join('');
  if(!document.getElementById('fs-uitleg')){$('pst').insertAdjacentHTML('afterend','<div id="fs-uitleg" style="font-size:11px;color:var(--mu);text-align:center;margin:4px 0 10px;">Jouw percentage × waarde van 1 share = wat jij ontvangt</div>');}  
  RS(me,comp,pool,avg,totpct);
}
function SF(v){fx=v;$('pr').style.display=v?'none':'block';$('fr').style.display=v?'block':'none';$('pb1').className='tb'+(v?'':' on');$('pb2').className='tb'+(v?' on':'');CS();}
function ST(i){[0,1,2].forEach(j=>{$('tab'+j).style.display=j===i?'block':'none';$('t'+j).className='tb'+(j===i?' on':'');});}
function RS(me,comp,pool,avg,totpct){
  const nt=me.nt,na=Math.abs(nt),g=nt>=0?'#2d5a27':'#888';
  $('tab0').innerHTML=`<div class="card" style="margin-bottom:10px;"><div style="text-align:center;margin-bottom:11px;"><div style="font-size:22px;margin-bottom:3px;">${nt>=0?'🌱':'💛'}</div><h2 style="font-size:14px;color:${g};">${!me.i?'Vul je inkomen in':''}</h2></div><div style="display:flex;gap:6px;margin-bottom:9px;"><div style="flex:1;border-radius:10px;padding:10px 6px;text-align:center;background:var(--cl);"><div style="font-size:9px;color:var(--mu);margin-bottom:1px;">Jij geeft</div><div style="font-family:'Lora',serif;font-size:16px;font-weight:700;color:var(--co);">↑ €${me.cn.toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2})}</div></div><div style="flex:1;border-radius:10px;padding:10px 6px;text-align:center;background:var(--gl);"><div style="font-size:9px;color:var(--mu);margin-bottom:1px;">Jij ontvangt</div><div style="font-family:'Lora',serif;font-size:16px;font-weight:700;color:var(--g);">↓ €${me.rc.toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2})}</div></div></div><div style="border-radius:10px;padding:12px;text-align:center;background:${nt>=0?'var(--gl)':'var(--cl)'};"><div style="font-size:9px;color:var(--mu);text-transform:uppercase;letter-spacing:1px;margin-bottom:2px;">Saldo</div><div style="font-family:'Lora',serif;font-size:28px;font-weight:700;color:${g};">${nt>=0?'+':'−'}€${na.toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2})}</div><div style="font-size:10px;color:var(--mu);margin-top:1px;">per maand</div></div>${me.capped?`<div style="font-size:11px;color:var(--mu);margin-top:8px;text-align:center;">Je maximum (€${me.mx.toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2})}) is bereikt. Je effectieve percentage is ${Number((me.fe*100).toFixed(2)).toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2})}% (ingevoerd: ${Number((me.fo*100).toFixed(2)).toLocaleString('nl-NL')}%).</div>`:''}${me.nofit?'<div style="font-size:11px;color:var(--co);margin-top:8px;text-align:center;">De maxima konden niet worden toegepast. Er is berekend zonder maximum.</div>':''}</div>`;
  const F2p=v=>Number(Number(v).toFixed(2)).toLocaleString('nl-NL',{maximumFractionDigits:2});
  const f2=v=>Number(v.toFixed(2)).toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2});
  const cols=['Naam','Inkomen','FreedomShares %','Maximum','Saldo','Bijdrage','Ontvangst'];
  const th=(h,i)=>`<th style="padding:4px 3px;text-align:${i?'right':'left'};font-weight:600;white-space:normal;${h==='Saldo'?'background:rgba(45,90,39,.08);':''}">${h}</th>`;
  const rows=[...comp].sort((a,b)=>a.i-b.i).map(m=>{
    const pct=m.p!==undefined?m.p:(m.me?Math.round(myPct*100):10);
    const pet=F2p(m.capped?m.fe*100:pct);
    const ing=m.capped?`<div style="font-size:9px;color:var(--mu);">ingevoerd ${F2p(pct)}%</div>`:'';
    const mx=(m.mx===null||m.mx===undefined)?'–':'€'+f2(m.mx);
    const td=(t,x)=>`<td style="text-align:right;padding:7px 3px;${x||''}">${t}</td>`;
    return `<tr style="background:${m.me?'var(--gl)':'transparent'};border-bottom:1px solid var(--br);"><td style="padding:7px 3px;font-weight:${m.me?600:400};white-space:normal;min-width:64px;">${m.n}${m.me?' ⬅':''}</td>${td('€'+m.i.toLocaleString('nl-NL'))}${td(pet+'%'+ing)}${td(mx,'color:'+((m.mx===null||m.mx===undefined)?'var(--mu)':'inherit')+';')}${td((m.nt>=0?'+':'−')+'€'+f2(Math.abs(m.nt)),'font-weight:600;background:rgba(45,90,39,.08);color:'+(m.nt>=0?'#2d5a27':'#888')+';')}${td('€'+f2(m.cn))}${td('€'+f2(m.rc))}</tr>`;}).join('');
  const tot=Number((totpct*100).toFixed(2)).toLocaleString('nl-NL',{maximumFractionDigits:2});
  $('tab1').innerHTML=`<div class="card" style="padding:14px 6px;"><h3 style="font-size:13px;margin:0 4px 8px;">Alle ${comp.length} deelnemers</h3><div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:10.5px;white-space:nowrap;"><thead><tr style="background:#f8f5f0;font-size:8px;text-transform:uppercase;color:var(--mu);">${cols.map(th).join('')}</tr></thead><tbody>${rows}<tr style="border-top:2px solid var(--br);font-weight:700;"><td style="padding:7px 3px;font-size:8px;color:var(--mu);">TOTAAL</td><td style="text-align:right;padding:7px 3px;">€${comp.reduce((s,m)=>s+m.i,0).toLocaleString('nl-NL')}</td><td style="text-align:right;padding:7px 3px;">${tot}</td><td></td><td style="text-align:right;padding:7px 3px;color:#2d5a27;background:rgba(45,90,39,.08);">€0,00</td><td style="text-align:right;padding:7px 3px;">€${f2(pool)}</td><td style="text-align:right;padding:7px 3px;">€${f2(comp.reduce((s,m)=>s+m.rc,0))}</td></tr></tbody></table></div><div style="font-size:10px;color:var(--mu);margin:8px 4px 0;">+ je ontvangt meer dan je geeft &nbsp;·&nbsp; − je draagt bij aan anderen</div></div>`;
  $('tab2').innerHTML=`<div class="card" style="margin-bottom:10px;"><h3 style="font-size:13px;margin-bottom:10px;">👥 Deelnemer toevoegen</h3><div style="display:grid;grid-template-columns:2fr 2fr 1fr 1fr auto;gap:6px;align-items:end;"><div><label style="font-size:8px;font-weight:600;text-transform:uppercase;color:var(--mu);display:block;margin-bottom:3px;">Naam</label><input id="nn" placeholder="Sara" onkeydown="if(event.key==='Enter')AM()" style="width:100%;padding:6px 9px;border:1px solid var(--br);border-radius:7px;font-size:13px;background:var(--w);color:var(--tx);"></div><div><label style="font-size:8px;font-weight:600;text-transform:uppercase;color:var(--mu);display:block;margin-bottom:3px;">Inkomen/mnd</label><div style="position:relative;"><span style="position:absolute;left:7px;top:50%;transform:translateY(-50%);font-weight:700;color:var(--g);font-size:11px;">€</span><input id="ni" type="number" placeholder="2500" onkeydown="if(event.key==='Enter')AM()" style="width:100%;padding:6px 7px 6px 18px;border:1px solid var(--br);border-radius:7px;font-size:13px;background:var(--w);color:var(--tx);"></div></div><div><label style="font-size:8px;font-weight:600;text-transform:uppercase;color:var(--mu);display:block;margin-bottom:3px;">Bijdrage %</label><input id="np" type="number" placeholder="10" min="0" max="100" style="width:100%;padding:6px 7px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);"></div><div><label style="font-size:8px;font-weight:600;text-transform:uppercase;color:var(--mu);display:block;margin-bottom:3px;">Max. €</label><input id="nx" type="number" min="0" placeholder="optioneel" style="width:100%;padding:6px 7px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);"></div><button onclick="AM()" style="background:var(--g);color:#fff;padding:6px 10px;border-radius:7px;font-size:13px;font-weight:600;height:33px;border:none;cursor:pointer;">+</button></div></div><div class="card"><div style="display:flex;justify-content:space-between;margin-bottom:8px;"><h3 style="font-size:13px;">${mbrs.length} leden</h3><span style="font-size:11px;color:var(--mu);">Gem.ink: <strong style="color:var(--g);">€${avg.toLocaleString('nl-NL')}</strong></span></div><div style="display:flex;flex-direction:column;gap:4px;">${[...comp].sort((a,b)=>a.i-b.i).map(m=>{const cl=m;return`<div style="display:grid;grid-template-columns:auto 1fr auto auto;gap:7px;align-items:center;padding:7px 9px;border-radius:9px;background:#f8f5f0;border:1px solid var(--br);"><div style="width:26px;height:26px;border-radius:50%;background:hsl(${m.i/30},40%,55%);display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;color:#fff;">${(m.n||'').split(' ').map(w=>w[0]).join('').slice(0,2)}</div><div><div style="font-size:12px;font-weight:500;">${m.n}</div><div style="font-size:10px;color:var(--mu);">€${m.i.toLocaleString('nl-NL')}/mnd</div></div><div style="text-align:right;"><div style="font-size:8px;color:var(--mu);">Saldo</div><div style="font-size:10px;font-weight:600;color:${cl.nt>=0?'#2d5a27':'#888'};">${cl.nt>=0?'+':'−'}€${Number(Math.abs(cl.nt).toFixed(2)).toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2})}</div></div>${m.me?'<span style="width:22px;"></span>':(currentUser.toLowerCase()==='melle'||m.n.toLowerCase()===currentUser.toLowerCase())?`<button onclick="RM(${m.dbId||m.id},'${m.n}')" style="width:22px;height:22px;border-radius:50%;background:var(--w);color:var(--co);font-size:13px;border:1px solid var(--br);cursor:pointer;">×</button>`:'<span style="width:22px;"></span>'}</div>`;}).join('')}</div>${currentUser!=='Demo'?'<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--br);text-align:center;"><button onclick="SELF_REMOVE()" style="background:none;border:1px solid var(--co);color:var(--co);border-radius:8px;padding:6px 14px;font-size:12px;cursor:pointer;">Mijn account verwijderen</button></div>':''}</div>`;
}
function AM(){const n=($('nn')||{}).value||'',i=+($('ni')||{}).value||0,pv=$('np');const p=pv&&pv.value?+pv.value:undefined;if(!n.trim()||!i)return;const nxe=$('nx');const mx=(nxe&&nxe.value!=='')?+nxe.value:null;mbrs.push({id:++nid,n:n.trim(),i,p,mx});CS();}
async function RM(dbId,name){const isMelle=currentUser.toLowerCase()==='melle';const isSelf=name&&name.toLowerCase()===currentUser.toLowerCase();if(!isMelle&&!isSelf)return;if(!isMelle&&!confirm('Weet je zeker dat je jezelf wilt verwijderen?'))return;mbrs=mbrs.filter(m=>m.id!==dbId);if(dbId&&dbId<1000){try{const r=JSON.parse(localStorage.getItem('fs_removed')||'[]');if(!r.includes(dbId)){r.push(dbId);localStorage.setItem('fs_removed',JSON.stringify(r));}}catch(e){}}const realM=realMembers.find(m=>m.id===dbId);if(realM){realMembers=realMembers.filter(m=>m.id!==realM.id);if(_DB)Promise.resolve(_DB.from('members').delete().eq('id',realM.id)).catch(()=>{});try{const ls=JSON.parse(localStorage.getItem('fs_members')||'[]');localStorage.setItem('fs_members',JSON.stringify(ls.filter(m=>m.name.toLowerCase()!==(name||'').toLowerCase())));}catch(e){}}CS();}

function CT(i){['ck0','ck1','ck2'].forEach((id,j)=>{const el=document.getElementById(id);if(el)el.style.display=i===j?'block':'none';});['ct0','ct1','ct2'].forEach((id,j)=>{const b=document.getElementById(id);if(!b)return;b.className='tb'+(i===j?' on':'');});if(i===1){cwr=null;cws=0;cwa={};RCW();}if(i===2){window._sc=window._sc||[];ROS();}}

function SQ(id,btn){const q=QD[id];document.querySelectorAll('.qb').forEach(b=>b.classList.remove('sel'));btn.classList.add('sel');$('qd').innerHTML=`<div style="border-radius:12px;border:1px solid ${q.c};padding:14px;animation:fu .3s ease both;"><div style="display:flex;align-items:center;gap:8px;margin-bottom:9px;"><div style="width:32px;height:32px;border-radius:8px;background:${q.c};display:flex;align-items:center;justify-content:center;font-size:16px;color:#fff;flex-shrink:0;">${{invest:'📈',support:'🌱',crowd:'👥',give:'🎁'}[id]}</div><div><h3 style="font-size:13px;color:${q.c};">${q.l}</h3><p style="font-size:11px;color:var(--mu);">${q.d}</p></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">${[{t:'Kenmerken',i:q.di},{t:'Financieel',i:q.fi}].map(s=>`<div><p style="font-size:8px;font-weight:600;text-transform:uppercase;color:var(--mu);margin-bottom:4px;">${s.t}</p>${s.i.map(d=>`<div style="display:flex;gap:4px;margin-bottom:3px;"><span style="width:4px;height:4px;border-radius:50%;background:${q.c};margin-top:5px;flex-shrink:0;"></span><span style="font-size:11px;">${d}</span></div>`).join('')}</div>`).join('')}</div></div>`;}
function RCWS(cwa_ref){const p=cwa_ref.p==='y',c=cwa_ref.c==='y';cwr=p&&c?'invest':p?'support':c?'crowd':'give';RCW();}
function RCW(){const wq=[{q:'Heb je een persoonlijke relatie met de ontvanger of het initiatief?',o:[{l:'✋ Ja',v:'y'},{l:'🌍 Nee',v:'n'}]},{q:'Stel je een voorwaarde of heb je een verwachting bij je bijdrage?',o:[{l:'📋 Ja',v:'y'},{l:'🕊️ Nee',v:'n'}]}];if(cwr){const q=QD[cwr];$('ck1').innerHTML=`<div class="card" style="border:1px solid ${q.c};"><div style="text-align:center;margin-bottom:12px;"><div style="width:44px;height:44px;border-radius:11px;background:${q.c};display:flex;align-items:center;justify-content:center;font-size:20px;color:#fff;margin:0 auto 8px;">${{invest:'📈',support:'🌱',crowd:'👥',give:'🎁'}[cwr]}</div><h2 style="font-size:17px;color:${q.c};margin-bottom:2px;">${q.l}</h2><p style="color:var(--mu);font-size:12px;">${q.d}</p></div>${q.di.map(d=>`<div style="display:flex;gap:6px;align-items:center;margin-bottom:5px;"><span style="width:12px;height:12px;border-radius:50%;background:${q.c}22;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><span style="width:4px;height:4px;border-radius:50%;background:${q.c};"></span></span><span style="font-size:12px;">${d}</span></div>`).join('')}<button onclick="cwr=null;cws=0;cwa={};RCW();" style="margin-top:10px;width:100%;padding:7px;border-radius:8px;background:#f3f0eb;color:var(--mu);font-size:12px;border:none;cursor:pointer;">🔄 Opnieuw</button></div>`;return;}const step=wq[cws];$('ck1').innerHTML=`<div class="card"><div style="display:flex;gap:4px;margin-bottom:12px;">${wq.map((_,i)=>`<div style="flex:1;height:4px;border-radius:2px;background:${i<=cws?'#1a7a6e':'var(--br)'}"></div>`).join('')}</div><p style="font-size:11px;color:var(--mu);margin-bottom:2px;">Vraag ${cws+1} van ${wq.length}</p><h3 style="font-size:15px;margin-bottom:12px;">${step.q}</h3><div style="display:flex;flex-direction:column;gap:6px;">${step.o.map(o=>`<button class="wo" onclick="cwa['${cws===0?'p':'c'}']=this.dataset.v;${cws<1?'cws++;RCW()':'RCWS(cwa)'}" data-v="${o.v}">${o.l} <span style="color:var(--mu);">→</span></button>`).join('')}</div>${cws>0?`<button onclick="cws--;RCW();" style="margin-top:7px;padding:3px 8px;border-radius:5px;background:none;border:none;font-size:11px;color:var(--mu);cursor:pointer;">← Vorige</button>`:''}</div>`;}

function LTX(q){const ql=q.toLowerCase().trim();if(TX[ql])return TX[ql];const m=Object.entries(TX).find(([k])=>ql.includes(k)||k.includes(ql));if(m)return m[1];const fe=['erwten','groente','bonen','appel','vlees','vis','melk'];if(fe.some(e=>ql.endsWith(e)||ql.includes(e)))return{c:['voeding','markt']};return null;}
function SH(){$('sb').style.display='none';$('sht').textContent='🛍️ Shopping';var _m=document.getElementById('shop-map');if(_m)_m.style.display='block';;$('shs').textContent='Zoek op product of winkel, of gebruik de Koophulp.';si.value='';$('sc').innerHTML=`<p style="font-size:9px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:var(--mu);margin-bottom:9px;">Browse per categorie</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:7px;margin-bottom:18px;">${SC.map(cat=>`<div class="pl" onclick="SC2('${cat.id}')" style="padding:10px;"><div style="font-size:16px;margin-bottom:6px;">${cat.e}</div><div style="font-size:11px;font-weight:600;color:${cat.c};line-height:1.3;">${cat.l}</div><div style="font-size:9px;color:var(--mu);margin-top:2px;">${shops.filter(s=>s.c===cat.id).length} winkels</div></div>`).join('')}</div><div onclick="KH()" style="border-radius:14px;background:linear-gradient(135deg,#2d5a27,#1a7a6e);padding:14px;display:flex;align-items:center;gap:10px;cursor:pointer;"><div style="font-size:24px;">🧭</div><div><h3 style="font-size:13px;color:#fff;margin-bottom:1px;">Weet je niet waar te beginnen?</h3><p style="font-size:12px;color:rgba(255,255,255,.8);">Koophulp geeft persoonlijk advies.</p></div><div style="margin-left:auto;color:rgba(255,255,255,.6);font-size:16px;">→</div></div>`;}
function SC2(cid){$('sb').style.display='';const cat=SC.find(c=>c.id===cid);$('sht').textContent=cat.e+' '+cat.l;const lst=shops.filter(s=>s.c===cid);$('shs').textContent=lst.length+' winkels';$('sc').innerHTML=`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:7px;">${lst.map(s=>KA(s,'')).join('')}</div>`;}
function DS(){const q=si.value.trim();if(!q)return;$('sb').style.display='';$('sht').textContent='🛍️ "'+q+'"';const ex=LTX(q);const res=shops.filter(s=>{const qlow=q.toLowerCase();const cat_=SC.find(c=>c.id===s.c);const d=s.n.toLowerCase().includes(qlow)||(s.d||'').toLowerCase().includes(qlow)||(s.p||'').toLowerCase().includes(qlow)||((s.certs||[]).some(c=>c.includes(qlow)))||((cat_&&cat_.l)||'').toLowerCase().includes(qlow);const em=ex&&(ex.c.includes(s.c));return d||em;});$('shs').textContent=res.length+' resultaten'+(ex?' (product herkend)':'');if(!res.length){$('sc').innerHTML=`<div style="text-align:center;padding:32px 0;"><div style="font-size:28px;margin-bottom:7px;">🔍</div><h3 style="font-size:14px;margin-bottom:4px;">Niets gevonden voor "${q}"</h3><p style="color:var(--mu);font-size:13px;">Probeer bijv. spinazie, ijskast, jeans</p></div>`;return;}let h=ex?`<div style="background:var(--al);border-radius:8px;padding:7px 12px;margin-bottom:10px;font-size:12px;color:var(--a);font-weight:500;">💡 Product herkend: winkels voor "${q}"</div>`:'';SC.forEach(cat=>{const cs=res.filter(s=>s.c===cat.id);if(!cs.length)return;h+=`<div style="margin-bottom:16px;"><div style="display:flex;align-items:center;gap:6px;margin-bottom:7px;"><span style="font-size:13px;">${cat.e}</span><h3 style="font-size:12px;font-weight:600;color:${cat.c};">${cat.l} (${cs.length})</h3></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:7px;">${cs.map(s=>KA(s,q)).join('')}</div></div>`;});$('sc').innerHTML=h;}
function LS(){const q=si.value.trim();if(q.length>=1)DS();else if(!q)SH();}
function HL(t,q){if(!q||!t)return t||'';const i=t.toLowerCase().indexOf(q.toLowerCase());if(i<0)return t;return t.slice(0,i)+'<mark>'+t.slice(i,i+q.length)+'</mark>'+t.slice(i+q.length);}
function TB(t){const m={steward:{l:'Steward',bg:'#eef5ec',c:'#2d5a27'},cooperative:{l:'Coöp',bg:'#eaf5f3',c:'#1a7a6e'},retailer:{l:'Retailer',bg:'#fdf5e8',c:'#c17f24'}}[t]||{l:'?',bg:'#f3f0eb',c:'#6b7260'};return`<span style="font-size:8px;padding:2px 5px;border-radius:4px;background:${m.bg};color:${m.c};font-weight:700;flex-shrink:0;">${m.l}</span>`;}
function SB(s){return[[s.bio,'Bio','#2d5a27'],[s.fair,'Fair','#1a7a6e'],[s.sust,'Duurz','#5b4fa8'],[s.lo,'Lokaal','#c17f24']].filter(([v])=>v!=null).map(([v,l,c])=>`<span style="padding:1px 5px;border-radius:8px;font-size:9px;font-weight:500;border:1px solid ${c}40;background:${c}15;color:${c};">${l} ${v}/5</span>`).join('');}
function KA(s,q){const cat=SC.find(c=>c.id===s.c)||{e:'🛍️',c:'#c17f24'};const dm=s.w?s.w.replace('https://','').replace('http://','').replace('www.','').split('/')[0]:'';return`<div class="cc"><div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:5px;"><div style="display:flex;align-items:center;gap:5px;flex:1;min-width:0;"><span style="font-size:12px;flex-shrink:0;">${cat.e}</span><h3 style="font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${HL(s.n,q)}</h3></div>${TB(s.t)}</div><p style="font-size:11px;color:var(--mu);line-height:1.6;margin-bottom:7px;flex:1;">${HL(s.d,q)}</p><div style="display:flex;gap:3px;flex-wrap:wrap;margin-bottom:6px;">${SB(s)}</div><div style="display:flex;gap:6px;align-items:center;margin-bottom:6px;font-size:10px;color:var(--mu);"><span>📍 ${s.p||'Landelijk'}</span><span>${s.s==='online'?'🌐':s.s==='physical'?'🏪':'🔀'}</span></div>${s.w?`<a href="${s.w}" target="_blank" class="sl">🔗 ${dm}</a>`:''}</div></div>`;}

function KH(){$('sb').style.display='';$('sht').textContent='🧭 Koophulp';$('shs').textContent='3 vragen — persoonlijk advies.';ks=0;ka={};km=[];RKH();}
function RKH(){const steps=[{q:'Wat wil je kopen?',o:SC.map(c=>({l:c.e+' '+c.l,v:c.id})),g:true},{q:'Wat is het belangrijkste?',m:true,o:[{l:'🌿 Bio',v:'bio'},{l:'🤝 Eerlijk',v:'fair'},{l:'♻️ Circulair',v:'sust'},{l:'📍 Lokaal',v:'local'},{l:'💰 Budget',v:'bgt'},{l:'🌐 Online',v:'onl'}]},{q:'Hoe wil je winkelen?',o:[{l:'🌐 Online',v:'onl'},{l:'🏪 Fysiek',v:'phy'},{l:'🔀 Maakt niet uit',v:'any'}]}];
if(ks>=steps.length){const sc=shops.map(s=>{let x=0;if(s.c===ka.cat)x+=12;const p=ka.prio||[];if(p.includes('bio')&&s.bio>=4)x+=5;if(p.includes('fair')&&s.fair>=4)x+=5;if(p.includes('sust')&&s.sust>=4)x+=5;if(p.includes('local')&&s.lo>=4)x+=5;if(p.includes('bgt'))x+=2;if(ka.svc==='onl'&&s.s!=='physical')x+=3;if(ka.svc==='phy'&&s.s!=='online')x+=3;if(s.t==='steward')x+=2;return{...s,x};}).sort((a,b)=>b.x-a.x).slice(0,8);$('sc').innerHTML=`<div style="background:linear-gradient(135deg,#2d5a27,#1a7a6e);border-radius:14px;padding:14px;margin-bottom:11px;text-align:center;"><div style="font-size:22px;margin-bottom:2px;">🎯</div><h2 style="font-size:15px;color:#fff;">Top ${sc.length} aanbevelingen</h2></div>${sc.map((s,i)=>{const cat=SC.find(c=>c.id===s.c)||{e:'🛍️'};const dm=s.w?s.w.replace('https://','').replace('http://','').replace('www.','').split('/')[0]:'';return`<div style="background:var(--w);border-radius:12px;border:1px solid var(--br);padding:12px;margin-bottom:8px;"><div style="display:flex;justify-content:space-between;margin-bottom:4px;"><div style="display:flex;align-items:center;gap:6px;"><span style="font-size:16px;">${cat.e}</span><div><div style="display:flex;align-items:center;gap:5px;"><span style="font-size:9px;font-weight:700;color:var(--a);">#${i+1}</span><strong style="font-size:13px;">${s.n}</strong></div><div style="font-size:10px;color:var(--mu);">📍 ${s.p||'Landelijk'}</div></div></div>${TB(s.t)}</div><p style="font-size:11px;color:var(--mu);line-height:1.6;margin-bottom:6px;">${s.d}</p><div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">${SB(s)}${s.w?`<a href="${s.w}" target="_blank" class="sl" style="margin-left:auto;">🔗 ${dm}</a>`:''}</div></div>`;}).join('')}<div style="display:flex;gap:6px;"><button onclick="KH()" style="flex:1;background:var(--a);color:#fff;padding:8px;border-radius:8px;font-size:12px;font-weight:600;border:none;cursor:pointer;">🔄 Opnieuw</button><button onclick="SH()" style="padding:8px 10px;border-radius:8px;border:1px solid var(--br);background:none;font-size:11px;color:var(--mu);cursor:pointer;">Alle winkels</button></div>`;return;}
const step=steps[ks];$('sc').innerHTML=`<div class="card" style="max-width:520px;"><div style="display:flex;gap:4px;margin-bottom:12px;">${steps.map((_,i)=>`<div style="flex:1;height:4px;border-radius:2px;background:${i<=ks?'var(--a)':'var(--br)'}"></div>`).join('')}</div><p style="font-size:11px;color:var(--mu);margin-bottom:2px;">Stap ${ks+1} van ${steps.length}</p><h3 style="font-size:15px;margin-bottom:${step.m?3:9}px;">${step.q}</h3>${step.m?'<p style="font-size:10px;color:var(--a);margin-bottom:8px;font-weight:600;">✓ Meerdere keuzes mogelijk</p>':''}${ks===0?`<div style="margin-bottom:9px;"><p style="font-size:10px;color:var(--mu);margin-bottom:4px;">Of typ een product:</p><input placeholder="spinazie, ijskast, jeans…" onkeydown="if(event.key==='Enter'&&this.value.trim()){const q=this.value.trim();const ex=LTX(q);if(ex&&ex.c.length>0){ka.cat=ex.c[0];ks=1;RKH();}else{si.value=q;DS();}}" style="width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:13px;background:var(--w);color:var(--tx);"></div>`:''}<div style="display:grid;grid-template-columns:${step.g?'1fr 1fr':'1fr'};gap:6px;">${step.o.map(o=>{const act=step.m&&km.includes(o.v);return`<button class="wo${act?' sel':''}" onclick="${step.m?`const i=km.indexOf('${o.v}');i>=0?km.splice(i,1):km.push('${o.v}');RKH();`:`ka['${ks===0?'cat':ks===2?'svc':'x'}']=this.dataset.v;ks++;${ks===1?'ka.prio=[];':''}RKH();`}" data-v="${o.v}" style="font-size:${step.g?11:13}px;">${o.l} ${!step.m?'<span style="color:var(--mu);">→</span>':act?'<span style="color:var(--a);">✓</span>':''}</button>`;}).join('')}</div>${step.m?`<button onclick="ka.prio=[...km];ks++;RKH();" style="width:100%;margin-top:10px;background:var(--a);color:#fff;padding:9px;border-radius:8px;font-size:13px;font-weight:600;border:none;cursor:pointer;">Volgende →</button>`:''}</div>`;}

function OA(){$('sm').style.display='block';const I='width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);';$('sm').innerHTML=`<div class="mb" onclick="if(event.target===this)$('sm').style.display='none'"><div class="md"><h3 style="font-size:15px;margin-bottom:11px;">+ Winkel toevoegen</h3><div style="display:grid;gap:7px;"><input id="an" placeholder="Naam *" style="${I}"><input id="aw" placeholder="https://..." style="${I}"><textarea id="ad" placeholder="Beschrijving" rows="2" style="${I}resize:vertical;"></textarea><select id="ac" style="${I}">${SC.map(x=>`<option value="${x.id}">${x.e} ${x.l}</option>`).join('')}</select><select id="at_" style="${I}"><option value="steward">Steward-owned</option><option value="cooperative">Coöperatief</option><option value="retailer">Retailer</option></select><select id="as_" style="${I}"><option value="online">Online</option><option value="physical">Fysiek</option><option value="hybrid">Hybrid</option></select><div style="display:flex;gap:6px;"><button onclick="AS()" style="flex:1;background:var(--g);color:#fff;padding:9px;border-radius:8px;font-size:13px;font-weight:600;border:none;cursor:pointer;">Toevoegen</button><button onclick="$('sm').style.display='none';" style="padding:9px 12px;border-radius:8px;border:1px solid var(--br);background:none;font-size:12px;color:var(--mu);cursor:pointer;">✕</button></div></div></div></div>`;}

function AS(){const n=$('an').value.trim();if(!n)return;shops.unshift({n,c:$('ac').value,t:$('at_').value,s:$('as_').value,p:'',bio:null,fair:null,sust:null,lo:null,tg:[],d:$('ad').value.trim(),w:$('aw').value.trim()});$('sm').style.display='none';$('st-s').textContent=shops.length;SH();}

function SETPOT(){
  var existing=document.getElementById('pot-input-wrap');
  if(existing){
    var inp=document.getElementById('pot-input-val');
    var val=inp?+inp.value:NaN;
    if(isNaN(val)||val<0)return;
    if(_DB)Promise.resolve(_DB.from('fund_pot').update({startbedrag:val}).gt('id',0)).catch(()=>{});
    fundpot=val;RH();return;
  }
  var btn=document.querySelector('button[onclick="SETPOT()"]');
  if(!btn)return;
  var wrap=document.createElement('div');
  wrap.id='pot-input-wrap';
  wrap.style.cssText='display:flex;gap:4px;align-items:center;';
  wrap.innerHTML='<input id="pot-input-val" type="number" min="0" placeholder="Bedrag" style="width:90px;padding:3px 7px;border:1px solid var(--co);border-radius:6px;font-size:11px;background:var(--w);color:var(--tx);" onkeydown="if(event.keyCode===13)SETPOT()"><button onclick="SETPOT()" style="font-size:10px;padding:3px 8px;border-radius:6px;background:var(--co);color:#fff;border:none;cursor:pointer;">✓</button><button onclick="RH()" style="font-size:10px;padding:3px 8px;border-radius:6px;border:1px solid var(--br);background:none;cursor:pointer;">✕</button>';
  btn.replaceWith(wrap);
  document.getElementById('pot-input-val').focus();
}
async function SAVFUND(pid){var n=document.getElementById('fn'),b=document.getElementById('fb');if(!n||!n.value.trim()||!b||!+b.value)return;var entry={project_id:pid,naam:n.value.trim(),bedrag:+b.value};fund.push(entry);if(_DB)Promise.resolve(_DB.from('fund').insert([entry])).catch(()=>{});document.getElementById('fm').style.display='none';RH();}
function ADDFUND(pid){var fm=document.getElementById('fm');fm.style.display='block';var I='width:100%;padding:7px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);';fm.innerHTML='<div class="mb" onclick="if(event.target===this)document.getElementById(\'fm\').style.display=\'none\'"><div class="md"><h3 style="font-size:15px;margin-bottom:11px;">Bijdragen</h3><div style="display:grid;gap:7px;"><input id="fn" placeholder="Jouw naam *" style="'+I+'"><input id="fb" type="number" placeholder="Bedrag" min="1" style="'+I+'"><div style="display:flex;gap:6px;"><button onclick="SAVFUND('+pid+')" style="flex:1;background:var(--co);color:#fff;padding:9px;border-radius:8px;font-size:13px;border:none;cursor:pointer;">Toekennen</button><button onclick="document.getElementById(\'fm\').style.display=\'none\'" style="padding:9px 12px;border-radius:8px;border:1px solid var(--br);background:none;font-size:12px;cursor:pointer;">Annuleren</button></div></div></div></div>';}
function GOTO_SUPP(id){G('caring');setTimeout(function(){CT(2);setTimeout(function(){EDSUPP(id);},150);},100);}
function EDPROJ(id){var p=projs.find(function(x){return x.id===id;});if(!p)return;var f=document.getElementById('hf');f.style.display='block';var opts=PS.map(function(s){return'<option value="'+s+'"'+(p.status===s?' selected':'')+'>'+s+'</option>';}).join('');f.innerHTML='<div class="card" style="border:1px solid #5b4fa8;"><h3 style="font-size:13px;margin-bottom:10px;color:#5b4fa8;">Project bewerken</h3><div style="display:grid;gap:7px;"><input id="pn" value="'+p.name+'" placeholder="Naam *" style="width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);"><input id="pi" value="'+(p.ind||'')+'" placeholder="Indiener(s)" style="width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);"><textarea id="pd" style="width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);min-height:60px;">'+(p.desc||'')+'</textarea><select id="pp" style="width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);">'+opts+'</select></div><div style="margin:8px 0 6px;font-size:11px;font-weight:600;color:var(--mu);">Benodigde ondersteuning:</div><div id="hn-btns"></div><div style="display:flex;gap:6px;margin-top:10px;"><button onclick="SAVPROJ('+id+')" style="flex:1;background:#5b4fa8;color:#fff;padding:8px;border-radius:8px;font-size:12px;font-weight:700;border:none;cursor:pointer;">Opslaan</button><button onclick="document.getElementById(\'hf\').style.display=\'none\';" style="padding:8px 12px;border-radius:8px;border:1px solid var(--br);background:none;font-size:11px;cursor:pointer;">Annuleren</button></div></div>';RHN();if(p.needs)p.needs.forEach(function(n){var key=n&&n.v?n.v:n;var inp=document.getElementById('hn-'+key);if(inp&&n.note)inp.value=n.note;});}
async function SAVPROJ(id){var n=document.getElementById('pn');if(!n||!n.value.trim())return;var needs=OSC.map(function(osc){var v=osc[0];var inp=document.getElementById('hn-'+v);var note=inp?inp.value.trim():'';return note?{v:v,note:note}:null;}).filter(Boolean);var upd={name:n.value.trim(),ind:(document.getElementById('pi')||{value:''}).value,status:(document.getElementById('pp')||{value:'Idee'}).value,description:(document.getElementById('pd')||{value:''}).value.trim(),needs:needs};Promise.resolve(_DB.from('projects').update(upd).eq('id',id)).catch(()=>{});projs=projs.map(function(x){return x.id===id?Object.assign({},x,upd,{desc:upd.description}):x;});document.getElementById('hf').style.display='none';RH();}

function RH(){
  const cnt=PS.reduce((a,s)=>({...a,[s]:projs.filter(p=>p.status===s).length}),{});
  var _t=fund.reduce(function(a,x){return a+Number(x.bedrag);},0);document.getElementById('hst').innerHTML=PS.map(function(s){return'<div class="card" style="text-align:center;padding:9px;"><div style="font-size:22px;font-weight:700;color:'+STC[s]+';">'+(cnt[s]||0)+'</div><div style="font-size:9px;color:var(--mu);">'+s+'</div></div>';}).join('')+'<div class="card" style="grid-column:1/-1;padding:9px;"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px;"><div style="display:flex;gap:10px;font-size:11px;"><span>Pot <b style="color:var(--co);">'+fundpot.toLocaleString("nl-NL")+'</b></span><span>Toegezegd <b style="color:#b85450;">'+_t.toLocaleString("nl-NL")+'</b></span><span>Vrij <b style="color:#2d5a27;">'+(Math.max(0,fundpot-_t)).toLocaleString("nl-NL")+'</b></span></div><button onclick="SETPOT()" style="font-size:10px;padding:3px 8px;border-radius:6px;border:1px solid var(--co);color:var(--co);background:none;cursor:pointer;">Instellen</button></div></div>';
  document.getElementById('hfi').innerHTML=['Alle',...PS].map(s=>{const ac=hf===s;const sc=STC[s]||'#2d5a27';return`<button class="pb" onclick="hf='${s}';RH();" style="${ac?'background:'+sc+';border-color:'+sc+';color:#fff;':'color:var(--tx);'}">${s}</button>`;}).join('');
  const fil=projs.filter(p=>hf==='Alle'||p.status===hf);
  const M=p=>MATCH(p);
  document.getElementById('hl').innerHTML=fil.length?fil.map(p=>{
    const exp=window._exp&&window._exp.has(p.id);
    const mx=M(p);
    const nb=(p.needs||[]).map(item=>{const v=item&&item.v?item.v:item;const e=OSC.find(x=>x[0]===v)||[v,v,'#6b7260'];return'<span style="padding:1px 6px;border-radius:8px;font-size:9px;background:'+e[2]+'18;color:'+e[2]+';">'+e[1]+'</span>';}).join(' ');
    return'<div style="background:var(--w);border-radius:12px;border:1px solid '+(exp?'var(--t)':'var(--br)')+';padding:11px 12px;margin-bottom:7px;"><div style="display:flex;align-items:flex-start;gap:7px;"><div style="flex:1;cursor:pointer;" onclick="window._exp=window._exp||new Set();window._exp.has('+p.id+')?window._exp.delete('+p.id+'):window._exp.add('+p.id+');RH();"><div style="display:flex;gap:4px;align-items:center;margin-bottom:2px;flex-wrap:wrap;"><strong style="font-size:13px;">'+p.name+'</strong>'+(p.ind?'<span style="font-size:11px;color:var(--mu);"> — '+p.ind+'</span>':'')+'<span style="padding:2px 6px;border-radius:10px;font-size:9px;font-weight:600;background:'+STC[p.status]+'18;color:'+STC[p.status]+';">'+p.status+'</span></div>'+(nb?'<div style="margin-top:2px;">'+nb+'</div>':'')+(mx.length&&!exp?'<p style="font-size:10px;color:var(--t);margin-top:2px;">🤝 '+mx.map(s=>s.name).join(', ')+'</p>':'')+'</div><button onclick="DELP('+p.id+')" style="background:none;border:none;font-size:15px;cursor:pointer;color:var(--mu);">×</button></div>'+(exp?'<div style="margin-top:9px;padding-top:9px;border-top:1px solid var(--br);">'+(p.desc?'<p style="font-size:12px;color:var(--mu);margin-bottom:7px;">'+p.desc+'</p>':'')+(mx.length?'<p style="font-size:11px;font-weight:600;margin-bottom:5px;">Passende ondersteuners:</p>'+mx.map(function(s){var det=(s.cats||[]).map(function(c){var v=c&&c.v?c.v:c;var osc=OSC.find(function(x){return x[0]===v;});var lbl=osc?osc[1].split(' ').slice(1).join(' '):v;return c.note?lbl+': '+c.note:lbl;}).join(' | ');return'<div style="padding:7px 9px;border-radius:8px;background:var(--gl);margin-bottom:4px;"><div style="display:flex;align-items:center;justify-content:space-between;gap:6px;"><strong style="font-size:12px;">'+s.name+'</strong><button onclick="GOTO_SUPP('+s.id+')" style="font-size:10px;padding:2px 8px;border-radius:5px;border:1px solid var(--g);color:var(--g);background:none;cursor:pointer;">Bewerken</button></div>'+(det?'<div style="font-size:10px;color:var(--mu);margin-top:3px;">'+det+'</div>':'')+' </div>';}).join(''):'')+'<div style="display:flex;gap:4px;margin-top:7px;">'+PS.filter(s=>s!==p.status).map(s=>'<button onclick="UPDP('+p.id+',\''+s+'\')" style="padding:2px 7px;border-radius:8px;font-size:9px;font-weight:500;background:'+STC[s]+'18;color:'+STC[s]+';border:none;cursor:pointer;">→ '+s+'</button>').join('')+'<button onclick="EDPROJ('+p.id+')" style="padding:2px 7px;border-radius:8px;font-size:9px;background:#5b4fa818;color:#5b4fa8;border:none;cursor:pointer;margin-left:auto;">Bewerken</button></div>'+function(){var fb=fund.filter(function(x){return Number(x.project_id)===Number(p.id);});var ft=fb.reduce(function(a,x){return a+Number(x.bedrag);},0);return fb.length?'<div style="margin-top:8px;padding:8px;background:var(--cl);border-radius:9px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><b style="font-size:11px;color:var(--co);">'+Number(ft.toFixed(2)).toLocaleString("nl-NL",{minimumFractionDigits:2,maximumFractionDigits:2})+' toegezegd</b><button onclick="ADDFUND('+p.id+')" style="font-size:10px;padding:3px 8px;border-radius:6px;background:var(--co);color:#fff;border:none;cursor:pointer;">+ Bijdragen</button></div>'+fb.map(function(x){return'<div style="font-size:11px;padding:2px 5px;display:flex;justify-content:space-between;"><span>'+x.naam+'</span><b style="color:var(--co);">'+Number(Number(x.bedrag).toFixed(2)).toLocaleString("nl-NL",{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></div>';}).join('')+'</div>':'<button onclick="ADDFUND('+p.id+')" style="margin-top:6px;font-size:10px;padding:3px 8px;border-radius:6px;border:1px solid var(--co);color:var(--co);background:none;cursor:pointer;">+ Bijdragen</button>';}()+'</div></div>':'')+'</div>';
  }).join(''):'<div style="text-align:center;padding:28px 0;color:var(--mu);">Geen projecten.</div>';}

function TH(){const f=document.getElementById('hf'),show=f.style.display==='none';f.style.display=show?'block':'none';if(!show)return;window._hn=[];f.innerHTML=`<div class="card" style="border:1px solid var(--co);"><h3 style="font-size:13px;margin-bottom:9px;">Nieuw project</h3><div style="display:grid;gap:7px;"><input id="pn" placeholder="Naam *" style="width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);"><input id="pi" placeholder="Indiener(s)" style="width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);"><textarea id="pd" placeholder="Beschrijving" rows="2" style="width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);resize:vertical;"></textarea><select id="pp" style="width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);">${PS.filter(s=>s!=='Afgerond').map(s=>`<option>${s}</option>`).join('')}</select><p style="font-size:11px;font-weight:600;">Welke ondersteuning nodig?</p><div id="hn-btns" style="display:flex;flex-direction:column;gap:5px;"></div><div style="display:flex;gap:5px;"><button onclick="SAV()" style="flex:1;background:var(--co);color:#fff;padding:8px;border-radius:8px;font-size:12px;font-weight:700;border:none;cursor:pointer;box-shadow:0 2px 6px var(--co)44;">✅ Opslaan</button><button onclick="document.getElementById('hf').style.display='none';" style="padding:8px 12px;border-radius:8px;border:2px solid var(--br);background:var(--bg);font-size:11px;font-weight:600;color:var(--tx);cursor:pointer;">✖ Annuleren</button></div></div></div>`;RHN();}

async function DELP(id){if(!confirm('Project verwijderen?'))return;await _DB.from('projects').delete().eq('id',id);await LD();}async function UPDP(id,st){
  projs=projs.map(p=>p.id===id?Object.assign({},p,{status:st}):p);
  RH();
  try{await Promise.race([_DB.from('projects').update({status:st}).eq('id',id),new Promise((_,r)=>setTimeout(()=>r('timeout'),8000))]);
  const{data:pd}=await _DB.from('projects').select('*').order('created_at',{ascending:false});
  if(pd&&pd.length){projs=pd.map(p=>({...p,desc:p.description}));RH();}}catch(e){console.error('Status update:',e);}
}function SD(){}
async function LD(){if(!_DB)return;const{data:pd}=await _DB.from('projects').select('*').order('created_at',{ascending:false});if(pd&&pd.length)projs=pd.map(p=>({...p,desc:p.description}));const{data:sd}=await _DB.from('supporters').select('*').order('created_at',{ascending:false});if(sd&&sd.length){supporters=sd;}else{try{const ls=localStorage.getItem('fs_sup');if(ls)supporters=JSON.parse(ls);}catch(e){}}
  try{const{data:fd}=await _DB.from('fund').select('*');if(fd)fund=fd;}catch(e){}
  try{const{data:fp}=await _DB.from('fund_pot').select('*').limit(1);if(fp&&fp[0])fundpot=+fp[0].startbedrag;}catch(e){}
  RH();ROS();
  await loadRealMembers();
  CS();
  let d=document.getElementById('h-debug');if(d&&pd)d.innerHTML='OK '+pd.length+' projecten';}
function MATCH(p){const pv=(p.needs||[]).map(x=>x&&x.v?x.v:x);return(supporters||[]).filter(s=>{const sv=(s.cats||[]).map(x=>x&&x.v?x.v:x);return pv.some(n=>sv.includes(n));});}
async function SAV(){
  const n=document.getElementById('pn');
  if(!n||!n.value.trim()){const e=document.getElementById('pn');if(e){e.style.border='1px solid #b85450';setTimeout(()=>e.style.border='',2000);}return;}
  const needs=OSC.map(([v])=>{const inp=document.getElementById('hn-'+v);const note=inp?inp.value.trim():'';return note?{v,note}:null;}).filter(Boolean);
  const newProj={id:'local_'+Date.now(),name:n.value.trim(),ind:(document.getElementById('pi')||{value:''}).value,status:(document.getElementById('pp')||{value:'Idee'}).value,description:(document.getElementById('pd')||{value:''}).value.trim(),desc:(document.getElementById('pd')||{value:''}).value.trim(),needs};
  projs.unshift(newProj);
  document.getElementById('hf').style.display='none';
  RH();
  Promise.race([_DB.from('projects').insert([{name:newProj.name,ind:newProj.ind,status:newProj.status,description:newProj.description,needs}]),new Promise((_,r)=>setTimeout(()=>r('timeout'),8000))]).then(()=>LD()).catch(e=>console.error('Project opslaan:',e));
}
function RHN(){const b=document.getElementById('hn-btns');if(!b)return;b.innerHTML=OSC.map(([v,l,cl,q1,q2])=>{const ico=l.split(' ')[0];const lbl=l.split(' ').slice(1).join(' ');return'<div style="margin-bottom:8px;"><label style="display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:'+cl+';margin-bottom:3px;"><span style="font-size:15px;">'+ico+'</span>'+lbl+'</label><input id="hn-'+v+'" placeholder="'+q2+'" style="width:100%;padding:6px 10px;border:1px solid var(--br);border-radius:7px;font-size:12px;background:var(--w);color:var(--tx);box-sizing:border-box;" onfocus="this.style.borderColor=\''+cl+'\'" onblur="this.style.borderColor=\'var(--br)\'"></div>';}).join('');}
function ROS(){
  const b=document.getElementById('sc-btns');
  if(b)b.innerHTML=OSC.map(([v,l,cl,q1,q2])=>{const ico=l.split(' ')[0],lbl=l.split(' ').slice(1).join(' ');return'<div style="margin-bottom:10px;"><label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:'+cl+';margin-bottom:4px;"><span style="font-size:16px;">'+ico+'</span>'+lbl+'</label><input id="osc-'+v+'" placeholder="'+q2+'" class="osc-inp" onfocus="this.style.borderColor=\''+cl+'\'" onblur="this.style.borderColor=\'var(--br)\'"></div>';}).join('');
  const sl=document.getElementById('sup-list');
  if(!sl)return;sl.innerHTML='';
  if(!supporters.length){sl.innerHTML='<p style="font-size:12px;color:var(--mu);padding:8px 0;">Nog geen ondersteuners.</p>';return;}
  supporters.forEach(s=>{
    const card=document.createElement('div');card.className='card';card.style.cssText='padding:9px;margin-bottom:6px;';
    const cats=(s.cats||[]).filter(c=>c.note).map(c=>c.v+': '+c.note).join(' | ');
    card.innerHTML='<div style="display:flex;align-items:center;gap:7px;"><div style="flex:1;"><strong style="font-size:13px;">'+s.name+'</strong><div style="font-size:11px;color:var(--mu);">'+cats+'</div></div></div>';
    const flex=card.querySelector('div');
    const eb=document.createElement('button');eb.textContent='Bewerk';eb.style.cssText='background:none;border:1px solid var(--g);border-radius:5px;cursor:pointer;color:var(--g);font-size:11px;padding:2px 6px;margin-right:4px;';
    eb.onclick=function(){EDSUPP(s.id);};
    const db=document.createElement('button');db.textContent='x';db.style.cssText='background:none;border:none;cursor:pointer;color:var(--co);font-size:16px;';
    db.onclick=function(){DELSUPP(s.id);};
    flex.appendChild(eb);flex.appendChild(db);sl.appendChild(card);
  });
}
function EDSUPP(id){
  const s=supporters.find(x=>String(x.id)===String(id));if(!s)return;
  _editSuppId=id;
  const n=document.getElementById('sn');if(n)n.value=s.name;
  OSC.forEach(([v])=>{const inp=document.getElementById('osc-'+v);if(inp){const cat=(s.cats||[]).find(c=>c.v===v);inp.value=cat?cat.note:'';}});
  const stEl=document.getElementById('st');if(stEl)stEl.value=s.note||'';
  const btn=document.querySelector('#ck2 button');if(btn)btn.textContent='Opslaan';
  const form=document.querySelector('#ck2 .card');
  if(form){form.scrollIntoView({behavior:'smooth',block:'start'});form.style.border='2px solid var(--g)';setTimeout(()=>{form.style.border='';},2000);}
}
function DELSUPP(id){
  supporters=supporters.filter(x=>String(x.id)!==String(id));
  try{localStorage.setItem('fs_sup',JSON.stringify(supporters));}catch(e){}
  if(_DB)Promise.resolve(_DB.from('supporters').delete().eq('id',id)).catch(()=>{});
  ROS();
}

function _notify(msg,ok2){const d=document.getElementById('ads-msg');if(!d)return;d.textContent=msg;d.style.cssText='display:block;padding:6px 10px;border-radius:7px;font-size:12px;font-weight:600;margin-top:4px;background:'+(ok2?'#2d5a2718':'#b8545018')+';color:'+(ok2?'#2d5a27':'#b85450')+';';if(ok2)setTimeout(()=>{d.style.display='none';},3000);}

async function ADS(){
  const n=document.getElementById('sn');
  if(!n||!n.value.trim()){_notify('Vul je naam in',false);return;}
  const btn=document.querySelector('#ck2 button');
  if(btn){btn.textContent='..';btn.disabled=true;}
  const cats=OSC.map(([v])=>{const inp=document.getElementById('osc-'+v);const note=inp?inp.value.trim():'';return note?{v,note}:null;}).filter(Boolean);
  const note=(document.getElementById('st')||{value:''}).value;
  const entry={id:Date.now(),name:n.value.trim(),cats,note,created_at:new Date().toISOString()};
  if(_editSuppId){
    supporters=supporters.map(x=>String(x.id)===String(_editSuppId)?Object.assign({},x,entry,{id:x.id}):x);
    if(_DB)Promise.resolve(_DB.from('supporters').update({name:entry.name,cats,note}).eq('id',_editSuppId)).catch(()=>{});
    _editSuppId=null;
  }else{
    supporters.unshift(entry);
    if(_DB)Promise.resolve(_DB.from('supporters').insert([{name:entry.name,cats,note}])).catch(()=>{});
  }
  try{localStorage.setItem('fs_sup',JSON.stringify(supporters));}catch(e){}
  n.value='';OSC.forEach(([v])=>{const inp=document.getElementById('osc-'+v);if(inp)inp.value='';});
  const stEl=document.getElementById('st');if(stEl)stEl.value='';
  if(btn){btn.textContent='OK!';setTimeout(()=>{btn.textContent='Aanmelden';btn.disabled=false;},2000);}
  _notify('Aangemeld!',true);ROS();
}

CS();ST(0);

function PREVIEW(){const inc=+(mI&&mI.value)||0;const p=fx?(inc>0?(+(fa&&fa.value)||0)/inc:0):(+(ps&&ps.value)||0)/100;const mc=fx?(+(fa&&fa.value)||0):Math.round(inc*p);if(!fx&&$('pl'))$('pl').textContent=(ps?ps.value:10)+'% = €'+mc.toLocaleString('nl-NL')+'/mnd';}
async function saveMember(name,income,pct,max){if(!name||name==='Demo')return;const mxv=(max===null||max===undefined)?null:max;const pq=Number((pct*100).toFixed(12));const body={name:name,income:income,pct:pq};if(mxv!==null||_mxCol)body.max_bijdrage=mxv;try{await Promise.race([fetch(SURL+'/rest/v1/members',{method:'POST',headers:{'apikey':SKEY,'Authorization':'Bearer '+SKEY,'Content-Type':'application/json','Prefer':'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(body)}),new Promise((_,r)=>setTimeout(()=>r('t'),5000))]);}catch(e){}try{const l=JSON.parse(localStorage.getItem('fs_members')||'[]');const i=l.findIndex(m=>m.name.toLowerCase()===name.toLowerCase());if(i>=0)l[i]={name,income,pct:pq,max_bijdrage:mxv};else l.push({name,income,pct:pq,max_bijdrage:mxv});localStorage.setItem('fs_members',JSON.stringify(l));}catch(e){}}
async function loadRealMembers(){try{const r=await Promise.race([fetch(SURL+'/rest/v1/members?select=*&order=created_at.asc',{headers:{'apikey':SKEY,'Authorization':'Bearer '+SKEY}}),new Promise((_,rej)=>setTimeout(()=>rej('t'),5000))]);if(r&&r.ok){const d=await r.json();if(Array.isArray(d)){if(d.length&&('max_bijdrage' in d[0]))_mxCol=true;realMembers=d;try{localStorage.setItem('fs_members',JSON.stringify(d));}catch(e){}return;}}}catch(e){}try{const l=JSON.parse(localStorage.getItem('fs_members')||'[]');if(l.length)realMembers=l;}catch(e){}}
function OPEN_APP(isDemo){try{const r=isDemo?[]:JSON.parse(localStorage.getItem('fs_removed')||'[]');mbrs=M.filter(m=>!r.includes(m.id));}catch(e){mbrs=[...M];}const wl=document.getElementById('wl');if(wl)wl.style.display='none';const ub=document.getElementById('ubar');if(ub)ub.style.display='flex';const ubn=document.getElementById('ubar-name');if(ubn)ubn.textContent=currentUser+(isDemo?' (demo)':'');if(window._isReturning&&!isDemo){window._isReturning=false;setTimeout(function(){const t=document.createElement('div');t.textContent='Welkom terug, '+currentUser+'! Je gegevens zijn herkend.';t.style.cssText='position:fixed;top:50px;left:50%;transform:translateX(-50%);background:#2d5a27;color:#fff;padding:8px 16px;border-radius:8px;font-size:12px;font-weight:600;z-index:999;box-shadow:0 2px 8px rgba(0,0,0,.2);';document.body.appendChild(t);setTimeout(function(){t.remove();},3000);},500);}if(!isDemo){try{const sv=localStorage.getItem('fs_inc_'+currentUser);if(sv!==null){savedInc=+sv;if(mI)mI.value=sv;}const sp=localStorage.getItem('fs_pct_'+currentUser);if(sp!==null){savedPct=+sp;if(ps)ps.value=Math.round(savedPct*100);}const sx=localStorage.getItem('fs_max_'+currentUser);if(sx!==null){savedMax=+sx;const mxo=$('mx');if(mxo)mxo.value=sx;}}catch(e){}}if(isDemo&&mI&&!mI.value)mI.value='2500';PREVIEW();CS();ST(0);LD();}
async function JOIN(){const n=document.getElementById('uname');if(!n||!n.value.trim())return;const name=n.value.trim();const btn=document.getElementById('join-btn');if(btn){btn.textContent='…';btn.disabled=true;}try{const res=await Promise.race([_DB.from('members').select('*').ilike('name',name).limit(1),new Promise((_,r)=>setTimeout(()=>r('t'),5000))]);const data=res&&res.data?res.data:null;if(data&&data.length){currentUser=data[0].name;if(data[0].income){savedInc=+data[0].income;if(mI)mI.value=String(savedInc);}if(data[0].pct!==null&&data[0].pct!==undefined){savedPct=data[0].pct/100;if(ps)ps.value=Math.round(savedPct*100);}if('max_bijdrage' in data[0]){_mxCol=true;savedMax=(data[0].max_bijdrage===null||data[0].max_bijdrage===undefined)?null:+data[0].max_bijdrage;const mxj=$('mx');if(mxj)mxj.value=savedMax===null?'':String(savedMax);try{if(savedMax===null)localStorage.removeItem('fs_max_'+currentUser);else localStorage.setItem('fs_max_'+currentUser,String(savedMax));}catch(e){}}try{localStorage.setItem('fs_user',currentUser);if(savedInc)localStorage.setItem('fs_inc_'+currentUser,String(savedInc));if(savedPct!==null)localStorage.setItem('fs_pct_'+currentUser,String(savedPct));}catch(e){}window._isReturning=true;}else{currentUser=name;try{localStorage.setItem('fs_user',currentUser);}catch(e){}}}catch(e){currentUser=name;try{localStorage.setItem('fs_user',currentUser);}catch(e){}}if(btn){btn.textContent='Ik doe mee';btn.disabled=false;}OPEN_APP(false);}
function DEMO_START(){currentUser='Demo';OPEN_APP(true);}
function RELOAD_MBRS(){try{localStorage.removeItem('fs_removed');}catch(e){}mbrs=[...M];CS();}
async function SELF_REMOVE(){
  if(!confirm('Wil je jezelf verwijderen uit FreedomShares? Dit kan niet ongedaan worden gemaakt.'))return;
  const own=realMembers.find(m=>m.name.toLowerCase()===currentUser.toLowerCase());
  if(own){
    if(_DB)await Promise.resolve(_DB.from('members').delete().eq('id',own.id)).catch(()=>{});
    realMembers=realMembers.filter(m=>m.id!==own.id);
    try{const ls=JSON.parse(localStorage.getItem('fs_members')||'[]');localStorage.setItem('fs_members',JSON.stringify(ls.filter(m=>m.name.toLowerCase()!==currentUser.toLowerCase())));}catch(e){}
  }
  try{localStorage.removeItem('fs_inc_'+currentUser);localStorage.removeItem('fs_pct_'+currentUser);localStorage.removeItem('fs_max_'+currentUser);}catch(e){}
  LOGOUT();
}
function LOGOUT(){currentUser=null;savedInc=0;savedPct=0.10;savedMax=null;mbrs=[...M];projs=[];supporters=[];fund=[];fundpot=0;realMembers=[];if(mI)mI.value='';const mxl=$('mx');if(mxl)mxl.value='';try{localStorage.removeItem('fs_user');}catch(e){}const wl=document.getElementById('wl');if(wl)wl.style.display='flex';const ub=document.getElementById('ubar');if(ub)ub.style.display='none';}
window.addEventListener('load',function(){_DB=supabase.createClient(SURL,SKEY);try{var el=$('st-s');if(el)el.textContent=shops.length;}catch(e){};try{const s=localStorage.getItem('fs_user');if(s){currentUser=s;OPEN_APP(false);}}catch(e){}});
